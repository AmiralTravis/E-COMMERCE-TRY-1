// services/receiptService.js
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const { Order, OrderItems, Product, UserAddress } = require('../models');

class ReceiptService {
  constructor(transporter) {
    this.transporter = transporter;
  }

    async generateReceipt(orderId) {
    // Fetch complete order details
    const order = await Order.findByPk(orderId, {
      include: [
        {
          model: OrderItems,
          include: [{ model: Product }]
        },
        { model: UserAddress }
      ]
    });

    if (!order) {
      throw new Error('Order not found');
    }

    // Make sure the receipts folder exists
    const pdfPath = path.resolve(`./receipts/receipt-${orderId}.pdf`);
    fs.mkdirSync(path.dirname(pdfPath), { recursive: true });

    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const stream = fs.createWriteStream(pdfPath);
      doc.pipe(stream);

      // ---------- Layout constants ----------
      const LEFT = 50;
      const RIGHT = doc.page.width - 50; // 545 on A4
      const FULL_WIDTH = RIGHT - LEFT;

      // Table columns
      const COL = {
        item:  { x: LEFT, w: 235 },
        qty:   { x: 290,  w: 40 },
        price: { x: 335,  w: 80 },
        total: { x: 425,  w: RIGHT - 425 }
      };

      const BLACK = '#000000';
      const GRAY = '#555555';

      // ---------- Helpers ----------
      const divider = (dashed = false, weight = 0.75) => {
        const y = doc.y;
        doc.save().lineWidth(weight).strokeColor(BLACK);
        if (dashed) doc.dash(3, { space: 3 });
        doc.moveTo(LEFT, y).lineTo(RIGHT, y).stroke();
        doc.undash().restore();
        doc.y = y + 12;
      };

      const label = (text, x, y, w, align = 'left') =>
        doc.font('Helvetica').fontSize(9).fillColor(GRAY)
           .text(text, x, y, { width: w, align });

      const value = (text, x, y, w, align = 'left', bold = false) =>
        doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(10).fillColor(BLACK)
           .text(text, x, y, { width: w, align });

      const money = (n) => `$${Number(n).toFixed(2)}`;

      // Splits text into lines that fit `width`. Normal text wraps at spaces;
      // a single word wider than the column is broken with a trailing "-".
      const wrapLines = (text, width, font = 'Helvetica', size = 10) => {
        doc.font(font).fontSize(size);
        const lines = [];
        let current = '';

        String(text).split(/\s+/).filter(Boolean).forEach((word) => {
          // Break words that can't fit on a line by themselves
          while (doc.widthOfString(word) > width) {
            // Finish the line in progress first
            if (current) {
              lines.push(current);
              current = '';
            }
            let cut = word.length - 1;
            while (cut > 1 && doc.widthOfString(word.slice(0, cut) + '-') > width) cut--;
            lines.push(word.slice(0, cut) + '-');
            word = word.slice(cut);
          }

          const attempt = current ? `${current} ${word}` : word;
          if (doc.widthOfString(attempt) <= width) {
            current = attempt;
          } else {
            lines.push(current);
            current = word;
          }
        });

        if (current) lines.push(current);
        return lines;
      };

      // ---------- Header (logo or store name) ----------
      // To use your logo, save it as ./assets/logo.png (see note below)
      const logoPath = path.resolve('./assets/logo.png');
      doc.y = 50;

      if (fs.existsSync(logoPath)) {
        doc.image(logoPath, (doc.page.width - 120) / 2, doc.y, { fit: [120, 50], align: 'center' });
        doc.y += 58;
      } else {
        doc.font('Helvetica-Bold').fontSize(26).fillColor(BLACK)
           .text('GlobaAgora', LEFT, doc.y, { width: FULL_WIDTH, align: 'center' });
        doc.moveDown(0.2);
      }

      doc.font('Helvetica').fontSize(10).fillColor(GRAY)
         .text('ORDER RECEIPT', LEFT, doc.y, { width: FULL_WIDTH, align: 'center', characterSpacing: 2 });
      doc.moveDown(1);
      divider(true);

      // ---------- Order info (two columns) ----------
      const orderDate = new Date(order.createdAt || Date.now()).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
      });

      let y = doc.y;
      label('ORDER NUMBER', LEFT, y, 200);
      value(`#${order.id}`, LEFT, y + 13, 200, 'left', true);
      label('DATE', RIGHT - 200, y, 200, 'right');
      value(orderDate, RIGHT - 200, y + 13, 200, 'right', true);
      doc.y = y + 40;

      // ---------- Ship to ----------
      const addr = order.UserAddress;
      if (addr) {
        const ADDR_WIDTH = 330;
        const LINE_HEIGHT = 14;

        label('SHIP TO', LEFT, doc.y, ADDR_WIDTH);
        let ay = doc.y + 13;

        // Each field is its own block; the next block starts below the last wrapped line
        const fields = [
          { text: addr.fullName, bold: true },
          { text: addr.addressLine1 },
          { text: addr.addressLine2 },
          { text: [addr.city, addr.state, addr.postalCode].filter(Boolean).join(', ') },
          { text: addr.country }
        ].filter((f) => f.text && String(f.text).trim());

        fields.forEach((field) => {
          const lines = wrapLines(field.text, ADDR_WIDTH, field.bold ? 'Helvetica-Bold' : 'Helvetica', 10);

          lines.forEach((line) => {
            // Start a new page if the address runs past the bottom
            if (ay > doc.page.height - 100) {
              doc.addPage();
              ay = 50;
            }
            value(line, LEFT, ay, ADDR_WIDTH + 10, 'left', !!field.bold);
            ay += LINE_HEIGHT;
          });
        });

        doc.y = ay + 8;
      }

      divider(false, 1.5);

      // ---------- Items table header ----------
      y = doc.y;
      label('ITEM', COL.item.x, y, COL.item.w);
      label('QTY', COL.qty.x, y, COL.qty.w, 'center');
      label('PRICE', COL.price.x, y, COL.price.w, 'right');
      label('TOTAL', COL.total.x, y, COL.total.w, 'right');
      doc.y = y + 16;
      divider(false, 0.75);

      // ---------- Items ----------
      let subtotal = 0;

      order.OrderItems.forEach((item) => {
        const name = item.Product?.name || 'Product';
        const unitPrice = Number(item.Product?.price || 0);
        const lineTotal = item.quantity * unitPrice;
        subtotal += lineTotal;

        // Wrap long names; start a new page if the row won't fit
        doc.font('Helvetica').fontSize(10);
        const rowHeight = Math.max(doc.heightOfString(name, { width: COL.item.w }), 14);
        if (doc.y + rowHeight > doc.page.height - 160) {
          doc.addPage();
          doc.y = 50;
        }

        const rowY = doc.y;
        value(name, COL.item.x, rowY, COL.item.w);
        value(String(item.quantity), COL.qty.x, rowY, COL.qty.w, 'center');
        value(money(unitPrice), COL.price.x, rowY, COL.price.w, 'right');
        value(money(lineTotal), COL.total.x, rowY, COL.total.w, 'right', true);

        doc.y = rowY + rowHeight + 10;
      });

      divider(true);

      // ---------- Totals (right-aligned block) ----------
      const tax = subtotal * 0.08;
      const grandTotal = subtotal * 1.08;

      if (doc.y > doc.page.height - 160) {
        doc.addPage();
        doc.y = 50;
      }

      const totalsRow = (name, amount, bold = false) => {
        const rowY = doc.y;
        doc.font(bold ? 'Helvetica-Bold' : 'Helvetica')
           .fontSize(bold ? 13 : 10).fillColor(BLACK)
           .text(name, COL.qty.x, rowY, { width: 125, align: 'left' });
        doc.text(amount, COL.total.x, rowY, { width: COL.total.w, align: 'right' });
        doc.y = rowY + (bold ? 22 : 18);
      };

      totalsRow('Subtotal', money(subtotal));
      totalsRow('Tax (8%)', money(tax));

      // Solid line above the grand total
      doc.save().lineWidth(1.5).strokeColor(BLACK)
         .moveTo(COL.qty.x, doc.y).lineTo(RIGHT, doc.y).stroke().restore();
      doc.y += 8;
      totalsRow('TOTAL', money(grandTotal), true);

      // ---------- Footer ----------
      doc.moveDown(2);
      divider(true);
      doc.font('Helvetica-Bold').fontSize(11).fillColor(BLACK)
         .text('Thank you for shopping with GlobaAgora!', LEFT, doc.y, { width: FULL_WIDTH, align: 'center' });
      doc.moveDown(0.4);
      doc.font('Helvetica').fontSize(9).fillColor(GRAY)
         .text('Please keep this receipt for your records.', LEFT, doc.y, { width: FULL_WIDTH, align: 'center' });

      doc.end();

      // Resolve only after the file is fully written
      stream.on('finish', () => resolve(pdfPath));
      stream.on('error', reject);
    });
  }

  async sendReceiptEmail(orderId, userEmail) {
    const receiptPath = await this.generateReceipt(orderId);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: `Order Confirmation - Order #${orderId}`,
      html: `
        <h1>Thank you for your purchase!</h1>
        <p>Your order #${orderId} has been successfully processed.</p>
        <p>Please find the receipt attached.</p>
      `,
      attachments: [
        {
          filename: `receipt-${orderId}.pdf`,
          path: receiptPath
        }
      ]
    };

    return this.transporter.sendMail(mailOptions);
  }
}

module.exports = ReceiptService;
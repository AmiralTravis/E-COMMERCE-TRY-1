// ecommerce-backend/utils/emailService.js

const nodemailer = require('nodemailer');

// Create reusable transporter object
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

// Send order confirmation email
async function sendOrderConfirmationEmail(user, order) {
  const subject = `Order Confirmation - Order #${order.trackingNumber}`;
  const text = `
Hello ${user.username},

Your order has been successfully placed!

Order Details:
- Order Number: ${order.trackingNumber}
- Total Amount: $${order.totalAmount}
- Status: ${order.status}
- Estimated Delivery: ${order.estimatedDeliveryDate.toLocaleDateString()}

Thank you for your purchase!
`;

  await sendEmail(user.email, subject, text);
}

// Send delivery notification email
async function sendDeliveryNotificationEmail(user, order) {
  if (!user || !user.email) {
    console.warn('Cannot send delivery notification: User or email missing.');
    return;
  }

  const subject = `Your Order #${order.trackingNumber} is Out for Delivery`;
  const text = `
Hello ${user.username},

Your order is out for delivery today!

Order Details:
- Order Number: ${order.trackingNumber}
- Delivery Date: ${new Date(order.estimatedDeliveryDate).toLocaleDateString()}

Thank you for your business!
`;

  try {
    await sendEmail(user.email, subject, text);
  } catch (error) {
    console.error('Error sending delivery notification email:', error);
    throw error;
  }
}

// Send password reset email
async function sendPasswordResetEmail(user, resetToken) {
  const subject = 'Password Reset Request';
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
  
  const text = `
Hello ${user.username},

You requested a password reset. Please click the link below to continue:

${resetUrl}

This link will expire in 1 hour.

If you didn't request this, please ignore this email.
`;

  try {
    await sendEmail(user.email, subject, text);
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw error;
  }
}

// ---------- Seller request emails ----------

const SITE_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || process.env.GMAIL_USER;

// Stops names containing < > & from breaking the HTML
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

const wrapHtml = (title, bodyHtml) => `
  <div style="max-width:560px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;color:#1c1917;">
    <div style="background:#064e3b;color:#ffffff;padding:20px 24px;border-radius:8px 8px 0 0;">
      <div style="font-size:20px;font-weight:bold;">GlobaAgora</div>
    </div>
    <div style="border:1px solid #e7e5e4;border-top:none;padding:24px;border-radius:0 0 8px 8px;line-height:1.6;">
      <h2 style="margin:0 0 12px;color:#064e3b;">${title}</h2>
      ${bodyHtml}
    </div>
  </div>`;

// Send seller approval email
async function sendSellerApprovedEmail(user, businessName) {
  const subject = 'Your GlobaAgora seller request was approved';
  const text = `
Hello ${user.username},

Good news! Your request to sell${businessName ? ` as ${businessName}` : ''} on GlobaAgora has been approved.

Your account is now a seller account. Log in to get started: ${SITE_URL}

Welcome aboard, and thank you for choosing GlobaAgora.
`;
  const html = wrapHtml('Your seller request was approved', `
    <p>Hi ${esc(user.username)},</p>
    <p>Good news! Your request to sell${businessName ? ` as <strong>${esc(businessName)}</strong>` : ''} on GlobaAgora has been approved.</p>
    <p>Your account is now a seller account. Log in to get started.</p>
    <p style="margin:24px 0;">
      <a href="${SITE_URL}" style="background:#064e3b;color:#ffffff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">Go to GlobaAgora</a>
    </p>
    <p style="color:#78716c;font-size:13px;">Welcome aboard, and thank you for choosing GlobaAgora.</p>`);

  await sendEmail(user.email, subject, text, html);

  // console.log("sent email with following content: " + text);
}

// Send seller rejection email (generic reason)
async function sendSellerRejectedEmail(user, businessName) {
  const subject = 'Update on your GlobaAgora seller request';
  const text = `
Hello ${user.username},

Thank you for your interest in selling${businessName ? ` as ${businessName}` : ''} on GlobaAgora.

After reviewing your request, we're unable to approve it at this time. This can happen when the submitted business details could not be verified or do not currently meet our seller requirements.

Your account remains active as a regular account, and you can keep shopping as usual.

If you believe this was a mistake, contact us at ${SUPPORT_EMAIL}.
`;
  const html = wrapHtml('Update on your seller request', `
    <p>Hi ${esc(user.username)},</p>
    <p>Thank you for your interest in selling${businessName ? ` as <strong>${esc(businessName)}</strong>` : ''} on GlobaAgora.</p>
    <p>After reviewing your request, we're unable to approve it at this time. This can happen when the submitted business details could not be verified or do not currently meet our seller requirements.</p>
    <p>Your account remains active as a regular account, and you can keep shopping as usual.</p>
    <p>If you believe this was a mistake, contact us at <a href="mailto:${esc(SUPPORT_EMAIL)}">${esc(SUPPORT_EMAIL)}</a>.</p>`);

  await sendEmail(user.email, subject, text, html);
}

// Send admin welcome email (new admin account created)
async function sendAdminWelcomeEmail(user) {
  const subject = 'Welcome to the GlobaAgora Admin Team';
  const text = `
Hello ${user.username},

Your admin account on GlobaAgora has been successfully created. Welcome to the team!

To get your admin privileges, please sign out and sign in again. Log in here: ${SITE_URL}

Thank you for being part of GlobaAgora.
`;
  const html = wrapHtml('Welcome to the admin team', `
    <p>Hi ${esc(user.username)},</p>
    <p>Your admin account on GlobaAgora has been successfully created. Welcome to the team!</p>
    <p>To get your admin privileges, please <strong>sign out and sign in again</strong>.</p>
    <p style="margin:24px 0;">
      <a href="${SITE_URL}" style="background:#064e3b;color:#ffffff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">Go to GlobaAgora</a>
    </p>
    <p style="color:#78716c;font-size:13px;">Thank you for being part of GlobaAgora.</p>`);

  await sendEmail(user.email, subject, text, html);
}

// Send admin promotion email (existing user promoted to admin)
async function sendAdminPromotedEmail(user) {
  const subject = 'You have been promoted to admin on GlobaAgora';
  const text = `
Hello ${user.username},

Good news! Your account on GlobaAgora has been promoted to an admin account.

To get your admin privileges, please sign out and sign in again. Log in here: ${SITE_URL}

Your existing login credentials will continue to work, and you'll now have access to the admin dashboard and additional administrative features.

Welcome aboard, and thank you for being part of GlobaAgora.
`;
  const html = wrapHtml('You have been promoted to admin', `
    <p>Hi ${esc(user.username)},</p>
    <p>Good news! Your account on GlobaAgora has been promoted to an admin account.</p>
    <p>To get your admin privileges, please <strong>sign out and sign in again</strong>.</p>
    <p>Your existing login credentials will continue to work, and you'll now have access to the admin dashboard and additional administrative features.</p>
    <p style="margin:24px 0;">
      <a href="${SITE_URL}" style="background:#064e3b;color:#ffffff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">Go to GlobaAgora</a>
    </p>
    <p style="color:#78716c;font-size:13px;">Welcome aboard, and thank you for being part of GlobaAgora.</p>`);

  await sendEmail(user.email, subject, text, html);
}

// Generic email sending function
async function sendEmail(to, subject, text, html) {
  try {
    const info = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: to,
      subject: subject,
      text: text,
      ...(html && { html })
    });
    console.log('Email sent: %s', info.messageId);
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
}

module.exports = { 
  sendEmail,
  sendOrderConfirmationEmail,
  sendDeliveryNotificationEmail,
  sendPasswordResetEmail,
  sendSellerApprovedEmail,
  sendSellerRejectedEmail,
  sendAdminWelcomeEmail,
  sendAdminPromotedEmail
};
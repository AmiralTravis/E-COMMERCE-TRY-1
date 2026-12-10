<!-- components/FooterFrontend.vue -->
<template>
  <footer class="footer">
    <div class="footer-inner">
      <!-- Brand -->
      <div class="brand">
        <!-- <router-link to="/" class="logo" aria-label="Home"> -->
          <img src="@/assets/logo.png" alt="GlobaAgora" class="logo-image" />
        <!-- </router-link> -->
        <p class="tagline">Shop Globally. Live better</p>
        <div class="gold-rule"></div>
        <p class="subline">
          Your trusted international marketplace for premium fashion, electronics and more.
        </p>
      </div>

      <!-- Shop categories -->
      <nav class="shop" aria-label="Shop categories">
        <h2 class="section-title">Shop Categories</h2>
        <div class="gold-rule gold-rule--title"></div>

        <div class="groups">
          <div
            v-for="category in mainCategories"
            :key="category.id"
            class="group"
          >
            <h3 class="group-title">{{ category.name }}</h3>
            <ul>
              <li v-for="subCat in category.subCategories" :key="subCat.id">
                <a :href="categoryUrl(subCat.id)" class="footer-link">
                  {{ subCat.name }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>

    <!-- Bottom bar -->
    <div class="bottom-bar">
      <div class="bottom-inner">
        <p class="copyright">&copy; {{ currentYear }} GlobaAgora. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue';

const currentYear = new Date().getFullYear();

// Same category data as SubHeader.vue — keep both in sync
// (or move this into a shared store/constants file).
const mainCategories = ref([
  {
    id: 1,
    name: 'Electronics',
    subCategories: [
      { id: 'Laptops', name: 'Laptops' },
      { id: 'Smartphones', name: 'Smartphones' },
      { id: 'Wearables', name: 'Wearables' },
      { id: 'Headphones', name: 'Headphones' },
      { id: 'Cameras', name: 'Cameras' },
      { id: 'Gaming Consoles', name: 'Gaming Consoles' }
    ]
  },
  {
    id: 2,
    name: 'Home Appliances',
    subCategories: [
      { id: 'Kitchen Appliances', name: 'Kitchen Appliances' },
      { id: 'Air Purifiers', name: 'Air Purifiers' },
      { id: 'Vacuum Cleaners', name: 'Vacuum Cleaners' }
    ]
  },
  {
    id: 3,
    name: 'Furniture',
    subCategories: [
      { id: 'Ergonomic Chairs', name: 'Ergonomic Chairs' },
      { id: 'Desks Tables', name: 'Desks and Tables' }
    ]
  },
  {
    id: 4,
    name: 'Fashion',
    subCategories: [
      { id: 'Clothing', name: 'Clothing' },
      { id: 'Watches', name: 'Watches' },
      { id: 'Shoes', name: 'Shoes' },
      { id: 'Bags', name: 'Bags' }
    ]
  }
]);

// Same URL format as SubHeader. A plain <a href> does a full page load,
// so the products page refreshes with the category in the URL.
const categoryUrl = (id) =>
  `/products?page=1&minPrice=0&maxPrice=5000&categories=${id.replace(/ /g, '+')}`;
</script>

<style scoped>
/*
  Font: add this once to index.html <head> for the best look
  (falls back to Georgia / Times if not loaded):
  <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
*/
.footer {
  --gold: #c4a553;
  --gold-soft: rgba(196, 165, 83, 0.35);
  --text: #ebebeb;
  --muted: #b9c4c1;

  position: relative;
  background:
    /* radial-gradient(ellipse at 15% 0%, rgba(33, 78, 15, 0.35), transparent 55%), */
    #04221F;
  color: var(--text);
  font-family: 'Crimson Text', Georgia, 'Times New Roman', serif;
  border-top: 1px solid var(--gold-soft);
  margin-top: 3rem;
}

.footer-inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 3rem;
  max-width: 1450px;
  margin: 0 auto;
  padding: 3rem 1.5rem 2.5rem;
}

/* Brand column */
.brand {
  flex: 0 1 380px;
}

.logo {
  display: inline-block;
  text-decoration: none;
}

.logo-image {
  height: 60px;
  width: auto;
  min-width: 165px;
  display: block;
}

.tagline {
  margin: 0.6rem 0 0.9rem;
  font-size: 1rem;
  font-style: italic;
  color: #b9c4c1;
}

.subline {
  margin: 1rem 0 0;
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--muted);
  max-width: 32ch;
}

/* Gold divider lines */
.gold-rule {
  height: 1px;
  width: 100%;
  background: linear-gradient(90deg, var(--gold) 0%, var(--gold-soft) 60%, transparent 100%);
}

.gold-rule--title {
  width: 100%;
  margin-bottom: 1.5rem;
}

/* Categories */
.shop {
  flex: 1 1 auto;
  max-width: 820px;
  padding-left: 3rem;
  border-left: 1px solid var(--gold-soft);
}

.section-title {
  margin: 0 0 0.7rem;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #e1e1e1;
}

.groups {
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  gap: 2rem 2.5rem;
}

.group-title {
  margin: 0 0 0.7rem;
  padding-bottom: 0.4rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #bda35b;
  border-bottom: 1px solid var(--gold-soft);
  font-family: 'Inter', sans-serif;

}

.group ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.footer-link {
  position: relative;
  display: inline-block;
  padding: 0.28rem 0 0.28rem 1.4rem;
  font-size: 0.95rem;
  color: #6a935b;
  text-decoration: none;
  transition: color 0.25s, transform 0.25s;
  font-family: 'Inter', sans-serif;

}

.footer-link::before {
  content: '\2192';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-52%);
  font-size: 0.9rem;
  color: var(--gold);
  transition: transform 0.25s;
}

.footer-link:hover {
  color: var(--gold);
}

.footer-link:hover::before {
  transform: translate(4px, -52%);
}

.footer-link:focus-visible,
.logo:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 3px;
  border-radius: 2px;
}

/* Bottom bar */
.bottom-bar {
  border-top: 1px solid var(--gold-soft);
  background: rgba(0, 0, 0, 0.18);
}

.bottom-inner {
  max-width: 1450px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.copyright {
  margin: 0;
  font-size: 1rem;
  color: var(--muted);
}

/* Responsive */
@media (max-width: 1100px) {
  .footer-inner {
    flex-direction: column;
    gap: 2.5rem;
  }

  .shop {
    max-width: none;
    width: 100%;
    padding-left: 0;
    padding-top: 2rem;
    border-left: none;
    border-top: 1px solid var(--gold-soft);
  }

  .groups {
    grid-template-columns: repeat(2, 1fr);
    justify-content: stretch;
  }
}

@media (max-width: 520px) {
  .footer-inner {
    padding: 2rem 1rem 1.5rem;
  }

  .groups {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .footer-link,
  .footer-link::before {
    transition: none;
  }
}
</style>
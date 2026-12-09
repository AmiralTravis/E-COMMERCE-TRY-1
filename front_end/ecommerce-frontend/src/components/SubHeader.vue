<!-- components/SubHeader.vue -->
<template>
    <div 
      class="bg-[#04221F]/90 text-gray-100 py-0 shadow-md duration-0"
     
    >
      <div class="max-w-7xl mx-auto">
        <!-- Main Categories -->
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-16">
            <div 
              v-for="category in mainCategories" 
              :key="category.id"
              class="group relative cursor-pointer whitespace-nowrap"
              @mouseenter="activeCategory = category.id"
              @mouseleave="activeCategory = null"
            >
              <div class="flex items-center space-x-1 py-2">
                <span>{{ category.name }}</span>
                <svg v-if="category.subCategories" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              
              <!-- Dropdown for subcategories -->
              <div 
                v-if="category.subCategories && activeCategory === category.id"
                class="absolute top-full left-0 w-48 bg-white shadow-lg rounded-md py-2 z-50"
                @mouseenter="activeCategory = category.id"
                @mouseleave="activeCategory = null"
              >
          
                <a
                  v-for="subCat in category.subCategories"
                  :key="subCat.id"
                  :href="`/products?page=1&minPrice=0&maxPrice=5000&categories=${subCat.id.replace(/ /g, '+')}`"
                  class="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                >
                  {{ subCat.name }}
                </a>
              </div>
            </div>
          </div>
  

          <!-- Vertical Divider -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-px text-white/30 shrink-0"
            viewBox="0 0 1 24"
            fill="currentColor"
          >
            <path d="M0 0h1v24H0z" />
          </svg>

          <!-- Quick Filters -->
          <div class="flex items-center space-x-16 shrink-0">
            <button 
              v-for="filter in quickFilters" 
              :key="filter.id"
              @click="handleQuickFilterClick(filter.id)"
              class=" quick-filter px-3 py-1 text-sm transition-colors"
            >
              {{ filter.name }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onUnmounted, nextTick } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  
  const activeCategory = ref(null);
  const showSubHeader = ref(true);
  const lastScrollPosition = ref(0);
  const router = useRouter();
  const route = useRoute();
  
  // Sample data - Replace with your actual data from API/store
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
      name: 'Fashion Accessories',
      subCategories: [
        { id: 'Clothing', name: 'Clothing' },
        { id: 'Watches', name: 'Watches' },
        { id: 'Shoes', name: 'Shoes' },
        { id: 'Bags', name: 'Bags' }
      ]
    }
  ]);
  
  const quickFilters = ref([
    { id: 'new', name: 'New' },
    { id: 'sale', name: 'On Sale' },
    { id: 'popular', name: 'Popular' },
    { id: 'featured', name: 'Featured' }
  ]);
  
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.warn(`[SubHeader] No element with id="${id}" found on this page`);
    }
  };

  const handleQuickFilterClick = async (filterId) => {
    // Don't let a store error block the scroll
    try {
      toggleFilter(filterId);
    } catch (e) {
      console.error('toggleFilter failed:', e);
    }

    // If not on the home page, go there first, then scroll
    if (route.path !== '/') {
      await router.push('/');
      await nextTick();
      setTimeout(() => scrollToSection(filterId), 150);
    } else {
      scrollToSection(filterId);
    }
  };

  // Hide/show subheader on scroll
  const handleScroll = () => {
    const currentScrollPosition = window.scrollY;
    
    if (currentScrollPosition < 0) {
      return;
    }
    
    // Show/hide based on scroll direction
    if (Math.abs(currentScrollPosition - lastScrollPosition.value) < 60) {
      return;
    }
  
    showSubHeader.value = currentScrollPosition < lastScrollPosition.value;
    lastScrollPosition.value = currentScrollPosition;
  };
  
  onMounted(() => {
    window.addEventListener('scroll', handleScroll);
  });
  
  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });
  </script>
  
  <style scoped>
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }

  .quick-filter {
    color : #64a33b
  }
  </style>
  

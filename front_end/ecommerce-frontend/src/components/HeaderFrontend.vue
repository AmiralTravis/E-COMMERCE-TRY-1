<!-- components/HeaderFrontend.vue -->
<template>
  <header class="header">
    <nav class="nav">
      <!-- Logo Section -->
      <router-link to="/" class="logo">
        <img src="@/assets/logo.png" alt="Logo" class="logo-image" />
      </router-link>
      <div class="search-wrapper">
        <SearchBar :categories="categories" />
      </div>
      <router-link to="/products" class="products-link" @click.native="resetFilters">Products</router-link>
      <template v-if="isAuthenticated">
        <router-link 
          v-if="!isSeller && !isAdmin && !isSuperAdmin"
          to="/seller-registration"
          class="seller-link"
        >
          Become a Seller
        </router-link>
        <router-link 
          v-else-if="isSeller && !isAdmin && !isSuperAdmin"
          to="/seller"
          class="seller-link"
        >
          Seller Dashboard
        </router-link>
      </template>
      <router-link to="/cart" class="cart-link">
        <div class="cart-link-div">
          <span 
            v-if="cartItemCount>9" 
            class="cart-count-plus"
          >
            {{ '9+' }}
          </span>

          <span 
            v-else-if="cartItemCount" 
            class="cart-count"
          >
            {{ cartItemCount }}
          </span>

          <img src="@/assets/cart-icon.png" alt="Cart" class="cart-icon" />
        </div>
      </router-link>
      
      
        <template v-if="isAuthenticated">
          <div class="user-nav-container" @click="showDropdown = !showDropdown">
            <div class="user-nav" ref="reference">
              <div class="avatar">
                <template v-if="profilePicUrl">
                  <img 
                    :src="profilePicUrl" 
                    alt="User Avatar" 
                    class="avatar-image cursor-pointer"
                    @click="toggleAvatarMenu"
                  />
                </template>
                <template v-else>
                  <span class="avatar-initials">{{ userInitials }}</span>
                </template>
              </div>
              <div>
                <template v-if="isSuperAdmin || isAdmin">
                  <div class="admin-link">
                    {{ isSuperAdmin ? 'Superadmin' : 'Admin' }}
                  </div>
                </template>
                <template v-else>
                  <div style="padding : 0.1rem"></div>
                </template>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#a0a0a0"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                :class="{ 'rotated': showDropdown }"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>




            <!-- Dropdown Menu -->
            <div
              v-show="showDropdown"
              ref="floating"
              class="dropdown-menu"
              :style="floatingStyles"
            >
              <router-link v-if="isSuperAdmin || isAdmin" to="/admin" class="dropdown-item">
                <img src="@/assets/dashboard-icon.svg" alt="Cart" class="dropdown-icon" />                
                Dashboard
              </router-link>
              <router-link to="/profile" class="dropdown-item">
                <img src="@/assets/profile-icon.svg" alt="Cart" class="dropdown-icon" />
                My Profile
              </router-link>
              <router-link to="/orders" class="dropdown-item">
                <img src="@/assets/orders-icon.svg" alt="Cart" class="dropdown-icon" />
                <div>Orders</div>
              </router-link>
              <button @click="handleLogout" class="dropdown-item logout-item">
                <img src="@/assets/logout-icon.svg" alt="Cart" class="logout-icon" /> 
                Logout
              </button>
            </div>





            <!-- Avatar Upload Menu -->
            <div v-if="showAvatarMenu" class="avatar-upload-menu" @click.stop>
              <input
                type="file"
                ref="avatarInput"
                accept="image/*"
                @change="handleAvatarUpload"
                class="hidden"
              />
              <button @click="$refs.avatarInput.click()" class="menu-item">
                Change Avatar
              </button>
            </div>
          </div>
        </template>





        <template v-else>
          <div class="user-nav-container">
            <div class="user-nav">
              <div class="avatar">
                <img 
                  :src="guestAvatar" 
                  alt="Guest" 
                  class="avatar-image"
                />
              </div>
              <span class="username hide-on-mobile">Guest</span>
            </div>
          </div>
          <router-link to="/login" class="login-btn">Login</router-link>
        </template> 

    </nav>
  </header>
</template>

<script>
import { defineComponent, computed, ref, watch } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { useRouter } from 'vue-router';
import SearchBar from './SearchBar.vue';
import { useCategoryStore } from '../stores/category';
import { useFilterStore } from '../stores/useFilterStore';
import guestAvatar from '@/assets/guest-avatar.png';
import {
  useFloating,
  offset,
  shift,
  autoUpdate
} from '@floating-ui/vue';

export default defineComponent({
  name: 'HeaderFrontend',
  components: {
    SearchBar,
  },
  setup() {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    const router = useRouter();
    const filterStore = useFilterStore();

    const showDropdown = ref(false);
    const reference = ref(null);
    const floating = ref(null);

    const { floatingStyles } = useFloating(
      reference,
      floating,
      {
        placement: 'bottom',
        middleware: [
          offset(18),
          shift({
            padding: 16
          })
        ],
        whileElementsMounted: autoUpdate
      }
    );

    const showNotifications = ref(false);
    const showAvatarMenu = ref(false);
    const avatarInput = ref(null);
    
    const notifications = ref([
      { id: 1, message: 'Your order has been shipped!', time: '2 hours ago', read: false },
      { id: 2, message: 'New products available', time: '1 day ago', read: true }
    ]);

    // Create a ref for profile picture URL
    const profilePicUrl = ref('');

    // Watch for changes in the user's profile picture
    watch(
      () => authStore.user?.profilePicUrl,
      (newUrl) => {
        if (newUrl) {
          // Add a timestamp query parameter to force refresh
          const separator = newUrl.includes('?') ? '&' : '?';
          profilePicUrl.value = `${newUrl}${separator}t=${Date.now()}`;
        } else {
          profilePicUrl.value = '';
        }
      },
      { immediate: true }
    );

    const unreadNotifications = computed(() => 
      notifications.value.filter(n => !n.read).length
    );

    const isAuthenticated = computed(() => authStore.isAuthenticated);
    const isAdmin = computed(() => authStore.isAdmin);
    const isSuperAdmin = computed(() => authStore.isSuperAdmin);
    const isSeller = computed(() => authStore.isSeller); // Add this computed property

    const cartItemCount = computed(() => cartStore.itemCount);

    const userInitials = computed(() => {
      const name = authStore.user?.username || '';
      return name ? name.charAt(0).toUpperCase() : '';
    });

    const handleLogout = async () => {
      showDropdown.value = false;
      authStore.logout();
      router.push('/');
    };

    const toggleNotifications = () => {
      showNotifications.value = !showNotifications.value;
    };

    const markAllAsRead = () => {
      notifications.value = notifications.value.map(n => ({ ...n, read: true }));
    };

    const toggleAvatarMenu = () => {
      showAvatarMenu.value = !showAvatarMenu.value;
    };

    const handleAvatarUpload = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      try {
        await authStore.updateAvatar(file);
        showAvatarMenu.value = false;
        // Refresh the profile picture URL
        profilePicUrl.value = `${authStore.user.profilePicUrl}?t=${Date.now()}`;
      } catch (error) {
        console.error('Avatar upload failed:', error);
      }
    };

    const categoryStore = useCategoryStore();
    const categories = computed(() => categoryStore.categories);

    const resetFilters = () => {
      filterStore.resetFilters();
      router.push({ path: '/products', query: {} });
    };

    return {
      authStore,
      isAuthenticated,
      isAdmin,
      isSuperAdmin,
      isSeller,
      cartItemCount,
      handleLogout,
      userInitials,
      showDropdown,
      showNotifications,
      showAvatarMenu,
      avatarInput,
      notifications,
      unreadNotifications,
      toggleNotifications,
      markAllAsRead,
      toggleAvatarMenu,
      handleAvatarUpload,
      categories,
      resetFilters,
      guestAvatar,
      profilePicUrl,
      floatingStyles,
      reference,
      floating,
    };
  }
});
</script>
<!-- Keep your existing styles -->

<style scoped>
.header {
  background-color: #04221F;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 5px;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1450px;
  max-height: 60px;
  margin: 0 auto;
  gap: 1.5rem
}


.nav a:not(.logo, .cart-link) {
  color: #ebebeb;
  text-decoration: none;
  padding: 0.45rem 0.75rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav a:hover:not(.logo) {
  background-color: #214e0f;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #b8be5e;
  padding : 0.45rem 0rem;
  text-decoration: none;
}

.logo-image {
  height: 55px; /* Adjust the height as needed */
  width: auto; /* Maintain aspect ratio */
  min-width: 165px;
  margin: auto;
}


.search-wrapper {
  flex: 1 1 400px;
  max-width: 800px;
  min-width: 180px;
}


.cart-link {
  padding: 0.25rem 0.85rem 0.25rem 0.75rem;
  font-size: 16px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.cart-link-div {
  position: relative;
  display: flex;
  align-items: center;
}


.cart-count {
  min-width: 18px;
  min-height: 19px;
  position: absolute;
  bottom: 11px;
  left: 26px;
  background-color: #a84b11;
  color: rgb(255, 255, 255);
  border-radius: 100%;
  padding: 1.25px 6.5px 0px 6.5px;
  font-size: 12px;
}

.cart-count-plus {
  min-width: 18px;
  min-height: 19px;
  position: absolute;
  bottom: 11px;
  left: 26px;
  background-color: #a84b11;
  color: rgb(255, 255, 255);
  border-radius: 100%;
  padding: 1.25px 1.75px 0px 3px;
  font-size: 12px;
}

.cart-icon {
  max-width: 35px; 
  height: 30px; 
}


.login-btn, .logout-btn {
  background-color: #3498db;
  color: white !important;
}

.signup-btn {
  background-color: #2ecc71;
  color: white !important;
}


.user-nav-container {
  display: flex;
  align-items: center;
  position: relative;
  cursor: pointer;
}

.user-nav {
  display: flex;
  align-items: center;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  background-color: #04221F;
  margin: 0 auto;
}

.user-nav svg {
  transition: transform 0.2s ease;
}

.user-nav svg.rotated {
  transform: rotate(180deg);
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #a18338;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-initials {
  color: white;
  font-weight: bold;
  font-size: 14px;
}

.username {
  color: #c4a553;
  font-size: 14px;
  padding: 0rem 0.5rem;
}

.admin-link {
  color: #c4a553;
  user-select: none;
  -webkit-user-select: none;
  padding: 0rem 0.5rem;
}


/* 
@media (max-width: 768px) {
  .nav {
    flex-direction: column;
    gap: 1rem;
  }
  
  .nav-links {
    flex-wrap: wrap;
    justify-content: center;
  }
} */

/* .user-nav {
  position: relative;
  cursor: pointer;
} */


.dropdown-menu {
  position: absolute;
  background-color: hsl(91, 49%, 29%);
  border-radius: 8px;
  width: 150px;
  z-index: 1000;
}


.dropdown-item {
  height: 50px;
  width: 150px;
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  color: #333;
  text-decoration: none;
  transition: background-color 0.2s;
}

.dropdown-icon {
  width: 50%;
  height: 50%;
  flex-grow: 0;
  flex-basis: 0%;
  padding: 0px 8px 0px 0px
}


.logout-icon {
  position: absolute;
  left: 12px;
  max-width: 30px;
  max-height: 100%;
  padding: 0px 8px 0px 0px
}

.dropdown-item:hover {
  background-color: #dcc750;
}

.icon {
  margin-right: 0.5rem;
}

.logout-item {
  border-top: 1px solid #eee;
  color: #db7851;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  border-radius: 8px;
  padding-left: 2.5rem;
}

.logout-item:hover {
    color: #813921;
}







/* @media (max-width: 1024px) {
  .hide-on-mobile {
    display: none;
  }
  
  .logo-image {
    height: 50px;
    min-width: 150px;
  }

  .cart-link {
    padding: 0.5rem !important;
  }

  .nav-links {
    gap: 0.5rem;
  }

  .products-link {
    margin-left: 5px;
  }

  .notification-icon {
    margin-right: 5px;
  }

  .avatar {
    width: 28px;
    height: 28px;
  }

  .cart-icon {
    min-width: 32px;
    height: 32px;
  }
}

@media (max-width: 768px) {
  .nav {
    padding: 0.5rem;
  }

  .logo-image {
    height: 40px;
    min-width: 120px;
  }

  .cart-icon {
    min-width: 28px;
    height: 28px;
  }

  .avatar {
    width: 24px;
    height: 24px;
  }

  .avatar-initials {
    font-size: 12px;
  }

  .notification-icon {
    font-size: 1rem;
    padding: 0.25rem;
  }

  .admin-link {
    font-size: 0.875rem;
    padding: 0.25rem 0.5rem;
  }
} */


.avatar-image {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #795a36;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.avatar-initials {
  color: white;
  font-weight: bold;
  font-size: 14px;
}

/* .user-nav-container {
  position: relative;
  cursor: pointer;
}

.user-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  background-color: #220404;
} */


</style>
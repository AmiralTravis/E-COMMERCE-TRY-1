<!-- components/SellerRegistration.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed px-4 py-10"
       style="background-image: url('/src/assets/bkgrnd.jpg')">
    <router-link 
      to="/" 
      class="absolute top-6 left-6 p-2 rounded-full bg-emerald-900/90 hover:bg-emerald-800/80 transition-colors"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
    </router-link>
    
    <transition name="box-fade" mode="out-in">
      <div 
        key="signup-box"
        class="w-full max-w-4xl p-10 bg-white/95 backdrop-blur-sm shadow-2xl rounded-lg border border-stone-200/50"
      >
        <div class="mb-8 text-center">
          <h1 class="text-3xl font-playfair text-emerald-900">Become a Seller</h1>
          <p class="mt-2 text-stone-600 font-light">Register as a seller to start selling on our platform</p>
        </div>
        
        <form @submit.prevent="submitSellerForm">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            <!-- Left Column: Account Details -->
            <div class="space-y-6">
              <!-- Username Field -->
              <div class="space-y-2">
                <label for="username" class="block text-sm font-medium text-emerald-900 font-libre">Username</label>
                <div class="relative">
                  <input 
                    type="text" 
                    id="username" 
                    v-model.trim="username" 
                    required
                    class="w-full pl-4 pr-10 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200 bg-white/50 font-libre"
                    :class="{ 'border-red-500': errorMessage }"
                  >
                </div>
              </div>

              <!-- Email Field -->
              <div class="space-y-2">
                <label for="email" class="block text-sm font-medium text-emerald-900 font-libre">Email</label>
                <div class="relative">
                  <input 
                    type="email" 
                    id="email" 
                    v-model.trim="email" 
                    required
                    class="w-full pl-4 pr-10 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200 bg-white/50 font-libre"
                    :class="{ 'border-red-500': errorMessage }"
                  >
                </div>
              </div>

              <!-- Password Field -->
              <div class="space-y-2">
                <label for="password" class="block text-sm font-medium text-emerald-900 font-libre">Password</label>
                <div class="relative">
                  <input 
                    :type="showPassword ? 'text' : 'password'" 
                    id="password" 
                    v-model.trim="password" 
                    required
                    class="w-full pl-4 pr-10 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200 bg-white/50 font-libre"
                    :class="{ 'border-red-500': errorMessage }"
                  >
                  <button 
                    type="button"
                    @click="showPassword = !showPassword"
                    class="absolute right-3 top-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-stone-400 hover:text-emerald-800 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-stone-400 hover:text-emerald-800 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Column: Business Details + Actions -->
            <div class="space-y-6">
              <!-- Business Name Field -->
              <div class="space-y-2">
                <label for="businessName" class="block text-sm font-medium text-emerald-900 font-libre">Business Name</label>
                <div class="relative">
                  <input 
                    type="text" 
                    id="businessName" 
                    v-model.trim="businessName" 
                    required
                    class="w-full pl-4 pr-10 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200 bg-white/50 font-libre"
                    :class="{ 'border-red-500': errorMessage }"
                  >
                </div>
              </div>

              <!-- Tax ID Field -->
              <div class="space-y-2">
                <label for="taxId" class="block text-sm font-medium text-emerald-900 font-libre">Tax ID</label>
                <div class="relative">
                  <input 
                    type="text" 
                    id="taxId" 
                    v-model.trim="taxId" 
                    required
                    class="w-full pl-4 pr-10 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-emerald-800 focus:border-transparent outline-none transition-all duration-200 bg-white/50 font-libre"
                    :class="{ 'border-red-500': errorMessage }"
                  >
                </div>
              </div>

              <!-- Success/Error Messages -->
              <div v-if="successMessage" class="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p class="text-green-600 text-sm font-libre">{{ successMessage }}</p>
              </div>

              <div v-if="errorMessage" class="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p class="text-red-600 text-sm font-libre">{{ errorMessage }}</p>
              </div>

              <!-- Submit Button -->
              <button 
                type="submit" 
                :disabled="loading"
                class="w-full bg-emerald-900 text-white py-3 rounded-lg hover:bg-emerald-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium font-libre shadow-lg hover:shadow-xl"
              >
                <span v-if="loading" class="flex items-center justify-center">
                  <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Registering...
                </span>
                <span v-else>Register as Seller</span>
              </button>

              <!-- Login Link -->
              <div class="text-center text-sm text-stone-600 font-libre">
                <p>Already have an account? 
                  <router-link 
                    to="/login" 
                    class="text-emerald-900 hover:text-emerald-800 underline font-medium"
                  >
                    Log in
                  </router-link>
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const username = ref('');
const email = ref('');
const password = ref('');
const businessName = ref('');
const taxId = ref('');
const successMessage = ref('');
const errorMessage = ref('');
const loading = ref(false);
const showPassword = ref(false);

const submitSellerForm = async () => {
  loading.value = true;
  successMessage.value = '';
  errorMessage.value = '';
  try {
    const sellerData = {
      username: username.value,
      email: email.value,
      password: password.value,
      businessName: businessName.value,
      taxId: taxId.value,
    };
    console.log('Seller Data:', sellerData); // Log the payload

    await authStore.registerSeller(sellerData);
    successMessage.value = 'Seller registration submitted for approval!';
    router.replace('/seller-pending');
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Error registering as seller. Please try again.';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.box-fade-enter-active,
.box-fade-leave-active {
  transition: all 0.3s ease;
  transform-origin: center;
}

.box-fade-enter-from,
.box-fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
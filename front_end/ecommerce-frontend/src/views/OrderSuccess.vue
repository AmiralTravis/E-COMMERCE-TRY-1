<!-- views/OrderSuccess.vue -->
<template>
  <div class="max-w-2xl mx-auto py-6 px-4 md:px-8">
    <div class="bg-white rounded-xl shadow-lg overflow-hidden">
      <!-- Header -->
      <div class="bg-gradient-to-r from-blue-600 to-blue-800 py-9 px-6 flex items-center gap-5">
        <div class="shrink-0 w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-md">
          <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h1 class="text-xl md:text-2xl font-bold text-white leading-tight">
            Thank you for your order!
          </h1>
          <p class="mt-1 text-sm text-blue-100">Your payment was successful.</p>
        </div>
      </div>

      <div class="p-6">
        <!-- Confirmation email notice -->
        <div class="flex items-center gap-4 bg-gray-50 p-4 rounded-lg mb-5">
          <div class="shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
            <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <p class="text-sm text-gray-600 leading-relaxed">
            <span class="font-semibold text-gray-800">Check your inbox.</span>
            You will receive a confirmation email with a digital copy of your receipt shortly.
          </p>
        </div>

        <!-- Status chips -->
        <div class="flex flex-wrap items-center gap-3 mb-3">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
            Order placed
          </span>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
            <span class="block w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            Processing
          </span>
        </div>
        <p class="text-sm text-gray-500 mb-7">
          There's nothing more you need to do. You can leave this page and check your order's progress anytime from your orders page.
        </p>

        <!-- Actions -->
        <div class="flex flex-col sm:flex-row gap-3">
          <router-link
            to="/"
            class="flex-1 text-center bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold py-3 px-6 rounded-lg shadow hover:from-blue-700 hover:to-blue-900 transition-colors"
          >
            Return to Home
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { onMounted } from 'vue';

export default {
  name: 'OrderSuccess',
  setup() {
    onMounted(() => {
      sessionStorage.removeItem('selectedAddress');

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
    });

    return {};
  },
};
</script>

<style scoped>
/* Styling is handled with Tailwind classes in the template */
</style>
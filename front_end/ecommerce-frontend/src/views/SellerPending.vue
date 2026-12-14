<template>
  <div class="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed px-4 py-6"
       style="background-image: url('/src/assets/bkgrnd.jpg')">
    <div class="w-full max-w-xl bg-white/95 backdrop-blur-sm shadow-2xl rounded-lg border border-stone-200/50 overflow-hidden">

      <!-- Header -->
      <div class="px-8 pt-7 pb-4 text-center">
        <div class="mx-auto w-12 h-12 rounded-full bg-emerald-900 flex items-center justify-center shadow-md">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 class="mt-3 text-3xl font-playfair text-emerald-900">Request Sent!</h1>
        <p class="mt-2 text-stone-600 font-light font-libre">
          Your request to become a seller on GlobaAgora has been sent to our team.
        </p>
        <span class="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-medium font-libre">
          <span class="block w-1.5 h-1.5 rounded-full bg-amber-600"></span>
          Pending approval
        </span>
      </div>

      <div class="px-8 pb-6 space-y-4">
        <!-- Timeline -->
        <div class="flex items-start gap-4 bg-stone-50 border border-stone-200 p-3 rounded-lg">
          <div class="shrink-0 w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
            <svg class="w-5 h-5 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-emerald-900 font-libre">Approval takes up to 48 hours</h3>
            <p class="text-sm text-stone-600 mt-0.5 font-libre">
              Our admin team will review your details. Please wait until your request is approved.
            </p>
          </div>
        </div>

        <!-- What it means meanwhile -->
        <div class="flex items-start gap-4 bg-stone-50 border border-stone-200 p-3 rounded-lg">
          <div class="shrink-0 w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
            <svg class="w-5 h-5 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-emerald-900 font-libre">Meanwhile, nothing changes</h3>
            <p class="text-sm text-stone-600 mt-0.5 font-libre">
              Your account is a pending seller account. You can keep browsing and ordering like any regular user.
            </p>
          </div>
        </div>

        <!-- Email notice -->
        <div class="flex items-start gap-4 bg-stone-50 border border-stone-200 p-3 rounded-lg">
          <div class="shrink-0 w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
            <svg class="w-5 h-5 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-emerald-900 font-libre">We'll email you either way</h3>
            <p class="text-sm text-stone-600 mt-0.5 font-libre">
              You'll get an email once your request is reviewed, approved or not. Check spam if you don't see it.
            </p>
          </div>
        </div>

        <p class="text-center text-sm text-stone-500 font-libre">
          There's nothing more you need to do. You can leave this page.
        </p>

        <!-- Action -->
        <router-link
          to="/"
          class="block w-full text-center bg-emerald-900 text-white py-3 rounded-lg hover:bg-emerald-800 transition-colors duration-200 font-medium font-libre shadow-lg hover:shadow-xl"
        >
          Go to Home
        </router-link>
      </div>
    </div>
  </div>
</template>
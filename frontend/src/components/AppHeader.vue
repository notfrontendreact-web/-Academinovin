<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-3">
          <div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
          </div>
          <span class="text-xl font-bold text-gray-900">{{ $t('footer.academy') }}</span>
        </router-link>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-10">
          <router-link to="/" class="text-gray-600 hover:text-primary font-medium transition-colors" exact-active-class="text-primary">
            {{ $t('nav.home') }}
          </router-link>
          <router-link to="/courses" class="text-gray-600 hover:text-primary font-medium transition-colors" active-class="text-primary">
            {{ $t('nav.courses') }}
          </router-link>
          <a href="#" class="text-gray-600 hover:text-primary font-medium transition-colors">{{ $t('nav.articles') }}</a>
          <a href="#" class="text-gray-600 hover:text-primary font-medium transition-colors">{{ $t('nav.about') }}</a>
        </nav>

        <!-- Actions -->
        <div class="flex items-center gap-4">
          <button class="hidden sm:flex items-center gap-2 bg-gray-100 hover:bg-gray-200 rounded-xl px-4 py-2 text-sm text-gray-600 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            {{ $t('nav.search') }}
          </button>

          <!-- Language Switch -->
          <button
            @click="toggleLang"
            class="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 font-medium transition-colors"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            {{ locale === 'fa' ? 'EN' : 'FA' }}
          </button>

          <button class="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-xl text-sm font-medium transition-colors">
            {{ $t('nav.login') }}
          </button>
          <!-- Mobile menu button -->
          <button @click="mobileOpen = !mobileOpen" class="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <svg v-if="!mobileOpen" class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg v-else class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Nav -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileOpen" class="md:hidden bg-white border-t px-4 pb-4">
        <nav class="flex flex-col gap-3 pt-4">
          <router-link to="/" @click="mobileOpen = false" class="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 font-medium">
            {{ $t('nav.home') }}
          </router-link>
          <router-link to="/courses" @click="mobileOpen = false" class="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 font-medium">
            {{ $t('nav.courses') }}
          </router-link>
          <a href="#" class="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 font-medium">{{ $t('nav.articles') }}</a>
          <a href="#" class="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 font-medium">{{ $t('nav.about') }}</a>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { inject } from 'vue';

const { locale } = useI18n();
const setLang = inject('setLang');
const mobileOpen = ref(false);

function toggleLang() {
  const newLang = locale.value === 'fa' ? 'en' : 'fa';
  setLang(newLang);
 window.location.reload();
}
</script>
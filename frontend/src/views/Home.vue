<template>
  <div>
    <HeroSection />
    <CategoryGrid />

    <!-- Why Us Section -->
    <section class="bg-white py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-2xl md:text-3xl font-bold text-gray-900 mb-5">{{ $t('whyUs.title') }}</h2>
          <p class="text-gray-500 text-lg max-w-xl mx-auto">{{ $t('whyUs.subtitle') }}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center p-8 rounded-2xl hover:bg-gray-50 transition-colors">
            <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
            </div>
            <h3 class="font-bold text-gray-900 text-lg mb-3">{{ $t('whyUs.projectBased.title') }}</h3>
            <p class="text-sm text-gray-500 leading-8">{{ $t('whyUs.projectBased.desc') }}</p>
          </div>
          <div class="text-center p-8 rounded-2xl hover:bg-gray-50 transition-colors">
            <div class="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            </div>
            <h3 class="font-bold text-gray-900 text-lg mb-3">{{ $t('whyUs.support.title') }}</h3>
            <p class="text-sm text-gray-500 leading-8">{{ $t('whyUs.support.desc') }}</p>
          </div>
          <div class="text-center p-8 rounded-2xl hover:bg-gray-50 transition-colors">
            <div class="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
            </div>
            <h3 class="font-bold text-gray-900 text-lg mb-3">{{ $t('whyUs.experts.title') }}</h3>
            <p class="text-sm text-gray-500 leading-8">{{ $t('whyUs.experts.desc') }}</p>
          </div>
          <div class="text-center p-8 rounded-2xl hover:bg-gray-50 transition-colors">
            <div class="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            </div>
            <h3 class="font-bold text-gray-900 text-lg mb-3">{{ $t('whyUs.updated.title') }}</h3>
            <p class="text-sm text-gray-500 leading-8">{{ $t('whyUs.updated.desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <CourseSection :title="$t('courseSection.popular.title')" :subtitle="$t('courseSection.popular.subtitle')" :courses="popular" />
    <CourseSection :title="$t('courseSection.newest.title')" :subtitle="$t('courseSection.newest.subtitle')" :courses="newest" class="bg-white" />

    <!-- CTA Section -->
    <section class="py-28 bg-gradient-to-r from-primary to-primary-dark">
      <div class="max-w-4xl mx-auto px-4 text-center text-white">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">{{ $t('cta.title') }}</h2>
        <p class="text-white/80 text-xl mb-12 max-w-2xl mx-auto leading-10">
          {{ $t('cta.description') }}
        </p>
        <router-link
          to="/courses"
          class="inline-flex items-center gap-3 bg-white text-primary font-bold px-12 py-5 rounded-xl hover:bg-gray-100 transition-colors text-lg"
        >
          {{ $t('cta.button') }}
          <svg class="w-5 h-5" :class="$i18n.locale === 'fa' ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useApi } from '../composables/useApi';
import HeroSection from '../components/HeroSection.vue';
import CategoryGrid from '../components/CategoryGrid.vue';
import CourseSection from '../components/CourseSection.vue';

const { fetchPopular, fetchNewest } = useApi();
const popular = ref([]);
const newest = ref([]);

onMounted(async () => {
  const [p, n] = await Promise.all([fetchPopular(), fetchNewest()]);
  popular.value = p || [];
  newest.value = n || [];
});
</script>
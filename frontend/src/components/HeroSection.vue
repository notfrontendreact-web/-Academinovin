<template>
  <section class="relative bg-gradient-to-bl from-primary-dark via-primary to-primary-light overflow-hidden">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
      <div class="absolute bottom-10 left-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div class="grid md:grid-cols-2 gap-14 items-center">
        <!-- Text Content -->
        <div class="text-white">
          <span class="inline-block bg-white/20 backdrop-blur-sm text-sm font-medium px-5 py-2 rounded-full mb-8">
            {{ $t('hero.badge') }}
          </span>
          <h1 class="text-3xl md:text-5xl font-bold leading-relaxed mb-10">
            {{ $t('hero.title1') }}
            <br />
            <span class="text-accent">{{ $t('hero.titleHighlight') }}</span>
          </h1>
          <p class="text-white/80 text-lg mb-10 leading-10 max-w-lg">
            {{ $t('hero.description') }}
          </p>

          <div class="flex flex-wrap gap-5">
            <router-link to="/courses" class="bg-white text-primary hover:bg-gray-100 font-bold px-10 py-4 rounded-xl transition-colors flex items-center gap-2">
              {{ $t('hero.cta') }}
              <svg class="w-5 h-5" :class="locale === 'fa' ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </router-link>
            <a href="#categories" class="border-2 border-white/30 hover:border-white/60 text-white px-10 py-4 rounded-xl transition-colors font-medium">
              {{ $t('hero.guide') }}
            </a>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-2 gap-5">
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-7 text-white text-center">
            <div class="text-3xl font-bold mb-1">{{ formatNum(stats.totalStudents) }}</div>
            <div class="text-white/70 text-sm">{{ $t('hero.students') }}</div>
          </div>
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-7 text-white text-center">
            <div class="text-3xl font-bold mb-2">{{ formatNum(stats.totalCourses) }}</div>
            <div class="text-white/70 text-sm">{{ $t('hero.courseCount') }}</div>
          </div>
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-7 text-white text-center">
            <div class="text-3xl font-bold mb-2">{{ formatNum(stats.totalInstructors) }}</div>
            <div class="text-white/70 text-sm">{{ $t('hero.instructors') }}</div>
          </div>
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-7 text-white text-center">
            <div class="text-3xl font-bold mb-2">{{ formatNum(stats.totalHours) }}</div>
            <div class="text-white/70 text-sm">{{ $t('hero.hours') }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, reactive, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useApi } from '../composables/useApi';

const { locale } = useI18n();
const { fetchStats } = useApi();

const stats = reactive({
  totalStudents: 0,
  totalCourses: 0,
  totalInstructors: 0,
  totalHours: 0,
});

function formatNum(n) {
  return new Intl.NumberFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US').format(n);
}

onMounted(async () => {
  const data = await fetchStats();
  if (data) Object.assign(stats, data);
});
</script>
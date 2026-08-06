<template>
  <section class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-12">
        <div>
          <h2 class="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{{ title }}</h2>
          <p class="text-gray-500 text-lg" v-if="subtitle">{{ subtitle }}</p>
        </div>
        <router-link
          v-if="showAll"
          to="/courses"
          class="hidden sm:flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors text-lg"
        >
          {{ $t('courseSection.viewAll') }}
          <svg class="w-5 h-5" :class="locale === 'fa' ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </router-link>
      </div>

      <div v-if="courses.length === 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="i in 3" :key="i" class="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
          <div class="aspect-video bg-gray-200"></div>
          <div class="p-6 space-y-4">
            <div class="h-4 bg-gray-200 rounded w-3/4"></div>
            <div class="h-3 bg-gray-200 rounded w-full"></div>
            <div class="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <CourseCard v-for="course in courses" :key="course.id" :course="course" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import CourseCard from './CourseCard.vue';

const { locale } = useI18n();

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  courses: { type: Array, default: () => [] },
  showAll: { type: Boolean, default: true },
});
</script>
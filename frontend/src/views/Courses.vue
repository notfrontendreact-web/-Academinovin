<template>
  <div class="min-h-screen">
    <!-- Page Header -->
    <div class="bg-white border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 class="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{{ $t('coursesPage.title') }}</h1>
        <p class="text-gray-500 text-lg">{{ $t('coursesPage.chooseBest', { total: pagination.total }) }}</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <!-- Filters Bar -->
      <div class="bg-white rounded-2xl shadow-sm p-5 mb-10 flex flex-wrap items-center gap-5">
        <!-- Search -->
        <div class="relative flex-1 min-w-[200px]">
          <svg class="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <input
            v-model="searchQuery"
            @input="debouncedSearch"
            type="text"
            :placeholder="$t('coursesPage.searchPlaceholder')"
            class="w-full ps-10 pe-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
          />
        </div>

        <!-- Category Filter -->
        <select
          v-model="selectedCategory"
          @change="fetchData"
          class="bg-gray-50 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
        >
          <option value="all">{{ $t('coursesPage.allCategories') }}</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
        </select>

        <!-- Sort -->
        <select
          v-model="selectedSort"
          @change="fetchData"
          class="bg-gray-50 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
        >
          <option value="newest">{{ $t('coursesPage.newest') }}</option>
          <option value="popular">{{ $t('coursesPage.popular') }}</option>
          <option value="rating">{{ $t('coursesPage.rating') }}</option>
          <option value="cheapest">{{ $t('coursesPage.cheapest') }}</option>
        </select>
      </div>

      <!-- Course Grid -->
      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="i in 6" :key="i" class="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
          <div class="aspect-video bg-gray-200"></div>
          <div class="p-4 space-y-3">
            <div class="h-4 bg-gray-200 rounded w-3/4"></div>
            <div class="h-3 bg-gray-200 rounded w-full"></div>
            <div class="h-3 bg-gray-200 rounded w-1/2"></div>
            <div class="flex justify-between"><div class="h-8 bg-gray-200 rounded w-20"></div><div class="h-8 bg-gray-200 rounded w-16"></div></div>
          </div>
        </div>
      </div>

      <div v-else-if="courses.length === 0" class="text-center py-20">
        <svg class="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <h3 class="text-xl font-bold text-gray-400 mb-2">{{ $t('coursesPage.notFound') }}</h3>
        <p class="text-gray-400">{{ $t('coursesPage.notFoundDesc') }}</p>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <CourseCard v-for="course in courses" :key="course.id" :course="course" />
      </div>

      <!-- Pagination -->
      <div v-if="pagination.totalPages > 1" class="flex justify-center mt-14 gap-3">
        <button
          v-for="p in pagination.totalPages"
          :key="p"
          @click="goToPage(p)"
          :class="[
            'w-10 h-10 rounded-xl text-sm font-medium transition-colors',
            p === pagination.page
              ? 'bg-primary text-white'
              : 'bg-white text-gray-600 hover:bg-gray-100 border'
          ]"
        >
          {{ toPersian(p) }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useApi } from '../composables/useApi';
import CourseCard from '../components/CourseCard.vue';

const route = useRoute();
const router = useRouter();
const { locale } = useI18n();
const { fetchCourses, fetchCategories, loading } = useApi();

const courses = ref([]);
const categories = ref([]);
const searchQuery = ref('');
const selectedCategory = ref('all');
const selectedSort = ref('newest');
let searchTimeout = null;

const pagination = reactive({
  total: 0,
  page: 1,
  totalPages: 1,
});

function toPersian(n) {
  return new Intl.NumberFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US').format(n);
}

function debouncedSearch() {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    pagination.page = 1;
    fetchData();
  }, 400);
}

async function fetchData() {
  const params = {
    page: pagination.page,
    limit: 9,
    category: selectedCategory.value,
    sort: selectedSort.value,
  };
  if (searchQuery.value.trim()) {
    params.search = searchQuery.value.trim();
  }
  const result = await fetchCourses(params);
  if (result) {
    courses.value = result.courses;
    Object.assign(pagination, result.pagination);
  }
}

function goToPage(p) {
  pagination.page = p;
  fetchData();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

watch(() => route.query.category, (val) => {
  if (val) {
    selectedCategory.value = val;
    fetchData();
  }
});

onMounted(async () => {
  categories.value = await fetchCategories();
  if (route.query.category) {
    selectedCategory.value = route.query.category;
  }
  fetchData();
});
</script>
<template>
  <div v-if="course" class="min-h-screen">
    <!-- Hero Banner -->
    <div class="relative">
      <div class="w-full" style="aspect-ratio:21/9;min-height:200px;">
        <img :src="course.image" :alt="course.title" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      </div>
      <div class="absolute bottom-0 inset-x-0">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div class="flex flex-wrap gap-2 mb-3">
            <span class="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full">{{ course.level }}</span>
            <span v-if="course.isNew" class="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">{{ $t('courseCard.new') }}</span>
          </div>
          <h1 class="text-2xl md:text-4xl font-bold text-white mb-3 leading-tight max-w-3xl">
            {{ course.title }}
          </h1>
          <div class="flex flex-wrap items-center gap-4 text-white/80 text-sm">
            <div class="flex items-center gap-2">
              <img :src="course.instructorAvatar" :alt="course.instructor" class="w-8 h-8 rounded-full" />
              <span>{{ course.instructor }}</span>
            </div>
            <div class="flex items-center gap-1">
              <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <span class="text-white font-medium">{{ course.rating }}</span>
              <span>({{ formatNum(course.reviews) }} {{ $t('courseDetail.reviews') }})</span>
            </div>
            <span>{{ formatNum(course.students) }} {{ $t('courseCard.students') }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid lg:grid-cols-3 gap-10">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-10">
          <!-- Description -->
          <div class="bg-white rounded-2xl shadow-sm p-8">
            <h2 class="text-xl font-bold text-gray-900 mb-5">{{ $t('courseDetail.about') }}</h2>
            <p class="text-gray-600 leading-10">{{ course.description }}</p>
          </div>

          <!-- What you learn -->
          <div class="bg-white rounded-2xl shadow-sm p-8">
            <h2 class="text-xl font-bold text-gray-900 mb-6">{{ $t('courseDetail.whatYouLearn') }}</h2>
            <div class="grid sm:grid-cols-2 gap-5">
              <div v-for="tag in course.tags" :key="tag" class="flex items-center gap-2 text-gray-700">
                <svg class="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span>{{ tag }}</span>
              </div>
              <div class="flex items-center gap-2 text-gray-700">
                <svg class="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span>{{ $t('courseDetail.project') }}</span>
              </div>
              <div class="flex items-center gap-2 text-gray-700">
                <svg class="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span>{{ $t('courseDetail.certificate') }}</span>
              </div>
              <div class="flex items-center gap-2 text-gray-700">
                <svg class="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span>{{ $t('courseDetail.support247') }}</span>
              </div>
            </div>
          </div>

          <!-- Chapters -->
          <div class="bg-white rounded-2xl shadow-sm p-8">
            <h2 class="text-xl font-bold text-gray-900 mb-8">{{ $t('courseDetail.syllabus') }}</h2>
            <div class="space-y-4">
              <div
                v-for="(chapter, idx) in course.chapters"
                :key="idx"
                @click="toggleChapter(idx)"
                class="border border-gray-100 rounded-xl overflow-hidden"
              >
                <div class="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50 transition-colors">
                  <div class="flex items-center gap-4">
                    <span class="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">{{ toPersian(idx + 1) }}</span>
                    <span class="font-medium text-gray-800">{{ chapter.title }}</span>
                  </div>
                  <div class="flex items-center gap-4 text-sm text-gray-500">
                    <span>{{ toPersian(chapter.lessons) }} {{ $t('courseCard.lessons') }}</span>
                    <svg
                      :class="['w-5 h-5 text-gray-400 transition-transform', openChapter === idx ? 'rotate-180' : '']"
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    ><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                  </div>
                </div>
                <div v-if="openChapter === idx" class="px-5 pb-5 border-t border-gray-100">
                  <div class="pt-4 space-y-3">
                    <div v-for="l in chapter.lessons" :key="l" class="flex items-center gap-3 text-sm text-gray-600 py-2">
                      <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      <span>{{ chapter.title }} - {{ $t('courseDetail.lesson') }} {{ toPersian(l) }}</span>
                      <span class="ms-auto text-xs text-gray-400">15:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Price Card -->
          <div class="bg-white rounded-2xl shadow-sm p-8 sticky top-24">
            <div class="mb-8">
              <div class="flex items-center gap-3 mb-3">
                <span v-if="course.discountPrice < course.price" class="text-lg text-gray-400 line-through">
                  {{ formatPrice(course.price) }}
                </span>
                <span class="text-3xl font-bold text-primary">{{ formatPrice(course.discountPrice) }}</span>
              </div>
              <span class="text-sm text-gray-500">{{ $t('courseCard.toman') }}</span>
              <div v-if="course.discountPrice < course.price" class="mt-2 bg-red-50 text-red-600 text-sm font-medium px-3 py-1 rounded-lg inline-block">
                {{ discountPercent }}% {{ $t('courseCard.discount') }}
              </div>
            </div>

            <button class="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition-colors mb-3">
              {{ $t('courseDetail.enroll') }}
            </button>
            <button class="w-full border-2 border-gray-200 hover:border-primary text-gray-700 hover:text-primary font-medium py-3 rounded-xl transition-colors">
              {{ $t('courseDetail.addCart') }}
            </button>

            <div class="mt-8 space-y-5 text-sm">
              <div class="flex items-center justify-between text-gray-600">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  {{ $t('courseDetail.duration') }}
                </span>
                <span class="font-medium">{{ course.duration }}</span>
              </div>
              <div class="flex items-center justify-between text-gray-600">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                  {{ $t('courseDetail.lessonCount') }}
                </span>
                <span class="font-medium">{{ toPersian(course.lessons) }} {{ $t('courseCard.lessons') }}</span>
              </div>
              <div class="flex items-center justify-between text-gray-600">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                  {{ $t('courseDetail.studentCount') }}
                </span>
                <span class="font-medium">{{ formatNum(course.students) }}</span>
              </div>
              <div class="flex items-center justify-between text-gray-600">
                <span class="flex items-center gap-2">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                  {{ $t('courseDetail.level') }}
                </span>
                <span class="font-medium">{{ course.level }}</span>
              </div>
            </div>
          </div>

          <!-- Related Courses -->
          <div v-if="related.length > 0" class="bg-white rounded-2xl shadow-sm p-8">
            <h3 class="font-bold text-gray-900 mb-6">{{ $t('courseDetail.related') }}</h3>
            <div class="space-y-5">
              <router-link v-for="rc in related" :key="rc.id" :to="`/courses/${rc.slug}`" class="flex gap-3 group">
                <img :src="rc.image" :alt="rc.title" class="w-20 h-14 rounded-lg object-cover flex-shrink-0" />
                <div class="min-w-0">
                  <h4 class="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-primary transition-colors">{{ rc.title }}</h4>
                  <p class="text-xs text-primary font-bold mt-1">{{ formatPrice(rc.discountPrice) }} {{ $t('courseCard.toman') }}</p>
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Loading -->
  <div v-else class="min-h-screen flex items-center justify-center">
    <div class="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useApi } from '../composables/useApi';

const route = useRoute();
const { locale } = useI18n();
const { fetchCourse, fetchRelated } = useApi();

const course = ref(null);
const related = ref([]);
const openChapter = ref(null);

const discountPercent = computed(() => {
  if (!course.value) return 0;
  return Math.round(((course.value.price - course.value.discountPrice) / course.value.price) * 100);
});

function toPersian(n) {
  return new Intl.NumberFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US').format(n);
}

function formatPrice(price) {
  return new Intl.NumberFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US').format(price);
}

function formatNum(num) {
  return new Intl.NumberFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US').format(num);
}

function toggleChapter(idx) {
  openChapter.value = openChapter.value === idx ? null : idx;
}

async function loadCourse(slug) {
  course.value = await fetchCourse(slug);
  related.value = await fetchRelated(slug);
}

onMounted(() => loadCourse(route.params.slug));
watch(() => route.params.slug, (slug) => {
  if (slug) loadCourse(slug);
});
</script>
<template>
  <router-link :to="`/courses/${course.slug}`" class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
    <!-- Image -->
    <div class="relative overflow-hidden aspect-video">
      <img :src="course.image" :alt="course.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      <!-- Badges -->
      <div class="absolute top-3 start-3 flex gap-2">
        <span v-if="course.isNew" class="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full">{{ $t('courseCard.new') }}</span>
        <span v-if="course.discountPrice < course.price" class="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          {{ discountPercent }}{{ $t('courseCard.discount') }}
        </span>
      </div>
      <!-- Duration -->
      <div class="absolute bottom-3 end-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        {{ course.duration }}
      </div>
    </div>

    <!-- Content -->
    <div class="p-6 flex-1 flex flex-col gap-4">
      <h3 class="font-bold text-gray-900 group-hover:text-primary transition-colors leading-8 overflow-hidden" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;">
        {{ course.title }}
      </h3>
      <p class="text-sm text-gray-500 flex-1 overflow-hidden" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;">
        {{ course.shortDescription }}
      </p>

      <!-- Instructor -->
      <div class="flex items-center gap-2">
        <img :src="course.instructorAvatar" :alt="course.instructor" class="w-7 h-7 rounded-full object-cover" />
        <span class="text-sm text-gray-600">{{ course.instructor }}</span>
      </div>

      <!-- Meta -->
      <div class="flex items-center justify-between text-xs text-gray-500">
        <div class="flex items-center gap-1">
          <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <span class="font-medium text-gray-700">{{ course.rating }}</span>
          <span>({{ formatNumber(course.reviews) }})</span>
        </div>
        <div class="flex items-center gap-1">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          {{ formatNumber(course.students) }} {{ $t('courseCard.students') }}
        </div>
      </div>

      <!-- Price -->
      <div class="flex items-center justify-between pt-4 border-t border-gray-100">
        <div class="flex items-center gap-2">
          <span v-if="course.discountPrice < course.price" class="text-sm text-gray-400 line-through">
            {{ formatPrice(course.price) }}
          </span>
          <span class="text-lg font-bold text-primary">
            {{ formatPrice(course.discountPrice) }}
          </span>
          <span class="text-xs text-gray-500">{{ $t('courseCard.toman') }}</span>
        </div>
        <div class="flex items-center gap-1 text-xs text-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
          {{ formatNumber(totalLessons) }} {{ $t('courseCard.lessons') }}
        </div>
      </div>
    </div>
  </router-link>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { locale } = useI18n();
const props = defineProps({
  course: { type: Object, required: true },
});

const discountPercent = computed(() => {
  if (!props.course || !props.course.price) return 0;
  return Math.round(
    ((props.course.price - props.course.discountPrice) / props.course.price) * 100
  );
});

const totalLessons = computed(() => {
  if (!props.course || !props.course.chapters) return props.course.lessons || 0;
  return props.course.chapters.reduce((sum, ch) => sum + ch.lessons, 0);
});

function formatPrice(price) {
  return new Intl.NumberFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US').format(price);
}

function formatNumber(num) {
  return new Intl.NumberFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US').format(num);
}
</script>
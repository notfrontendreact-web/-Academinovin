<template>
  <section id="categories" class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-14">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 mb-5">{{ $t('categories.title') }}</h2>
        <p class="text-gray-500 text-lg max-w-xl mx-auto">{{ $t('categories.subtitle') }}</p>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        <router-link
          v-for="cat in categories"
          :key="cat.id"
          :to="`/courses?category=${cat.id}`"
          class="group bg-white hover:bg-primary rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-transparent"
        >
          <div class="text-5xl mb-5">{{ cat.icon }}</div>
          <h3 class="font-bold text-gray-900 group-hover:text-white transition-colors mb-2">{{ cat.name }}</h3>
          <p class="text-sm text-gray-500 group-hover:text-white/80 transition-colors">{{ cat.courseCount }} {{ $t('categories.courses') }}</p>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useApi } from '../composables/useApi';

const { fetchCategories } = useApi();
const categories = ref([]);

onMounted(async () => {
  categories.value = await fetchCategories();
});
</script>
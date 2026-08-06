import { ref } from 'vue';
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// Helper to get current locale
function getLang() {
  if (typeof localStorage !== 'undefined') {
    return localStorage.getItem('lang') || 'fa';
  }
  return 'fa';
}

export function useApi() {
  const loading = ref(false);
  const error = ref(null);

  async function fetchCourses(params = {}) {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.get('/courses', { params: { ...params, lang: getLang() } });
      return response.data.data;
    } catch (err) {
      error.value = err.message;
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function fetchFeatured() {
    loading.value = true;
    try {
      const res = await api.get('/courses/featured', { params: { lang: getLang() } });
      return res.data.data;
    } catch {
      return [];
    } finally {
      loading.value = false;
    }
  }

  async function fetchNewest() {
    try {
      const res = await api.get('/courses/newest', { params: { lang: getLang() } });
      return res.data.data;
    } catch {
      return [];
    }
  }

  async function fetchPopular() {
    try {
      const res = await api.get('/courses/popular', { params: { lang: getLang() } });
      return res.data.data;
    } catch {
      return [];
    }
  }

  async function fetchCourse(slug) {
    loading.value = true;
    try {
      const res = await api.get(`/courses/${slug}`, { params: { lang: getLang() } });
      return res.data.data;
    } catch {
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function fetchRelated(slug) {
    try {
      const res = await api.get(`/courses/${slug}/related`, { params: { lang: getLang() } });
      return res.data.data;
    } catch {
      return [];
    }
  }

  async function fetchCategories() {
    try {
      const res = await api.get('/categories', { params: { lang: getLang() } });
      return res.data.data;
    } catch {
      return [];
    }
  }

  async function fetchStats() {
    try {
      const res = await api.get('/stats');
      return res.data.data;
    } catch {
      return { totalStudents: 0, totalCourses: 0, totalInstructors: 0, totalHours: 0 };
    }
  }

  return {
    loading,
    error,
    fetchCourses,
    fetchFeatured,
    fetchNewest,
    fetchPopular,
    fetchCourse,
    fetchRelated,
    fetchCategories,
    fetchStats,
  };
}

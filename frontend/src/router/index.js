import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Courses from '../views/Courses.vue';
import CourseDetail from '../views/CourseDetail.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/courses', name: 'Courses', component: Courses },
  { path: '/courses/:slug', name: 'CourseDetail', component: CourseDetail },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;

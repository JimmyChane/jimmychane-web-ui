import { createRouter, createWebHistory } from 'vue-router';

import { FAVOURITE_ROUTE, FURSONA_ROUTE, HOME_ROUTE, PROJECT_ROUTE, VALENTINE_ROUTE } from '@/stores/navigation.store';

const routes = [HOME_ROUTE, FURSONA_ROUTE, PROJECT_ROUTE, FAVOURITE_ROUTE, VALENTINE_ROUTE].map((route) => {
  return { name: route.id, path: route.path, component: route.page };
});

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...routes, { path: '/:pathMatch(.*)*', redirect: { name: HOME_ROUTE.id } }],
});

export default router;

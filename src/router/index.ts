import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/Home.vue'
import StampView from '@/StampView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Home,
    },
    {
      path: '/stamp/:uid',
      component: StampView,
    },
  ],
})

export default router

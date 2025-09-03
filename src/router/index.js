import { createRouter, createWebHistory } from 'vue-router'
import Hello from "@/views/Hello/index.vue"
import Detail from "@/views/Detail/index.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Hello,
    },
    {
      path: "/detail",
      component: Detail,
    }
  ],
})

export default router

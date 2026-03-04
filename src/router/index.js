import Dashboard from '@/views/Dashboard.vue'
import Home from '@/views/Home.vue'
import Process from '@/views/Process.vue'
import RegisterWaste from '@/views/RegisterWaste.vue'
import Report from '@/views/Report.vue'
import Login from '@/views/Login.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '@/firebase'
import { onAuthStateChanged } from 'firebase/auth'

const getCurrentUser = () => {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(
      auth,
      user => {
        unsubscribe()
        resolve(user)
      },
      reject
    )
  })
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/login', component: Login },
    { path: '/process', component: Process },

    {
      path: '/dashboard',
      component: Dashboard,
      meta: { requiresAuth: true }
    },
    {
      path: '/register-waste',
      component: RegisterWaste,
      meta: { requiresAuth: true }
    },
    {
      path: '/report',
      component: Report,
      meta: { requiresAuth: true }
    }
  ],
})

router.beforeEach(async (to, from, next) => {
  if (to.meta.requiresAuth) {
    const user = await getCurrentUser()
    if (!user) {
      next('/login')
      return
    }
  }
  next()
})

export default router

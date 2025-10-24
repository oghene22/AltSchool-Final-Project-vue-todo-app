import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '../supabase'
import HomeView from '../views/HomeView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import AuthView from '../views/AuthView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/auth',
      name: 'auth',
      component: AuthView
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView
    }
  ]
})

// --- 2. ADD THIS NAVIGATION GUARD ---
router.beforeEach(async (to, from, next) => {
  // Get the current user session
  const { data } = await supabase.auth.getSession()
  const user = data.session?.user

  // If user is not logged in and is trying to go anywhere BUT the auth page
  if (!user && to.path !== '/auth') {
    // Redirect them to the auth page
    next('/auth')
  }
  // If user IS logged in and is trying to go to the auth page
  else if (user && to.path === '/auth') {
    // Redirect them to the home page
    next('/')
  }
  // Otherwise, let them go where they wanna go
  else {
    next()
  }
})
export default router

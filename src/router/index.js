import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import AddWorkout from '../pages/AddWorkout.vue'
import EditWorkout from '../pages/EditWorkout.vue'


const routes = [
  { path: '/', name: 'Home', component: Home, meta: { requiresAuth: true } },
  { path: '/addWorkout', name: 'AddWorkout', component: AddWorkout, meta: { requiresAuth: true } },
  { path: '/editWorkout/:id', name: 'EditWorkout', component: EditWorkout, meta: { requiresAuth: true } },
  { path: '/login', name: 'Login', component: Login }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})


export default router

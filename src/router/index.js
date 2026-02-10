import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Dashboard from '../views/Dashboard.vue'
import Estatisticas from '../views/Estatisticas.vue'
import Dicas from '../views/Dicas.vue'
import Sobre from '../views/Sobre.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/dashboard', component: Dashboard },
  { path: '/estatisticas', component: Estatisticas },
  { path: '/dicas', component: Dicas },
  { path: '/sobre', component: Sobre }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
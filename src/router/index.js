import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Dashboard from '../views/Dashboard.vue'
import Estatisticas from '../views/Estatisticas.vue'
import Dicas from '../views/Dicas.vue'
import Sobre from '../views/Sobre.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/estatisticas', name: 'Estatisticas', component: Estatisticas },
  { path: '/dicas', name: 'Dicas', component: Dicas },
  { path: '/sobre', name: 'Sobre', component: Sobre }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
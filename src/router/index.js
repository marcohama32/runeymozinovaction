import { createRouter, createWebHistory } from 'vue-router'

import DashboardView from '../views/DashboardView.vue'
import ModuleLoginView from '../views/ModuleLoginView.vue'
import { useSessionStore } from '../stores/sessionStore'
import EduHomeView from '../views/edu/EduHomeView.vue'
import EduLibraryView from '../views/edu/EduLibraryView.vue'
import EduExercisesView from '../views/edu/EduExercisesView.vue'
import BusinessDashboardView from '../views/business/BusinessDashboardView.vue'
import BusinessSalesView from '../views/business/BusinessSalesView.vue'
import BusinessStockView from '../views/business/BusinessStockView.vue'
import BusinessContactsDebtView from '../views/business/BusinessContactsDebtView.vue'
import BusinessTeamReportsView from '../views/business/BusinessTeamReportsView.vue'

const routes = [
  { path: '/', name: 'landing', component: DashboardView, meta: { title: 'MozInovação', public: true } },
  { path: '/login/:module(edu|business)', name: 'module-login', component: ModuleLoginView, meta: { title: 'Entrar', public: true } },
  // MozEdu
  { path: '/edu', name: 'edu-home', component: EduHomeView, meta: { title: 'MozEdu — Professor IA & Conteúdos' } },
  { path: '/edu/biblioteca', name: 'edu-library', component: EduLibraryView, meta: { title: 'MozEdu — Bibliotecas' } },
  { path: '/edu/exercicios', name: 'edu-exercises', component: EduExercisesView, meta: { title: 'MozEdu — Exercícios & Testes' } },
  // MozBusiness
  { path: '/business', name: 'biz-dashboard', component: BusinessDashboardView, meta: { title: 'MozBusiness — Painel & IA' } },
  { path: '/business/vendas', name: 'biz-sales', component: BusinessSalesView, meta: { title: 'MozBusiness — Vendas & Despesas' } },
  { path: '/business/stock', name: 'biz-stock', component: BusinessStockView, meta: { title: 'MozBusiness — Stock Realtime' } },
  { path: '/business/contactos', name: 'biz-contacts', component: BusinessContactsDebtView, meta: { title: 'MozBusiness — Clientes, Fornecedores & Dívidas' } },
  { path: '/business/equipa', name: 'biz-team', component: BusinessTeamReportsView, meta: { title: 'MozBusiness — Funcionários & Relatórios' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.public) return true
  const module = to.path.startsWith('/edu') ? 'edu' : to.path.startsWith('/business') ? 'business' : null
  if (module && !useSessionStore().isSignedIn(module)) {
    return { name: 'module-login', params: { module }, query: { redirect: to.fullPath } }
  }
  return true
})

export default router

<template>
  <RouterView v-if="route.meta.public" />
  <div v-else class="app-shell min-h-screen flex text-slate-900">
    <!-- Mobile Sidebar Overlay -->
    <div
      v-if="mobileMenuOpen"
      @click="mobileMenuOpen = false"
      class="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
    ></div>

    <!-- Sidebar -->
    <aside
      :class="[
        'app-sidebar fixed lg:sticky lg:top-0 lg:h-screen inset-y-0 left-0 z-50 w-68 bg-slate-900 text-slate-100 flex flex-col transition-transform duration-200 ease-in-out',
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <!-- Brand -->
      <div class="h-16 flex items-center justify-between px-5 border-b border-slate-800">
        <RouterLink :to="moduleHome" class="flex items-center gap-2.5" @click="mobileMenuOpen = false">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center font-extrabold text-white shadow-lg shadow-emerald-900/40">
            M
          </div>
          <div>
            <div class="font-bold text-base tracking-tight leading-none text-white">{{ isEdu ? 'MozEdu' : 'MozBusiness' }}</div>
            <div class="text-[11px] text-emerald-400 font-medium mt-0.5">by MozInovação</div>
          </div>
        </RouterLink>
        <button @click="mobileMenuOpen = false" class="lg:hidden text-slate-400 hover:text-white">
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div>
          <RouterLink
            :to="moduleHome"
            @click="mobileMenuOpen = false"
            class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
            :class="route.path === moduleHome ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-300 hover:bg-slate-800 hover:text-white'"
          >
            <LayoutDashboard class="w-4 h-4" />
            <span>{{ isEdu ? 'Início MozEdu' : 'Painel MozBusiness' }}</span>
          </RouterLink>
        </div>

        <!-- MozEdu Section -->
        <div v-if="isEdu">
          <div class="px-3 mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
            <GraduationCap class="w-3.5 h-3.5" />
            <span>MozEdu</span>
          </div>
          <div class="space-y-1">
            <RouterLink
              v-for="item in eduLinks"
              :key="item.to"
              :to="item.to"
              @click="mobileMenuOpen = false"
              class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
              :class="route.path === item.to ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-300 hover:bg-slate-800 hover:text-white'"
            >
              <component :is="item.icon" class="w-4 h-4 shrink-0" />
              <span>{{ item.label }}</span>
            </RouterLink>
          </div>
        </div>

        <!-- MozBusiness Section -->
        <div v-else>
          <div class="px-3 mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-amber-400">
            <span class="flex items-center gap-2">
              <Briefcase class="w-3.5 h-3.5" />
              <span>MozBusiness</span>
            </span>
            <span
              v-if="bizStore.lowStockProducts.length > 0"
              class="px-1.5 py-0.5 text-[10px] rounded-full bg-rose-500 text-white font-bold"
              title="Produtos a terminar"
            >
              {{ bizStore.lowStockProducts.length }}
            </span>
          </div>
          <div class="space-y-1">
            <RouterLink
              v-for="item in bizLinks"
              :key="item.to"
              :to="item.to"
              @click="mobileMenuOpen = false"
              class="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
              :class="route.path === item.to ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm' : 'text-slate-300 hover:bg-slate-800 hover:text-white'"
            >
              <span class="flex items-center gap-3">
                <component :is="item.icon" class="w-4 h-4 shrink-0" />
                <span>{{ item.label }}</span>
              </span>
              <span
                v-if="item.badge && bizStore.lowStockProducts.length > 0"
                class="px-1.5 py-0.5 text-[10px] rounded-full bg-rose-500 text-white font-bold"
              >
                {{ bizStore.lowStockProducts.length }}
              </span>
            </RouterLink>
          </div>
        </div>
      </nav>

      <!-- Footer -->
      <div class="p-4 border-t border-slate-800 text-xs text-slate-400">
        <div class="mb-3 truncate text-slate-300" :title="currentEmail">{{ currentEmail }}</div>
        <button @click="logout" class="w-full flex items-center gap-2 px-3 py-2.5 mb-3 rounded-xl text-slate-200 hover:bg-slate-800 transition-colors"><LogOut class="w-4 h-4" /> Terminar sessão</button>
        <RouterLink to="/" class="block px-3 mb-3 hover:text-white">← Escolher outro módulo</RouterLink>
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Maputo, Moçambique • MZN</span>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Top Bar -->
      <header class="app-header h-16 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30 gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <button
            @click="mobileMenuOpen = true"
            class="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <Menu class="w-5 h-5" />
          </button>
          <h1 class="text-base sm:text-lg font-bold text-slate-800 truncate">
            {{ route.meta.title || 'MozInovação' }}
          </h1>
        </div>

        <div class="flex items-center gap-3">
          <div class="relative hidden md:block">
            <Search class="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input v-model="search" @keydown.enter="openFirstResult" @keydown.esc="search = ''" type="search" placeholder="Pesquisar páginas..." aria-label="Pesquisar páginas" class="w-56 lg:w-64 pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500" />
            <div v-if="search.trim()" class="absolute top-full mt-2 right-0 w-72 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50">
              <RouterLink v-for="item in searchResults" :key="item.to" :to="item.to" @click="search = ''" class="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">{{ item.label }}</RouterLink>
              <p v-if="!searchResults.length" class="p-3 text-sm text-slate-500">Nenhuma página encontrada.</p>
            </div>
          </div>
          <!-- Language Selector for MozEdu -->
          <div v-if="isEdu" class="hidden sm:flex items-center gap-1.5 bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200">
            <Languages class="w-4 h-4 text-emerald-600" />
            <select
              v-model="eduStore.selectedLanguage"
              class="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
              title="Idioma das explicações MozEdu"
            >
              <option v-for="lang in eduStore.languages" :key="lang.code" :value="lang.code">
                {{ lang.name }}
              </option>
            </select>
          </div>

          <!-- Low stock alert pill -->
          <RouterLink
            v-if="!isEdu && bizStore.lowStockProducts.length > 0"
            to="/business/stock"
            class="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold hover:bg-rose-100 transition-colors"
          >
            <AlertTriangle class="w-3.5 h-3.5" />
            <span class="hidden sm:inline">{{ bizStore.lowStockProducts.length }} produtos a terminar</span>
            <span class="sm:hidden">{{ bizStore.lowStockProducts.length }}</span>
          </RouterLink>
        </div>
      </header>

      <!-- Page View -->
      <main class="app-main flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'
import { useEduStore } from './stores/eduStore'
import { useBusinessStore } from './stores/businessStore'
import { useSessionStore } from './stores/sessionStore'
import {
  LayoutDashboard,
  GraduationCap,
  Bot,
  BookOpen,
  ClipboardCheck,
  Briefcase,
  TrendingUp,
  ShoppingCart,
  Package,
  Users,
  FileBarChart2,
  Menu,
  X,
  Languages,
  AlertTriangle,
  Search,
  LogOut,
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const eduStore = useEduStore()
const bizStore = useBusinessStore()
const session = useSessionStore()
const mobileMenuOpen = ref(false)
const isEdu = computed(() => route.path.startsWith('/edu'))
const moduleHome = computed(() => isEdu.value ? '/edu' : '/business')
const currentEmail = computed(() => session.sessions[isEdu.value ? 'edu' : 'business']?.email || '')
function logout() {
  const module = isEdu.value ? 'edu' : 'business'
  session.signOut(module)
  mobileMenuOpen.value = false
  router.replace(`/login/${module}`)
}

const eduLinks = [
  { to: '/edu', label: 'Professor IA & Conteúdos', icon: Bot },
  { to: '/edu/biblioteca', label: 'Bibliotecas & História MZ', icon: BookOpen },
  { to: '/edu/exercicios', label: 'Exercícios & Testes', icon: ClipboardCheck },
]

const bizLinks = [
  { to: '/business', label: 'Lucros & Previsão IA', icon: TrendingUp },
  { to: '/business/vendas', label: 'Vendas & Despesas', icon: ShoppingCart },
  { to: '/business/stock', label: 'Stock Realtime', icon: Package, badge: true },
  { to: '/business/contactos', label: 'Clientes & Dívidas', icon: Users },
  { to: '/business/equipa', label: 'Equipa & Relatórios', icon: FileBarChart2 },
]
const search = ref('')
const searchResults = computed(() => (isEdu.value ? eduLinks : bizLinks).filter(item => item.label.toLocaleLowerCase('pt').includes(search.value.trim().toLocaleLowerCase('pt'))))
function openFirstResult() {
  if (searchResults.value.length) router.push(searchResults.value[0].to)
  search.value = ''
}
</script>

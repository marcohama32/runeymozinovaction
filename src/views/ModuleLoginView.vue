<template>
  <div class="login-page min-h-screen" :class="isEdu ? 'login-edu' : 'login-business'">
    <div class="login-story">
      <RouterLink to="/" class="login-back"><ArrowLeft :size="17" /> Voltar aos módulos</RouterLink>
      <div class="login-story-content"><div class="login-story-icon"><component :is="isEdu ? GraduationCap : Briefcase" :size="30" /></div><span class="login-kicker">{{ isEdu ? 'APRENDER COM CONFIANÇA' : 'GERIR COM CLAREZA' }}</span><h1>{{ isEdu ? 'O teu espaço para aprender.' : 'O teu negócio, num só lugar.' }}</h1><p>{{ isEdu ? 'Continua as tuas aulas, explora conteúdos e acompanha o teu progresso.' : 'Acompanha vendas, stock, clientes e resultados no teu painel dedicado.' }}</p></div>
      <span class="login-story-footer">MozInovação · {{ moduleName }}</span>
    </div>
    <main class="login-form-side"><div class="login-form-wrap"><span class="login-mobile-brand">MozInovação</span><div class="login-form-heading"><span>ACESSO AO MÓDULO</span><h2>Entrar no {{ moduleName }}</h2><p>Preenche os dados para continuar.</p></div>
      <form @submit.prevent="submit" class="login-form"><label for="email">Email</label><input id="email" v-model.trim="email" type="email" autocomplete="email" placeholder="nome@exemplo.com" required /><label for="password">Palavra-passe</label><div class="password-field"><input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" placeholder="A tua palavra-passe" required minlength="4" /><button type="button" @click="showPassword = !showPassword" :aria-label="showPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'"><EyeOff v-if="showPassword" :size="18" /><Eye v-else :size="18" /></button></div><button class="login-submit" type="submit">Entrar no {{ moduleName }} <ArrowRight :size="18" /></button></form>
      <p class="login-demo-note"><Info :size="17" /> Modo de demonstração: o acesso é local neste navegador. Usa qualquer email e palavra-passe com pelo menos 4 caracteres. Não uses uma palavra-passe real.</p>
      <RouterLink to="/" class="login-switch">Escolher outro módulo <ArrowRight :size="15" /></RouterLink>
    </div></main>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useSessionStore } from '../stores/sessionStore'
import { ArrowLeft, ArrowRight, GraduationCap, Briefcase, Eye, EyeOff, Info } from 'lucide-vue-next'
const route = useRoute()
const router = useRouter()
const session = useSessionStore()
const isEdu = computed(() => route.params.module === 'edu')
const moduleName = computed(() => isEdu.value ? 'MozEdu' : 'MozBusiness')
const email = ref('')
const password = ref('')
const showPassword = ref(false)
function submit() {
  const module = route.params.module
  if (!session.signIn(module, email.value)) return
  password.value = ''
  const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith(`/${module}`) ? route.query.redirect : `/${module}`
  router.replace(redirect)
}
</script>

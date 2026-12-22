<template>
  <div class="landing-page min-h-screen">
    <header class="landing-header">
      <RouterLink to="/" class="landing-brand"><span class="brand-mark">M</span><span>MozInovação<small>Aprender. Crescer. Gerir.</small></span></RouterLink>
      <nav class="flex items-center gap-3"><a href="#modulos" class="hidden sm:inline text-sm font-semibold text-slate-600 hover:text-emerald-700">Módulos</a><a href="#como-funciona" class="hidden md:inline text-sm font-semibold text-slate-600 hover:text-emerald-700">Como funciona</a><a href="#perguntas" class="hidden md:inline text-sm font-semibold text-slate-600 hover:text-emerald-700">Perguntas</a><a href="#modulos" class="landing-header-action">Começar <ArrowUpRight :size="16" /></a></nav>
    </header>
    <main>
      <section class="landing-hero">
        <div class="landing-hero-content">
          <span class="landing-eyebrow"><Sparkles :size="15" /> A plataforma para o teu próximo passo</span>
          <h1>Conhecimento e gestão para <em>ir mais longe.</em></h1>
          <p>Escolhe o espaço certo para o teu objetivo. Aprende com o MozEdu ou acompanha o teu negócio com o MozBusiness.</p>
          <a href="#modulos" class="landing-primary">Explorar módulos <ArrowDown :size="17" /></a>
        </div>
        <div class="landing-visual" aria-hidden="true"><div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div><span class="visual-core">M</span><div class="visual-chip chip-edu"><GraduationCap :size="21" /> MozEdu</div><div class="visual-chip chip-business"><Briefcase :size="21" /> MozBusiness</div></div>
      </section>

      <section id="modulos" class="landing-modules">
        <div class="landing-section-heading"><span>DOIS CAMINHOS, UMA PLATAFORMA</span><h2>Por onde queres começar?</h2><p>Seleciona um módulo para aceder ao seu espaço dedicado.</p></div>
        <div class="module-grid">
          <RouterLink to="/login/edu" class="module-card edu-card"><div class="module-icon"><GraduationCap :size="28" /></div><span class="module-number">01 / APRENDER</span><h3>MozEdu</h3><p>Estuda com apoio do professor virtual, explora a biblioteca e pratica com exercícios e testes.</p><div class="module-features"><span>Professor virtual</span><span>Biblioteca</span><span>Exercícios</span></div><span class="module-cta">Entrar no MozEdu <ArrowUpRight :size="19" /></span></RouterLink>
          <RouterLink to="/login/business" class="module-card business-card"><div class="module-icon"><Briefcase :size="28" /></div><span class="module-number">02 / GERIR</span><h3>MozBusiness</h3><p>Controla vendas, stock, clientes, despesas e equipa com os indicadores essenciais à mão.</p><div class="module-features"><span>Vendas</span><span>Stock</span><span>Relatórios</span></div><span class="module-cta">Entrar no MozBusiness <ArrowUpRight :size="19" /></span></RouterLink>
        </div>
      </section>

      <section class="landing-details" aria-label="O que podes fazer na plataforma">
        <div class="landing-section-heading"><span>FEITO PARA O DIA A DIA</span><h2>Ferramentas que acompanham os teus objetivos</h2><p>Do estudo à gestão comercial, encontra o que precisas no módulo certo.</p></div>
        <div class="detail-grid">
          <article v-for="item in highlights" :key="item.title" class="detail-card"><div class="detail-icon" :class="item.tone"><component :is="item.icon" :size="22" /></div><h3>{{ item.title }}</h3><p>{{ item.description }}</p></article>
        </div>
      </section>

      <section id="como-funciona" class="how-section">
        <div class="landing-section-heading"><span>SIMPLES DE COMEÇAR</span><h2>Como funciona</h2><p>Três passos para chegares ao teu espaço.</p></div>
        <div class="steps-grid"><div v-for="(step, index) in steps" :key="step.title" class="step-card"><span class="step-number">0{{ index + 1 }}</span><h3>{{ step.title }}</h3><p>{{ step.description }}</p></div></div>
      </section>

      <section id="perguntas" class="faq-section">
        <div><div class="landing-section-heading"><span>INFORMAÇÃO ÚTIL</span><h2>Perguntas frequentes</h2><p>O essencial antes de começares.</p></div><div class="faq-note"><Info :size="19" /><span>Esta versão funciona em modo de demonstração. O acesso e os dados inseridos são locais ao navegador.</span></div></div>
        <div class="faq-list"><details v-for="item in faqs" :key="item.question"><summary>{{ item.question }} <Plus :size="18" /></summary><p>{{ item.answer }}</p></details></div>
      </section>

      <section class="landing-final"><div><span>PRONTO PARA COMEÇAR?</span><h2>Escolhe o teu próximo passo.</h2><p>Entra no módulo que melhor responde ao que precisas hoje.</p></div><a href="#modulos" class="landing-primary">Escolher módulo <ArrowUpRight :size="17" /></a></section>
    </main>
    <footer class="landing-footer"><span>© {{ new Date().getFullYear() }} MozInovação · Feito para Moçambique</span><div><a href="#modulos">Módulos</a><a href="#como-funciona">Como funciona</a><a href="#perguntas">Perguntas</a></div></footer>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { ArrowUpRight, ArrowDown, Sparkles, GraduationCap, Briefcase, BookOpen, ClipboardCheck, Languages, Package, ShoppingCart, BarChart3, Info, Plus } from 'lucide-vue-next'

const highlights = [
  { title: 'Aprende de várias formas', description: 'Consulta conteúdos escolares, explora a biblioteca e pratica com exercícios e testes.', icon: BookOpen, tone: 'green' },
  { title: 'Explicações no teu idioma', description: 'Escolhe Português, Xichangana, Emakhuwa ou Cisena nas explicações disponíveis do MozEdu.', icon: Languages, tone: 'green' },
  { title: 'Pratica com orientação', description: 'Revê a resolução passo a passo de exercícios e confere as respostas dos testes.', icon: ClipboardCheck, tone: 'green' },
  { title: 'Regista vendas e despesas', description: 'Acompanha as operações comerciais e consulta os valores registados no MozBusiness.', icon: ShoppingCart, tone: 'amber' },
  { title: 'Controla o stock', description: 'Consulta quantidades, identifica produtos abaixo do mínimo e regista reposições.', icon: Package, tone: 'amber' },
  { title: 'Vê o panorama do negócio', description: 'Consulta indicadores de receita, lucro, dívidas e relatórios da equipa.', icon: BarChart3, tone: 'amber' },
]
const steps = [
  { title: 'Escolhe um módulo', description: 'Seleciona MozEdu para estudar ou MozBusiness para gerir o teu negócio.' },
  { title: 'Entra no teu espaço', description: 'Preenche o acesso de demonstração do módulo escolhido.' },
  { title: 'Usa as ferramentas', description: 'Navega pelas páginas dedicadas e retoma o teu trabalho quando precisares.' },
]
const faqs = [
  { question: 'Preciso de criar uma conta?', answer: 'Nesta demonstração, não. Podes entrar com qualquer email e uma palavra-passe de demonstração com pelo menos quatro caracteres. Não uses uma palavra-passe real.' },
  { question: 'Os dois módulos têm as mesmas ferramentas?', answer: 'Não. O MozEdu reúne conteúdos, biblioteca, exercícios e professor virtual. O MozBusiness reúne vendas, despesas, stock, contactos, dívidas e relatórios.' },
  { question: 'Os meus dados ficam guardados?', answer: 'Os dados comerciais e as preferências de estudo são guardados neste navegador. O acesso ao módulo dura até terminares a sessão ou fechares a sessão do navegador. Não existe sincronização entre dispositivos nesta versão.' },
]
</script>

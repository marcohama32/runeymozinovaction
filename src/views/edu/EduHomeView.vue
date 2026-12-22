<template>
  <div class="space-y-8">
    <!-- Top Grid: Professor de IA + Recomendações -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Professor de IA (2 cols) -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[500px]">
        <div class="p-4 border-b border-slate-200 flex items-center justify-between bg-emerald-50/60 rounded-t-2xl">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Bot class="w-5 h-5" />
            </div>
            <div>
              <h2 class="font-bold text-slate-900">Professor de IA — MozEdu</h2>
              <p class="text-xs text-slate-500">Explicações em Português e Línguas Locais</p>
            </div>
          </div>
          <select
            v-model="eduStore.selectedLanguage"
            class="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option v-for="lang in eduStore.languages" :key="lang.code" :value="lang.code">
              {{ lang.name }}
            </option>
          </select>
        </div>

        <!-- Messages -->
        <div class="flex-1 overflow-y-auto p-4 space-y-4">
          <div
            v-for="msg in eduStore.tutorMessages"
            :key="msg.id"
            :class="['flex flex-col max-w-[85%]', msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start']"
          >
            <div
              :class="[
                'px-4 py-3 rounded-2xl text-sm leading-relaxed',
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white rounded-br-sm'
                  : 'bg-slate-100 text-slate-800 rounded-bl-sm border border-slate-200'
              ]"
            >
              <p>{{ msg.textPt }}</p>
              <div
                v-if="msg.textLocal && eduStore.selectedLanguage !== 'pt'"
                class="mt-2 pt-2 border-t border-slate-200/80 text-xs text-emerald-800 font-medium"
              >
                <span class="uppercase font-bold text-[10px] tracking-wider bg-emerald-100 px-1.5 py-0.5 rounded mr-1">
                  {{ eduStore.languages.find(l => l.code === eduStore.selectedLanguage)?.badge }}
                </span>
                {{ msg.textLocal }}
              </div>
            </div>
            <span class="text-[10px] text-slate-400 mt-1 px-1">{{ msg.time }}</span>
          </div>
        </div>

        <!-- Quick prompts + Input -->
        <div class="p-3 border-t border-slate-200 bg-slate-50 rounded-b-2xl space-y-2">
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="prompt in quickPrompts"
              :key="prompt"
              @click="sendPrompt(prompt)"
              class="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
            >
              {{ prompt }}
            </button>
          </div>
          <form @submit.prevent="handleSend" class="flex gap-2">
            <input
              v-model="questionInput"
              type="text"
              placeholder="Pergunta ao Professor de IA (ex: Explica equações quadráticas...)"
              class="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center gap-1.5 transition-colors"
            >
              <Send class="w-4 h-4" />
              <span class="hidden sm:inline">Enviar</span>
            </button>
          </form>
        </div>
      </div>

      <!-- Recomendação de Conteúdo -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col">
        <div class="flex items-center gap-2.5 mb-4">
          <div class="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Sparkles class="w-5 h-5" />
          </div>
          <div>
            <h3 class="font-bold text-slate-900">Recomendado para Ti</h3>
            <p class="text-xs text-slate-500">IA adaptada ao teu desempenho</p>
          </div>
        </div>

        <div class="space-y-3 flex-1 overflow-y-auto">
          <div
            v-for="rec in eduStore.recommendedContents"
            :key="rec.id"
            class="p-3.5 rounded-xl border border-slate-200 hover:border-emerald-300 bg-slate-50/70 transition-colors"
          >
            <div class="flex items-center justify-between text-[11px] font-bold text-emerald-700 mb-1">
              <span>{{ rec.grade }} • {{ rec.subject }}</span>
              <span>{{ rec.duration }}</span>
            </div>
            <h4 class="font-semibold text-sm text-slate-900">{{ rec.title }}</h4>
            <p class="text-xs text-slate-600 mt-1 line-clamp-2">
              {{ rec.summary[eduStore.selectedLanguage] || rec.summary.pt }}
            </p>
            <div class="mt-2.5 w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div class="bg-emerald-500 h-full rounded-full" :style="{ width: rec.progress + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Conteúdos Organizados por Classe e Disciplina -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 class="text-lg font-bold text-slate-900">Conteúdos Organizados</h3>
          <p class="text-xs text-slate-500">Filtra por classe, disciplina e visualiza explicações em PT ou língua local</p>
        </div>

        <div class="flex flex-wrap gap-2">
          <select
            v-model="eduStore.selectedGrade"
            class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50 text-slate-700"
          >
            <option value="Todas">Todas as Classes</option>
            <option v-for="g in eduStore.grades" :key="g" :value="g">{{ g }}</option>
          </select>

          <select
            v-model="eduStore.selectedSubject"
            class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50 text-slate-700"
          >
            <option v-for="s in eduStore.subjects" :key="s" :value="s">{{ s }}</option>
          </select>
        </div>
      </div>

      <div v-if="eduStore.filteredContents.length === 0" class="text-center py-10 text-slate-400 text-sm">
        Nenhum conteúdo encontrado para esta combinação de classe e disciplina.
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="item in eduStore.filteredContents"
          :key="item.id"
          class="p-4 rounded-xl border border-slate-200 hover:shadow-md transition-shadow bg-white flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                {{ item.subject }}
              </span>
              <span class="text-[11px] font-semibold text-slate-500">{{ item.grade }}</span>
            </div>
            <h4 class="font-bold text-slate-900 text-sm">{{ item.title }}</h4>
            <p class="text-xs text-slate-600 mt-2 leading-relaxed">
              {{ item.summary[eduStore.selectedLanguage] || item.summary.pt }}
            </p>
            <div
              v-if="eduStore.selectedLanguage !== 'pt'"
              class="mt-2 p-2 rounded-lg bg-slate-50 text-[11px] text-slate-500 border border-slate-100"
            >
              <strong>PT:</strong> {{ item.summary.pt }}
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>{{ item.difficulty }} • {{ item.duration }}</span>
            <RouterLink to="/edu/exercicios" class="font-semibold text-emerald-600 hover:underline">
              Praticar →
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useEduStore } from '../../stores/eduStore'
import { Bot, Send, Sparkles } from 'lucide-vue-next'

const eduStore = useEduStore()
const questionInput = ref('')

const quickPrompts = [
  'Explica equações quadráticas',
  'Quem foi Ngungunhane?',
  'Fala sobre Mia Couto',
  '2ª Lei de Newton',
]

function handleSend() {
  if (!questionInput.value.trim()) return
  eduStore.askTutor(questionInput.value)
  questionInput.value = ''
}

function sendPrompt(text) {
  eduStore.askTutor(text)
}
</script>

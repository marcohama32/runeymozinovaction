<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Resolução de Exercícios Passo a Passo -->
    <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
          <ListChecks class="w-5 h-5" />
        </div>
        <div>
          <h2 class="text-lg font-bold text-slate-900">Resolução Passo a Passo</h2>
          <p class="text-xs text-slate-500">Revela cada etapa em Português ou Língua Local</p>
        </div>
      </div>

      <div class="space-y-5">
        <div
          v-for="ex in eduStore.exercises"
          :key="ex.id"
          class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3"
        >
          <div class="flex items-center justify-between text-xs font-bold text-emerald-700">
            <span>{{ ex.subject }} • {{ ex.grade }}</span>
            <span class="text-slate-500">
              {{ revealedSteps[ex.id] || 0 }} / {{ ex.steps.length }} passos
            </span>
          </div>
          <p class="font-bold text-slate-900 text-sm">{{ ex.question }}</p>

          <!-- Steps revealed -->
          <div class="space-y-2">
            <div
              v-for="(step, idx) in ex.steps.slice(0, revealedSteps[ex.id] || 0)"
              :key="idx"
              class="p-3 rounded-xl bg-white border border-emerald-200 text-xs text-slate-800 space-y-1"
            >
              <p class="font-medium">{{ step.pt }}</p>
              <p v-if="eduStore.selectedLanguage !== 'pt'" class="text-emerald-700 font-semibold">
                [{{ eduStore.languages.find(l => l.code === eduStore.selectedLanguage)?.badge }}]
                {{ step[eduStore.selectedLanguage] }}
              </p>
            </div>
          </div>

          <div class="flex gap-2">
            <button
              v-if="(revealedSteps[ex.id] || 0) < ex.steps.length"
              @click="revealNext(ex.id)"
              class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            >
              Mostrar Próximo Passo
            </button>
            <button
              v-if="(revealedSteps[ex.id] || 0) > 0"
              @click="revealedSteps[ex.id] = 0"
              class="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold transition-colors"
            >
              Reiniciar
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Testes com Correcção Automática -->
    <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <ClipboardCheck class="w-5 h-5" />
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900">Teste com Correcção Automática</h2>
            <p class="text-xs text-slate-500">Responde e recebe a nota imediata</p>
          </div>
        </div>

        <div v-if="quizSubmitted" class="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-sm">
          Nota: {{ score }} / {{ eduStore.quizQuestions.length }}
        </div>
      </div>

      <div class="space-y-4">
        <div
          v-for="(q, qIdx) in eduStore.quizQuestions"
          :key="q.id"
          class="p-4 rounded-xl border border-slate-200 space-y-2.5"
        >
          <div class="text-[11px] font-bold text-slate-400 uppercase">{{ q.subject }}</div>
          <p class="font-semibold text-sm text-slate-900">{{ qIdx + 1 }}. {{ q.question }}</p>

          <div class="space-y-1.5">
            <label
              v-for="(opt, oIdx) in q.options"
              :key="oIdx"
              :class="[
                'flex items-center gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors',
                optionClass(q, oIdx)
              ]"
            >
              <input
                type="radio"
                :name="q.id"
                :value="oIdx"
                v-model="userAnswers[q.id]"
                :disabled="quizSubmitted"
                class="accent-emerald-600"
              />
              <span>{{ opt }}</span>
            </label>
          </div>

          <div
            v-if="quizSubmitted"
            class="p-2.5 rounded-lg text-xs"
            :class="userAnswers[q.id] === q.correctIndex ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'"
          >
            <strong>{{ userAnswers[q.id] === q.correctIndex ? 'Correcto!' : 'Incorrecto.' }}</strong>
            {{ q.explanation[eduStore.selectedLanguage] || q.explanation.pt }}
          </div>
        </div>
      </div>

      <div class="flex gap-3">
        <button
          v-if="!quizSubmitted"
          @click="quizSubmitted = true"
          class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
        >
          Submeter e Corrigir Automaticamente
        </button>
        <button
          v-else
          @click="resetQuiz"
          class="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm transition-colors"
        >
          Refazer Teste
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { useEduStore } from '../../stores/eduStore'
import { ListChecks, ClipboardCheck } from 'lucide-vue-next'

const eduStore = useEduStore()

// Step-by-step state
const revealedSteps = reactive({})
function revealNext(exId) {
  revealedSteps[exId] = (revealedSteps[exId] || 0) + 1
}

// Quiz state
const userAnswers = reactive({})
const quizSubmitted = ref(false)

const score = computed(() => {
  return eduStore.quizQuestions.reduce((acc, q) => {
    return acc + (userAnswers[q.id] === q.correctIndex ? 1 : 0)
  }, 0)
})

function optionClass(q, oIdx) {
  if (!quizSubmitted.value) {
    return userAnswers[q.id] === oIdx
      ? 'border-emerald-500 bg-emerald-50/50 font-semibold'
      : 'border-slate-200 hover:bg-slate-50'
  }
  if (oIdx === q.correctIndex) return 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
  if (userAnswers[q.id] === oIdx && oIdx !== q.correctIndex) return 'border-rose-400 bg-rose-50 text-rose-900'
  return 'border-slate-200 opacity-70'
}

function resetQuiz() {
  Object.keys(userAnswers).forEach((k) => delete userAnswers[k])
  quizSubmitted.value = false
}
</script>

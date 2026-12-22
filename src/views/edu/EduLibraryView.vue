<template>
  <div class="space-y-6">
    <!-- Header & Category Tabs -->
    <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold text-slate-900">Bibliotecas MozEdu</h2>
          <p class="text-sm text-slate-500">
            Biblioteca Escolar (MINEDH) e Biblioteca de História e Literatura Moçambicana
          </p>
        </div>
        <div class="relative w-full md:w-72">
          <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Pesquisar livro, autor ou tema..."
            class="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'px-4 py-2 rounded-xl text-xs font-bold transition-colors',
            activeTab === tab.id
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Library Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="book in filteredBooks"
        :key="book.id"
        class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
      >
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span
              class="px-2.5 py-1 rounded-full text-[11px] font-bold"
              :class="categoryBadge(book.category).cls"
            >
              {{ categoryBadge(book.category).label }}
            </span>
            <span class="text-xs font-semibold text-slate-400">{{ book.year }}</span>
          </div>

          <h3 class="font-bold text-slate-900 text-base leading-snug">{{ book.title }}</h3>
          <p class="text-xs font-semibold text-emerald-700 mt-1">{{ book.author }} • {{ book.grade }}</p>

          <p class="text-xs text-slate-600 mt-3 leading-relaxed">
            {{ book.description }}
          </p>

          <!-- Local language cultural/study note -->
          <div class="mt-4 p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-900">
            <div class="font-bold text-[10px] uppercase tracking-wider text-emerald-700 mb-1">
              Nota ({{ eduStore.languages.find(l => l.code === eduStore.selectedLanguage)?.name }})
            </div>
            {{ book.localNote[eduStore.selectedLanguage] || book.localNote.pt }}
          </div>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <button
            @click="selectedBook = book"
            class="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
          >
            <BookOpen class="w-3.5 h-3.5" /> Ler Resumo & Ficha
          </button>
        </div>
      </div>
    </div>

    <!-- Modal de Leitura -->
    <div
      v-if="selectedBook"
      class="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4"
      @click.self="selectedBook = null"
    >
      <div class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
        <div class="flex items-start justify-between gap-4">
          <div>
            <span class="text-xs font-bold text-emerald-600 uppercase">{{ selectedBook.author }}</span>
            <h3 class="text-xl font-bold text-slate-900 mt-0.5">{{ selectedBook.title }}</h3>
          </div>
          <button @click="selectedBook = null" class="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
            <X class="w-5 h-5" />
          </button>
        </div>
        <p class="text-sm text-slate-700 leading-relaxed">{{ selectedBook.description }}</p>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
          <p><strong>Português:</strong> {{ selectedBook.localNote.pt }}</p>
          <p v-if="eduStore.selectedLanguage !== 'pt'">
            <strong>{{ eduStore.languages.find(l => l.code === eduStore.selectedLanguage)?.name }}:</strong>
            {{ selectedBook.localNote[eduStore.selectedLanguage] }}
          </p>
        </div>
        <div class="flex justify-end">
          <button
            @click="selectedBook = null"
            class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700"
          >
            Fechar Leitura
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useEduStore } from '../../stores/eduStore'
import { Search, BookOpen, X } from 'lucide-vue-next'

const eduStore = useEduStore()
const activeTab = ref('all')
const searchQuery = ref('')
const selectedBook = ref(null)

const tabs = [
  { id: 'all', label: 'Todos os Acervos' },
  { id: 'escolar', label: 'Biblioteca Escolar' },
  { id: 'historia_mz', label: 'História de Moçambique' },
  { id: 'literatura_mz', label: 'Literatura Moçambicana' },
]

const filteredBooks = computed(() => {
  return eduStore.libraryItems.filter((item) => {
    const matchTab = activeTab.value === 'all' || item.category === activeTab.value
    const q = searchQuery.value.toLowerCase()
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    return matchTab && matchSearch
  })
})

function categoryBadge(cat) {
  if (cat === 'literatura_mz') return { label: 'Literatura MZ', cls: 'bg-amber-100 text-amber-800' }
  if (cat === 'historia_mz') return { label: 'História MZ', cls: 'bg-rose-100 text-rose-800' }
  return { label: 'Biblioteca Escolar', cls: 'bg-emerald-100 text-emerald-800' }
}
</script>

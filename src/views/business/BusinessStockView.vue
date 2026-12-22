<template>
  <div class="space-y-6">
    <!-- Top Bar -->
    <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-slate-900">Gestão de Stock Realtime</h2>
        <p class="text-xs text-slate-500">Monitorização instantânea e alertas de produtos a terminar</p>
      </div>
      <button
        @click="showAddModal = true"
        class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 self-start sm:self-auto transition-colors"
      >
        <Plus class="w-4 h-4" /> Novo Produto
      </button>
    </div>

    <div class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
      <div class="flex gap-2 text-xs font-semibold">
        <button v-for="option in filters" :key="option.value" @click="activeFilter = option.value" class="px-3 py-2 rounded-xl border transition-colors" :class="activeFilter === option.value ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'">{{ option.label }}</button>
      </div>
      <input v-model="query" type="search" placeholder="Pesquisar produto ou SKU" aria-label="Pesquisar stock" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-amber-300" />
    </div>

    <!-- Stock Table -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th class="px-5 py-3 font-semibold">SKU / Produto</th>
              <th class="px-5 py-3 font-semibold">Categoria</th>
              <th class="px-5 py-3 font-semibold">Compra / Venda</th>
              <th class="px-5 py-3 font-semibold">Stock Actual</th>
              <th class="px-5 py-3 font-semibold">Estado</th>
              <th class="px-5 py-3 font-semibold">Reposição Rápida</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="p in filteredProducts" :key="p.id" class="hover:bg-slate-50/70">
              <td class="px-5 py-3.5">
                <div class="font-bold text-slate-900">{{ p.name }}</div>
                <div class="text-[11px] text-slate-400">{{ p.sku }}</div>
              </td>
              <td class="px-5 py-3.5 text-xs text-slate-600">{{ p.category }}</td>
              <td class="px-5 py-3.5 text-xs">
                <span class="text-slate-500">{{ bizStore.formatMZN(p.costPrice) }}</span> /
                <strong class="text-slate-900">{{ bizStore.formatMZN(p.sellPrice) }}</strong>
              </td>
              <td class="px-5 py-3.5 font-extrabold" :class="p.stock <= p.minStock ? 'text-rose-600' : 'text-slate-900'">
                {{ p.stock }} {{ p.unit }}
                <div class="text-[10px] font-normal text-slate-400">Mín: {{ p.minStock }}</div>
              </td>
              <td class="px-5 py-3.5">
                <span
                  v-if="p.stock <= p.minStock"
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold"
                >
                  <AlertTriangle class="w-3 h-3" /> A terminar
                </span>
                <span
                  v-else
                  class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold"
                >
                  Disponível
                </span>
              </td>
              <td class="px-5 py-3.5">
                <div class="flex items-center gap-1.5">
                  <button
                    @click="bizStore.restockProduct(p.id, 10)"
                    class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-100 hover:text-emerald-800 text-xs font-bold transition-colors"
                  >
                    +10
                  </button>
                  <button
                    @click="bizStore.restockProduct(p.id, 25)"
                    class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-100 hover:text-emerald-800 text-xs font-bold transition-colors"
                  >
                    +25
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="!filteredProducts.length"><td colspan="6" class="px-5 py-10 text-center text-slate-500 text-sm">Nenhum produto corresponde à pesquisa.</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Product Modal -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4"
      @click.self="showAddModal = false"
    >
      <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
        <h3 class="text-lg font-bold text-slate-900">Adicionar Novo Produto</h3>
        <form @submit.prevent="submitProduct" class="space-y-3">
          <input v-model="newProd.name" required placeholder="Nome do produto" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          <div class="grid grid-cols-2 gap-3">
            <input v-model="newProd.sku" required placeholder="SKU (ex: MIL-05)" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            <input v-model="newProd.category" required placeholder="Categoria" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <input v-model.number="newProd.costPrice" type="number" required placeholder="Preço Compra (MT)" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            <input v-model.number="newProd.sellPrice" type="number" required placeholder="Preço Venda (MT)" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div class="grid grid-cols-3 gap-3">
            <input v-model.number="newProd.stock" type="number" required placeholder="Stock Inicial" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            <input v-model.number="newProd.minStock" type="number" required placeholder="Alerta Mín." class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
            <input v-model="newProd.unit" required placeholder="Unidade" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="showAddModal = false" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">Cancelar</button>
            <button type="submit" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">Guardar Produto</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useBusinessStore } from '../../stores/businessStore'
import { Plus, AlertTriangle } from 'lucide-vue-next'

const bizStore = useBusinessStore()
const showAddModal = ref(false)
const query = ref('')
const activeFilter = ref('all')
const filters = [{ value: 'all', label: 'Todos' }, { value: 'low', label: 'A repor' }, { value: 'available', label: 'Disponíveis' }]
const filteredProducts = computed(() => bizStore.products.filter(p => {
  const matchesText = `${p.name} ${p.sku} ${p.category}`.toLocaleLowerCase('pt').includes(query.value.trim().toLocaleLowerCase('pt'))
  const matchesStatus = activeFilter.value === 'all' || (activeFilter.value === 'low' ? p.stock <= p.minStock : p.stock > p.minStock)
  return matchesText && matchesStatus
}))

const newProd = reactive({
  name: '',
  sku: '',
  category: 'Alimentação',
  costPrice: '',
  sellPrice: '',
  stock: '',
  minStock: 10,
  unit: 'unid',
})

function submitProduct() {
  bizStore.addProduct({ ...newProd })
  showAddModal.value = false
  newProd.name = ''
  newProd.sku = ''
  newProd.costPrice = ''
  newProd.sellPrice = ''
  newProd.stock = ''
}
</script>

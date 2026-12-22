<template>
  <div class="space-y-6">
    <!-- Forms Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Registo de Venda -->
      <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <ShoppingCart class="w-5 h-5" />
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900">Registar Venda (Stock Realtime)</h2>
            <p class="text-xs text-slate-500">Desconta do stock automaticamente</p>
          </div>
        </div>

        <form @submit.prevent="submitSale" class="space-y-3.5">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Produto</label>
            <select
              v-model="saleForm.productId"
              required
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50"
            >
              <option v-for="p in bizStore.products" :key="p.id" :value="p.id">
                {{ p.name }} — {{ bizStore.formatMZN(p.sellPrice) }} (Disp: {{ p.stock }})
              </option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Quantidade</label>
              <input
                v-model.number="saleForm.qty"
                type="number"
                min="1"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Pagamento</label>
              <select
                v-model="saleForm.paymentMethod"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50"
              >
                <option value="Dinheiro">Dinheiro</option>
                <option value="M-Pesa">M-Pesa</option>
                <option value="e-Mola">e-Mola</option>
                <option value="POS / Cartão">POS / Cartão</option>
                <option value="A Prazo (Fiado)">A Prazo (Fiado)</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Cliente</label>
            <input
              v-model="saleForm.customerName"
              type="text"
              placeholder="Ex: Cliente Balcão ou Nome do Cliente"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div v-if="selectedProduct" class="rounded-xl bg-emerald-50 border border-emerald-100 p-3 flex items-center justify-between text-sm">
            <span class="text-emerald-800">Total previsto <small class="block text-emerald-700">{{ selectedProduct.stock }} em stock</small></span>
            <strong class="text-emerald-900">{{ bizStore.formatMZN(selectedProduct.sellPrice * (Number(saleForm.qty) || 0)) }}</strong>
          </div>

          <div v-if="saleMessage" class="text-xs font-semibold px-3 py-2 rounded-lg" :class="saleOk ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'">
            {{ saleMessage }}
          </div>

          <button
            type="submit"
            class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
          >
            Confirmar Venda
          </button>
        </form>
      </div>

      <!-- Registo de Despesa -->
      <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
            <Receipt class="w-5 h-5" />
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900">Registar Despesa</h2>
            <p class="text-xs text-slate-500">Actualiza o controlo de lucros</p>
          </div>
        </div>

        <form @submit.prevent="submitExpense" class="space-y-3.5">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Descrição da Despesa</label>
            <input
              v-model="expenseForm.description"
              type="text"
              required
              placeholder="Ex: Combustível entrega, Água, Renda..."
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Categoria</label>
              <select
                v-model="expenseForm.category"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50"
              >
                <option value="Logística">Logística</option>
                <option value="Utilidades">Utilidades (Água/Luz)</option>
                <option value="Salários">Salários</option>
                <option value="Operacional">Operacional</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">Valor (MZN)</label>
              <input
                v-model.number="expenseForm.amount"
                type="number"
                min="1"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            class="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition-colors"
          >
            Registar Despesa
          </button>
        </form>
      </div>
    </div>

    <!-- Histórico Recente -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div class="flex items-center justify-between mb-3"><h3 class="font-bold text-slate-900">Últimas Vendas</h3><button @click="exportSales" class="text-xs font-bold text-emerald-700 hover:underline">Exportar CSV</button></div>
        <div class="space-y-2.5 max-h-72 overflow-y-auto">
          <div
            v-for="s in bizStore.sales"
            :key="s.id"
            class="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs"
          >
            <div>
              <div class="font-bold text-slate-800">{{ s.qty }}x {{ s.productName }}</div>
              <div class="text-slate-500">{{ s.customerName }} • {{ s.paymentMethod }} • {{ s.date }}</div>
            </div>
            <div class="font-extrabold text-emerald-700">{{ bizStore.formatMZN(s.total) }}</div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 class="font-bold text-slate-900 mb-3">Últimas Despesas</h3>
        <div class="space-y-2.5 max-h-72 overflow-y-auto">
          <div
            v-for="e in bizStore.expenses"
            :key="e.id"
            class="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs"
          >
            <div>
              <div class="font-bold text-slate-800">{{ e.description }}</div>
              <div class="text-slate-500">{{ e.category }} • {{ e.date }}</div>
            </div>
            <div class="font-extrabold text-rose-600">-{{ bizStore.formatMZN(e.amount) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { useBusinessStore } from '../../stores/businessStore'
import { ShoppingCart, Receipt } from 'lucide-vue-next'

const bizStore = useBusinessStore()

const saleForm = reactive({
  productId: bizStore.products[0]?.id || '',
  qty: 1,
  paymentMethod: 'M-Pesa',
  customerName: '',
})
const saleMessage = ref('')
const saleOk = ref(true)
const selectedProduct = computed(() => bizStore.products.find(p => p.id === saleForm.productId))

function exportSales() {
  const rows = [['Data', 'Produto', 'Quantidade', 'Cliente', 'Pagamento', 'Total (MT)'], ...bizStore.sales.map(s => [s.date, s.productName, s.qty, s.customerName, s.paymentMethod, s.total])]
  const csv = '\uFEFF' + rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"', '""')}"`).join(';')).join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'mozbusiness-vendas.csv'
  link.click()
  URL.revokeObjectURL(url)
}

function submitSale() {
  const ok = bizStore.registerSale({ ...saleForm })
  if (ok) {
    saleOk.value = true
    saleMessage.value = 'Venda registada e stock actualizado em tempo real!'
    saleForm.qty = 1
    saleForm.customerName = ''
  } else {
    saleOk.value = false
    saleMessage.value = 'Stock insuficiente para a quantidade solicitada.'
  }
  setTimeout(() => (saleMessage.value = ''), 3500)
}

const expenseForm = reactive({
  description: '',
  category: 'Operacional',
  amount: 500,
})

function submitExpense() {
  bizStore.registerExpense({ ...expenseForm })
  expenseForm.description = ''
  expenseForm.amount = 500
}
</script>

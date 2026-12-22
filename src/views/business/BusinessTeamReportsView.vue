<template>
  <div class="space-y-6">
    <!-- Relatórios Financeiros -->
    <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold text-slate-900">Relatórios Financeiros & Operacionais</h2>
          <p class="text-xs text-slate-500">Resumo contabilístico pronto para exportação</p>
        </div>
        <button
          @click="exportCSV"
          class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Download class="w-4 h-4" /> Exportar Relatório (CSV)
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-xs font-semibold text-slate-500">Margem de Lucro Bruta</div>
          <div class="text-xl font-extrabold text-slate-900 mt-1">
            {{ bizStore.totalRevenue > 0 ? Math.round((bizStore.grossProfit / bizStore.totalRevenue) * 100) : 0 }}%
          </div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-xs font-semibold text-slate-500">Folha Salarial Mensal</div>
          <div class="text-xl font-extrabold text-slate-900 mt-1">
            {{ bizStore.formatMZN(totalPayroll) }}
          </div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div class="text-xs font-semibold text-slate-500">Valor Total em Stock (Custo)</div>
          <div class="text-xl font-extrabold text-slate-900 mt-1">
            {{ bizStore.formatMZN(stockValuation) }}
          </div>
        </div>
      </div>
    </div>

    <!-- Gestão de Funcionários -->
    <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold text-slate-900">Gestão de Funcionários</h2>
          <p class="text-xs text-slate-500">Equipa, turnos e remuneração mensal</p>
        </div>
      </div>

      <!-- Add Employee Form -->
      <form @submit.prevent="submitEmployee" class="grid grid-cols-1 sm:grid-cols-5 gap-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <input v-model="empForm.name" required placeholder="Nome completo" class="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white" />
        <input v-model="empForm.role" required placeholder="Cargo (ex: Caixa)" class="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white" />
        <input v-model="empForm.phone" required placeholder="Telefone" class="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white" />
        <input v-model.number="empForm.salary" type="number" required placeholder="Salário (MT)" class="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white" />
        <button type="submit" class="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">
          + Adicionar
        </button>
      </form>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th class="px-4 py-3 font-semibold">Funcionário</th>
              <th class="px-4 py-3 font-semibold">Cargo</th>
              <th class="px-4 py-3 font-semibold">Turno</th>
              <th class="px-4 py-3 font-semibold">Salário</th>
              <th class="px-4 py-3 font-semibold">Estado</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="emp in bizStore.employees" :key="emp.id">
              <td class="px-4 py-3">
                <div class="font-bold text-slate-900">{{ emp.name }}</div>
                <div class="text-xs text-slate-400">{{ emp.phone }}</div>
              </td>
              <td class="px-4 py-3 text-xs text-slate-700">{{ emp.role }}</td>
              <td class="px-4 py-3 text-xs text-slate-500">{{ emp.shift }}</td>
              <td class="px-4 py-3 font-bold text-slate-900">{{ bizStore.formatMZN(emp.salary) }}</td>
              <td class="px-4 py-3">
                <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                  {{ emp.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useBusinessStore } from '../../stores/businessStore'
import { Download } from 'lucide-vue-next'

const bizStore = useBusinessStore()

const totalPayroll = computed(() => bizStore.employees.reduce((acc, e) => acc + e.salary, 0))
const stockValuation = computed(() => bizStore.products.reduce((acc, p) => acc + p.costPrice * p.stock, 0))

const empForm = reactive({
  name: '',
  role: '',
  phone: '',
  salary: '',
  shift: 'Integral (08:00 - 17:00)',
})

function submitEmployee() {
  bizStore.addEmployee({ ...empForm })
  empForm.name = ''
  empForm.role = ''
  empForm.phone = ''
  empForm.salary = ''
}

function exportCSV() {
  const rows = [
    ['Tipo', 'Descrição', 'Valor (MZN)', 'Data'],
    ...bizStore.sales.map((s) => ['Venda', `${s.qty}x ${s.productName}`, s.total, s.date]),
    ...bizStore.expenses.map((e) => ['Despesa', e.description, -e.amount, e.date]),
  ]
  const csv = rows.map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'relatorio-mozbusiness.csv'
  a.click()
  URL.revokeObjectURL(url)
}
</script>

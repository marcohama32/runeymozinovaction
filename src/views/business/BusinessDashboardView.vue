<template>
  <div class="space-y-6">
    <!-- Alerta de Produtos Terminando -->
    <div
      v-if="bizStore.lowStockProducts.length > 0"
      class="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div class="flex items-start gap-3">
        <AlertTriangle class="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <h3 class="font-bold text-sm text-rose-900">
            Alerta: {{ bizStore.lowStockProducts.length }} produto(s) a terminar em stock!
          </h3>
          <p class="text-xs text-rose-700 mt-0.5">
            {{ bizStore.lowStockProducts.map(p => `${p.name} (${p.stock} ${p.unit})`).join(' • ') }}
          </p>
        </div>
      </div>
      <RouterLink
        to="/business/stock"
        class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0 text-center transition-colors"
      >
        Repor Stock
      </RouterLink>
    </div>

    <!-- Controlo de Lucros KPIs -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
        <span class="text-xs font-semibold text-slate-500 uppercase">Total de Vendas</span>
        <div class="text-2xl font-extrabold text-slate-900 mt-2">
          {{ bizStore.formatMZN(bizStore.totalRevenue) }}
        </div>
        <span class="text-xs text-slate-500 mt-1 block">{{ bizStore.sales.length }} vendas registadas</span>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
        <span class="text-xs font-semibold text-slate-500 uppercase">Lucro Bruto (Margem)</span>
        <div class="text-2xl font-extrabold text-emerald-600 mt-2">
          {{ bizStore.formatMZN(bizStore.grossProfit) }}
        </div>
        <span class="text-xs text-slate-500 mt-1 block">Custo mercadoria: {{ bizStore.formatMZN(bizStore.totalCOGS) }}</span>
      </div>

      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
        <span class="text-xs font-semibold text-slate-500 uppercase">Despesas Operacionais</span>
        <div class="text-2xl font-extrabold text-rose-600 mt-2">
          {{ bizStore.formatMZN(bizStore.totalExpenses) }}
        </div>
        <span class="text-xs text-slate-500 mt-1 block">{{ bizStore.expenses.length }} lançamentos</span>
      </div>

      <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm">
        <span class="text-xs font-semibold text-amber-400 uppercase">Lucro Líquido Real</span>
        <div class="text-2xl font-extrabold mt-2">
          {{ bizStore.formatMZN(bizStore.netProfit) }}
        </div>
        <span class="text-xs text-slate-400 mt-1 block">Receita - Custo - Despesas</span>
      </div>
    </div>

    <!-- Previsão de Procura com AI -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Sparkles class="w-5 h-5" />
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900">Previsão de Procura com IA</h2>
            <p class="text-xs text-slate-500">Estimativa para os próximos 7 dias (inclui sazonalidade +25%)</p>
          </div>
        </div>
        <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 self-start sm:self-auto">
          Modelo Preditivo Activo
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th class="px-5 py-3 font-semibold">Produto</th>
              <th class="px-5 py-3 font-semibold">Stock Actual</th>
              <th class="px-5 py-3 font-semibold">Procura Prevista (7d)</th>
              <th class="px-5 py-3 font-semibold">Duração Estimada</th>
              <th class="px-5 py-3 font-semibold">Sugestão de Compra</th>
              <th class="px-5 py-3 font-semibold">Urgência</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="item in bizStore.aiDemandForecast" :key="item.id" class="hover:bg-slate-50/70">
              <td class="px-5 py-3.5 font-semibold text-slate-900">{{ item.name }}</td>
              <td class="px-5 py-3.5">{{ item.stock }} {{ item.unit }}</td>
              <td class="px-5 py-3.5 font-medium text-slate-700">{{ item.predictedNext7Days }} {{ item.unit }}</td>
              <td class="px-5 py-3.5">{{ item.daysOfStockLeft }} dias</td>
              <td class="px-5 py-3.5 font-bold text-emerald-700">
                {{ item.recommendedOrder > 0 ? `+${item.recommendedOrder} ${item.unit}` : 'Suficiente' }}
              </td>
              <td class="px-5 py-3.5">
                <span
                  class="px-2.5 py-1 rounded-full text-[11px] font-bold"
                  :class="{
                    'bg-rose-100 text-rose-700': item.urgency === 'Crítica',
                    'bg-amber-100 text-amber-700': item.urgency === 'Alta',
                    'bg-emerald-100 text-emerald-700': item.urgency === 'Normal',
                  }"
                >
                  {{ item.urgency }}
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
import { RouterLink } from 'vue-router'
import { useBusinessStore } from '../../stores/businessStore'
import { AlertTriangle, Sparkles } from 'lucide-vue-next'

const bizStore = useBusinessStore()
</script>

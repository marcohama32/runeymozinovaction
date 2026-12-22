<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Gestão de Dívidas -->
      <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-lg font-bold text-slate-900">Gestão de Dívidas</h2>
            <p class="text-xs text-slate-500">Contas a receber (clientes) e a pagar (fornecedores)</p>
          </div>
          <div class="text-right text-xs">
            <div class="text-emerald-700 font-bold">Receber: {{ bizStore.formatMZN(bizStore.totalReceivable) }}</div>
            <div class="text-rose-600 font-bold">Pagar: {{ bizStore.formatMZN(bizStore.totalPayable) }}</div>
          </div>
        </div>

        <div class="space-y-3">
          <div
            v-for="d in bizStore.debts"
            :key="d.id"
            class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
          >
            <div class="flex items-center justify-between">
              <span
                class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase"
                :class="d.direction === 'receber' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'"
              >
                {{ d.direction === 'receber' ? 'A Receber' : 'A Pagar' }}
              </span>
              <span class="text-xs font-bold text-slate-500">Vence: {{ d.dueDate }}</span>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <div class="font-bold text-sm text-slate-900">{{ d.contactName }}</div>
                <div class="text-xs text-slate-500">{{ d.description }}</div>
              </div>
              <div class="text-right">
                <div class="font-extrabold text-sm text-slate-900">
                  {{ bizStore.formatMZN(d.totalAmount - d.paidAmount) }}
                </div>
                <div class="text-[11px] text-slate-400">
                  de {{ bizStore.formatMZN(d.totalAmount) }}
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between pt-2 border-t border-slate-200/70">
              <span class="text-xs font-bold" :class="d.status === 'Liquidado' ? 'text-emerald-600' : 'text-amber-600'">
                Estado: {{ d.status }}
              </span>
              <div v-if="d.status !== 'Liquidado'" class="flex gap-1.5">
                <button
                  @click="bizStore.payDebt(d.id, 500)"
                  class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-emerald-50 text-xs font-bold"
                >
                  +500 MT
                </button>
                <button
                  @click="bizStore.payDebt(d.id, d.totalAmount - d.paidAmount)"
                  class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold"
                >
                  Liquidar Tudo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Cadastro de Clientes e Fornecedores -->
      <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-lg font-bold text-slate-900">Clientes & Fornecedores</h2>
            <p class="text-xs text-slate-500">Directório comercial com NUIT e contacto</p>
          </div>
        </div>

        <!-- Quick add form -->
        <form @submit.prevent="submitContact" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
          <div class="grid grid-cols-2 gap-2.5">
            <select v-model="contactForm.type" class="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold bg-white">
              <option value="cliente">Cliente</option>
              <option value="fornecedor">Fornecedor</option>
            </select>
            <input v-model="contactForm.name" required placeholder="Nome / Empresa" class="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white" />
          </div>
          <div class="grid grid-cols-3 gap-2.5">
            <input v-model="contactForm.phone" required placeholder="Telefone (+258)" class="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white" />
            <input v-model="contactForm.nuit" placeholder="NUIT" class="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white" />
            <input v-model="contactForm.city" placeholder="Cidade" class="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white" />
          </div>
          <button type="submit" class="w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">
            + Cadastrar Contacto
          </button>
        </form>

        <!-- List -->
        <div class="space-y-2.5 max-h-80 overflow-y-auto">
          <div
            v-for="c in bizStore.contacts"
            :key="c.id"
            class="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs"
          >
            <div>
              <div class="flex items-center gap-2">
                <span class="font-bold text-slate-900 text-sm">{{ c.name }}</span>
                <span
                  class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase"
                  :class="c.type === 'cliente' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-800'"
                >
                  {{ c.type }}
                </span>
              </div>
              <div class="text-slate-500 mt-1">{{ c.phone }} • NUIT: {{ c.nuit || 'N/A' }} • {{ c.city }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useBusinessStore } from '../../stores/businessStore'

const bizStore = useBusinessStore()

const contactForm = reactive({
  type: 'cliente',
  name: '',
  phone: '',
  nuit: '',
  city: 'Maputo',
})

function submitContact() {
  bizStore.addContact({ ...contactForm })
  contactForm.name = ''
  contactForm.phone = ''
  contactForm.nuit = ''
}
</script>

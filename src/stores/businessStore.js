import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useBusinessStore = defineStore('business', () => {
  // Produtos em stock realtime
  const products = ref([
    { id: 'p1', name: 'Arroz Tailandês 25kg', category: 'Alimentação', sku: 'ARR-25', costPrice: 1350, sellPrice: 1650, stock: 4, minStock: 10, unit: 'sacos', weeklySalesAvg: 18 },
    { id: 'p2', name: 'Óleo Alimentar 2L', category: 'Alimentação', sku: 'OLE-02', costPrice: 210, sellPrice: 270, stock: 28, minStock: 15, unit: 'garrafas', weeklySalesAvg: 34 },
    { id: 'p3', name: 'Açúcar Castanho 1kg', category: 'Alimentação', sku: 'ACU-01', costPrice: 68, sellPrice: 90, stock: 6, minStock: 20, unit: 'pacotes', weeklySalesAvg: 45 },
    { id: 'p4', name: 'Farinha de Milho 10kg', category: 'Alimentação', sku: 'FAR-10', costPrice: 480, sellPrice: 600, stock: 19, minStock: 8, unit: 'sacos', weeklySalesAvg: 15 },
    { id: 'p5', name: 'Sabão em Barra (Cx 24)', category: 'Higiene', sku: 'SAB-24', costPrice: 720, sellPrice: 920, stock: 3, minStock: 8, unit: 'caixas', weeklySalesAvg: 11 },
    { id: 'p6', name: 'Recarga Móvel / Energia', category: 'Serviços', sku: 'REC-01', costPrice: 95, sellPrice: 100, stock: 120, minStock: 30, unit: 'unid', weeklySalesAvg: 95 },
  ])

  // Vendas registadas
  const sales = ref([
    { id: 'v1', date: '2026-12-22 09:15', productId: 'p1', productName: 'Arroz Tailandês 25kg', qty: 2, total: 3300, cost: 2700, paymentMethod: 'M-Pesa', customerName: 'Mercearia Boa Esperança', isCredit: false },
    { id: 'v2', date: '2026-12-22 10:02', productId: 'p2', productName: 'Óleo Alimentar 2L', qty: 5, total: 1350, cost: 1050, paymentMethod: 'Dinheiro', customerName: 'Cliente Balcão', isCredit: false },
    { id: 'v3', date: '2026-12-22 11:20', productId: 'p3', productName: 'Açúcar Castanho 1kg', qty: 10, total: 900, cost: 680, paymentMethod: 'A Prazo (Fiado)', customerName: 'Restaurante Zambi', isCredit: true },
  ])

  // Despesas registadas
  const expenses = ref([
    { id: 'e1', date: '2026-12-22', description: 'Transporte de Mercadoria (Zimpeto)', category: 'Logística', amount: 850 },
    { id: 'e2', date: '2026-12-21', description: 'Energia Credelec Loja', category: 'Utilidades', amount: 1200 },
    { id: 'e3', date: '2026-12-20', description: 'Material de Embalagem', category: 'Operacional', amount: 450 },
  ])

  // Clientes & Fornecedores
  const contacts = ref([
    { id: 'c1', type: 'cliente', name: 'Restaurante Zambi', phone: '+258 84 321 4455', nuit: '400123987', city: 'Maputo' },
    { id: 'c2', type: 'cliente', name: 'Mercearia Boa Esperança', phone: '+258 82 998 1122', nuit: '400876543', city: 'Matola' },
    { id: 'c3', type: 'fornecedor', name: 'Distribuidora Índico Lda', phone: '+258 84 555 0011', nuit: '400334455', city: 'Maputo' },
    { id: 'c4', type: 'fornecedor', name: 'AgroMoçambique S.A.', phone: '+258 86 777 2233', nuit: '400998877', city: 'Beira' },
  ])

  // Gestão de Dívidas (a receber de clientes / a pagar a fornecedores)
  const debts = ref([
    { id: 'd1', direction: 'receber', contactName: 'Restaurante Zambi', description: 'Venda a prazo - Açúcar 10kg', totalAmount: 900, paidAmount: 0, dueDate: '2026-12-29', status: 'Pendente' },
    { id: 'd2', direction: 'receber', contactName: 'Barraca Estrela', description: 'Fornecimento de Óleo e Arroz', totalAmount: 4500, paidAmount: 2000, dueDate: '2026-12-26', status: 'Parcial' },
    { id: 'd3', direction: 'pagar', contactName: 'Distribuidora Índico Lda', description: 'Fatura #884 - Lote Sabão', totalAmount: 7200, paidAmount: 3000, dueDate: '2026-12-30', status: 'Parcial' },
  ])

  // Gestão de Funcionários
  const employees = ref([
    { id: 'emp1', name: 'Celso Mabote', role: 'Caixa & Atendimento', phone: '+258 84 111 2233', salary: 14500, status: 'Activo', shift: 'Manhã (07:30 - 15:30)' },
    { id: 'emp2', name: 'Fátima Nhampossa', role: 'Gestora de Stock', phone: '+258 82 444 5566', salary: 18000, status: 'Activo', shift: 'Integral (08:00 - 17:00)' },
    { id: 'emp3', name: 'Armando Sitoe', role: 'Entregas & Logística', phone: '+258 86 999 8877', salary: 12000, status: 'Activo', shift: 'Tarde (11:00 - 19:00)' },
  ])

  // Keep edits available after a refresh, while retaining the sample data on first use.
  const saved = (() => {
    try { return JSON.parse(localStorage.getItem('moz-business-v1') || 'null') } catch { return null }
  })()
  if (saved) {
    for (const [key, target] of Object.entries({ products, sales, expenses, contacts, debts, employees })) {
      if (Array.isArray(saved[key])) target.value = saved[key]
    }
  }
  watch([products, sales, expenses, contacts, debts, employees], () => {
    try {
      localStorage.setItem('moz-business-v1', JSON.stringify({
        products: products.value, sales: sales.value, expenses: expenses.value,
        contacts: contacts.value, debts: debts.value, employees: employees.value,
      }))
    } catch { /* Storage may be unavailable in private mode. */ }
  }, { deep: true })

  // Computed KPIs
  const lowStockProducts = computed(() => products.value.filter((p) => p.stock <= p.minStock))

  const totalRevenue = computed(() => sales.value.reduce((acc, s) => acc + s.total, 0))
  const totalCOGS = computed(() => sales.value.reduce((acc, s) => acc + s.cost, 0))
  const totalExpenses = computed(() => expenses.value.reduce((acc, e) => acc + e.amount, 0))
  const grossProfit = computed(() => totalRevenue.value - totalCOGS.value)
  const netProfit = computed(() => grossProfit.value - totalExpenses.value)


  

  const totalReceivable = computed(() =>
    debts.value.filter((d) => d.direction === 'receber').reduce((acc, d) => acc + (d.totalAmount - d.paidAmount), 0)
  )
  const totalPayable = computed(() =>
    debts.value.filter((d) => d.direction === 'pagar').reduce((acc, d) => acc + (d.totalAmount - d.paidAmount), 0)
  )

  // Previsão de Procura com AI (simulação inteligente baseada em média semanal + sazonalidade de Dezembro)
  const aiDemandForecast = computed(() => {
    return products.value.map((p) => {
      const seasonalMultiplier = 1.25 // Época festiva de Dezembro (+25%)
      const predictedNext7Days = Math.ceil(p.weeklySalesAvg * seasonalMultiplier)
      const daysOfStockLeft = p.weeklySalesAvg > 0 ? Math.max(0, Math.round((p.stock / p.weeklySalesAvg) * 7)) : 99
      const recommendedOrder = Math.max(0, predictedNext7Days - p.stock + p.minStock)
      return {
        ...p,
        predictedNext7Days,
        daysOfStockLeft,
        recommendedOrder,
        urgency: daysOfStockLeft <= 3 ? 'Crítica' : daysOfStockLeft <= 7 ? 'Alta' : 'Normal',
      }
    })
  })

  // Actions
  function registerSale({ productId, qty, paymentMethod, customerName }) {
    const product = products.value.find((p) => p.id === productId)
    if (!product || !Number.isInteger(Number(qty)) || qty <= 0 || product.stock < qty) return false

    product.stock -= qty
    const total = product.sellPrice * qty
    const cost = product.costPrice * qty
    const isCredit = paymentMethod === 'A Prazo (Fiado)'

    sales.value.unshift({
      id: 'v' + Date.now(),
      date: new Date().toLocaleString('pt-MZ', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      productId,
      productName: product.name,
      qty,
      total,
      cost,
      paymentMethod,
      customerName: customerName || 'Cliente Balcão',
      isCredit,
    })

    if (isCredit) {
      debts.value.unshift({
        id: 'd' + Date.now(),
        direction: 'receber',
        contactName: customerName || 'Cliente Balcão',
        description: `Venda a prazo - ${qty}x ${product.name}`,
        totalAmount: total,
        paidAmount: 0,
        dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
        status: 'Pendente',
      })
    }
    return true
  }

  function registerExpense({ description, category, amount }) {
    if (!description || amount <= 0) return
    expenses.value.unshift({
      id: 'e' + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      description,
      category,
      amount: Number(amount),
    })
  }

  function restockProduct(productId, amount) {
    const product = products.value.find((p) => p.id === productId)
    if (product && amount > 0) {
      product.stock += Number(amount)
    }
  }

  function addProduct(newProd) {
    products.value.push({
      id: 'p' + Date.now(),
      ...newProd,
      costPrice: Number(newProd.costPrice),
      sellPrice: Number(newProd.sellPrice),
      stock: Number(newProd.stock),
      minStock: Number(newProd.minStock),
      weeklySalesAvg: Number(newProd.weeklySalesAvg || 10),
    })
  }

  function addContact(contact) {
    contacts.value.unshift({ id: 'c' + Date.now(), ...contact })
  }

  function payDebt(debtId, amount) {
    const debt = debts.value.find((d) => d.id === debtId)
    if (!debt || amount <= 0) return
    debt.paidAmount = Math.min(debt.totalAmount, debt.paidAmount + Number(amount))
    debt.status = debt.paidAmount >= debt.totalAmount ? 'Liquidado' : 'Parcial'
  }

  function addEmployee(emp) {
    employees.value.unshift({ id: 'emp' + Date.now(), ...emp, salary: Number(emp.salary), status: 'Activo' })
  }

  function formatMZN(val) {
    return new Intl.NumberFormat('pt-MZ', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(val) + ' MT'
  }

  return {
    products,
    sales,
    expenses,
    contacts,
    debts,
    employees,
    lowStockProducts,
    totalRevenue,
    totalCOGS,
    totalExpenses,
    grossProfit,
    netProfit,
    totalReceivable,
    totalPayable,
    aiDemandForecast,
    registerSale,
    registerExpense,
    restockProduct,
    addProduct,
    addContact,
    payDebt,
    addEmployee,
    formatMZN,
  }
})

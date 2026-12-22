import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useEduStore = defineStore('edu', () => {
  const selectedLanguage = ref('pt') // 'pt' | 'changana' | 'emakhuwa' | 'sena'
  const selectedGrade = ref('10ª Classe')
  const selectedSubject = ref('Todas')

  const languages = [
    { code: 'pt', name: 'Português (MZ)', badge: 'PT' },
    { code: 'changana', name: 'Xichangana', badge: 'CG' },
    { code: 'emakhuwa', name: 'Emakhuwa', badge: 'MK' },
    { code: 'sena', name: 'Cisena', badge: 'SN' },
  ]

  const grades = ['8ª Classe', '9ª Classe', '10ª Classe', '11ª Classe', '12ª Classe']
  const subjects = ['Todas', 'Matemática', 'Física', 'Química', 'Biologia', 'História de Moçambique', 'Literatura Moçambicana']

  try {
    const preferences = JSON.parse(localStorage.getItem('moz-edu-preferences-v1') || 'null')
    if (preferences) {
      if (languages.some(l => l.code === preferences.language)) selectedLanguage.value = preferences.language
      if (grades.includes(preferences.grade)) selectedGrade.value = preferences.grade
      if (subjects.includes(preferences.subject)) selectedSubject.value = preferences.subject
    }
  } catch { /* Use defaults if local storage is unavailable. */ }
  watch([selectedLanguage, selectedGrade, selectedSubject], () => {
    try { localStorage.setItem('moz-edu-preferences-v1', JSON.stringify({ language: selectedLanguage.value, grade: selectedGrade.value, subject: selectedSubject.value })) } catch { /* Ignore storage errors. */ }
  })

  // Conteúdos organizados por classe e disciplina
  const contents = ref([
    {
      id: 'c1',
      title: 'Equações Quadráticas e Fórmula Resolvente',
      grade: '10ª Classe',
      subject: 'Matemática',
      duration: '25 min',
      difficulty: 'Intermédio',
      progress: 80,
      recommended: true,
      summary: {
        pt: 'Aprenda a resolver equações do 2º grau (ax² + bx + c = 0) usando o discriminante Δ = b² - 4ac.',
        changana: 'Dyondza ku lulamisa swivutiso swa xiyimo xa vumbirhi (ax² + bx + c = 0) hi ku tirhisa Δ = b² - 4ac.',
        emakhuwa: 'Wiixutte moota woomaliha makoho a ekwasaau ya nenli (ax² + bx + c = 0) nrumeelaka Δ = b² - 4ac.',
        sena: 'Pfunzani kumalisa mabvunzo a xiyimo xaciwiri (ax² + bx + c = 0) mwakuphatisira Δ = b² - 4ac.',
      },
    },
    {
      id: 'c2',
      title: 'Leis de Newton e Dinâmica do Movimento',
      grade: '10ª Classe',
      subject: 'Física',
      duration: '30 min',
      difficulty: 'Intermédio',
      progress: 45,
      recommended: true,
      summary: {
        pt: 'Compreenda Inércia, Força (F = m·a) e Acção-Reacção com exemplos práticos do quotidiano.',
        changana: 'Twisisa Inércia, Ntamu (F = m·a) ni Ku tirhisana ka matimba eka vutomi bya siku na siku.',
        emakhuwa: 'Wooniherye Inércia, Ikuru (F = m·a) ni miteko sa khula nihiku.',
        sena: 'Bvesesani Inércia, Mphamvu (F = m·a) na mabasa a ntsiku na ntsiku.',
      },
    },
    {
      id: 'c3',
      title: 'O Império de Gaza e a Resistência de Ngungunhane',
      grade: '10ª Classe',
      subject: 'História de Moçambique',
      duration: '35 min',
      difficulty: 'Básico',
      progress: 100,
      recommended: false,
      summary: {
        pt: 'Estudo da organização política, económica e resistência anticolonial no sul de Moçambique no séc. XIX.',
        changana: 'Ku dyondza hi mfumo wa Gaza ni ku lwa ka Ngungunhane ku lwisa vukoloni eDzongeni wa Mozambiki.',
        emakhuwa: 'Wiixutta sa omwene wa Gaza ni owana wa Ngungunhane oohiyererya elapo ya oMozambiki.',
        sena: 'Kupfunza pya ufumu wa Gaza na kumenyana kwa Ngungunhane kuDzonga kwa Mozambiki.',
      },
    },
    {
      id: 'c4',
      title: 'Terra Sonâmbula — Realismo Mágico em Mia Couto',
      grade: '12ª Classe',
      subject: 'Literatura Moçambicana',
      duration: '40 min',
      difficulty: 'Avançado',
      progress: 60,
      recommended: true,
      summary: {
        pt: 'Análise dos cadernos de Kindzu e Muidinga, neologismos e a oralidade moçambicana na obra de Mia Couto.',
        changana: 'Ku hlahluva tibuku ta Kindzu na Muidinga ni ririmi ra xitsonga/xichangana eka ntirho wa Mia Couto.',
        emakhuwa: 'Othokozela iliivuru sa Kindzu ni Muidinga ni moolumo a oMozambiki mwa Mia Couto.',
        sena: 'Kufufudza mabuku a Kindzu na Muidinga na malongedwe a kuMozambiki mwa Mia Couto.',
      },
    },
    {
      id: 'c5',
      title: 'Reacções de Oxidação-Redução e Estequiometria',
      grade: '11ª Classe',
      subject: 'Química',
      duration: '30 min',
      difficulty: 'Avançado',
      progress: 20,
      recommended: true,
      summary: {
        pt: 'Balanceamento de equações redox e cálculo de massas molares em reacções químicas.',
        changana: 'Ku ringanisa swivulavulelo swa khemikhali ni ku hlayela ntikelo wa ti-átomo.',
        emakhuwa: 'Wooringaniha ikwasaau sa kiimika ni ophima nlembo wa i-átomo.',
        sena: 'Kulinganisa mabvunzo a química na kuverenga kulemera kwa ma-átomo.',
      },
    },
    {
      id: 'c6',
      title: 'Fotossíntese e Respiração Celular',
      grade: '9ª Classe',
      subject: 'Biologia',
      duration: '20 min',
      difficulty: 'Básico',
      progress: 90,
      recommended: false,
      summary: {
        pt: 'Como as plantas convertem energia solar em glicose e como as células produzem ATP.',
        changana: 'Ndlela leyi swimilana swi tirhisaka dyambu ku endla swakudya ni matimba ya ATP.',
        emakhuwa: 'Moota miri sinirumeelaaya nsuwa wiira sipake yoolya ni ikuru sa ATP.',
        sena: 'Njira yakuti miti iphatisire dzuwa kupanga chakudya na mphamvu ya ATP.',
      },
    },
  ])

  // Biblioteca Escolar & Biblioteca de História e Literatura Moçambicana
  const libraryItems = ref([
    {
      id: 'lib1',
      category: 'literatura_mz',
      title: 'Niketche: Uma História de Poligamia',
      author: 'Paulina Chiziane',
      year: '2002',
      grade: '11ª - 12ª Classe',
      description: 'Romance premiado que explora a identidade feminina, tradições do norte e sul de Moçambique e a condição da mulher.',
      localNote: {
        pt: 'Obra essencial para compreender a diversidade cultural entre o Sul (lobolo) e o Norte (ritos de iniciação) em Moçambique.',
        changana: 'Buku leyi yi kombisa ku hambana ka mikhuva ya le Dzongeni (lovolo) ni le N’walungwini wa Mozambiki.',
        emakhuwa: 'Eliivuru ela enooniherya soolema sa oMpani (lobolo) ni oNorti (winya) oMozambiki.',
        sena: 'Buku iyi ikuwonesa kusiyana kwa miyambo ya kuDzonga (lobolo) na kuNorte kwa Mozambiki.',
      },
    },
    {
      id: 'lib2',
      category: 'literatura_mz',
      title: 'Xigubo (Poesia de Combate e Identidade)',
      author: 'José Craveirinha',
      year: '1964',
      grade: '10ª - 12ª Classe',
      description: 'Colectânea poética marcada pelo ritmo dos tambores, denúncia colonial e exaltação da terra moçambicana.',
      localNote: {
        pt: 'José Craveirinha é o "Poeta Maior" de Moçambique, laureado com o Prémio Camões.',
        changana: 'José Craveirinha i mutsari lonkulu wa switlhokovetselo swa le Mozambiki.',
        emakhuwa: 'José Craveirinha ti mulipa-oolepa muulupale a ipoema sa oMozambiki.',
        sena: 'José Craveirinha ndi nyakulemba mukulu wa ndakatulo za kuMozambiki.',
      },
    },
    {
      id: 'lib3',
      category: 'historia_mz',
      title: 'História da Luta de Libertação Nacional (1964–1975)',
      author: 'Arquivo Histórico de Moçambique',
      year: '1975',
      grade: '10ª Classe',
      description: 'Desde o início da luta armada em Chai (Cabo Delgado) até aos Acordos de Lusaka e a Independência em 25 de Junho de 1975.',
      localNote: {
        pt: 'Marco histórico liderado por Eduardo Mondlane e Samora Machel rumo à soberania nacional.',
        changana: 'Matimu ya ku lwela ntshunxeko hi Eduardo Mondlane na Samora Machel ku fika hi 25 Khotavuxika 1975.',
        emakhuwa: 'Ihantisi ya owana wa otaphuwa ni Eduardo Mondlane ni Samora Machel mpakha 25 ya Junho 1975.',
        sena: 'Mbiri ya kumenyera ufulu ndi Eduardo Mondlane na Samora Machel mpaka 25 ya Junho 1975.',
      },
    },
    {
      id: 'lib4',
      category: 'historia_mz',
      title: 'O Estado dos Mwenemutapa e o Comércio no Índico',
      author: 'Manual Escolar MINEDH',
      year: '2023',
      grade: '8ª - 10ª Classe',
      description: 'A organização socioeconómica do império Mwenemutapa, mineração de ouro e rotas comerciais com a Ilha de Moçambique e Sofala.',
      localNote: {
        pt: 'Destaca a importância histórica da Ilha de Moçambique (Património Mundial da UNESCO) e de Sofala.',
        changana: 'Yi kombisa nkoka wa matimu ya Ilha de Moçambique ni Sofala eka mabindzu ya khale.',
        emakhuwa: 'Enooniherya efaita ya Ilha de Moçambique ni Sofala mwa maronda a khalai.',
        sena: 'Ikuwonesa kufunika kwa Ilha de Moçambique na Sofala pa malonda a kale.',
      },
    },
    {
      id: 'lib5',
      category: 'escolar',
      title: 'Manual de Matemática — 10ª Classe (MINEDH)',
      author: 'Ministério da Educação e Desenvolvimento Humano',
      year: '2024',
      grade: '10ª Classe',
      description: 'Funções quadráticas, inequações, trigonometria básica e estatística descritiva com exercícios resolvidos.',
      localNote: {
        pt: 'Alinhado com o programa oficial do Ensino Secundário Geral em Moçambique.',
        changana: 'Yi fambisana ni nongonoko wa dyondzo wa le Mozambiki.',
        emakhuwa: 'Enivarihana ni eprograma ya esikola ya oMozambiki.',
        sena: 'Ikugwirizana na ndondomeko ya mapfunziro ya kuMozambiki.',
      },
    },
    {
      id: 'lib6',
      category: 'escolar',
      title: 'Atlas Geográfico e Ambiental de Moçambique',
      author: 'Instituto Nacional de Desenvolvimento da Educação',
      year: '2024',
      grade: '8ª - 12ª Classe',
      description: 'Bacias hidrográficas (Zambeze, Limpopo, Save), climas, parques nacionais (Gorongosa) e recursos naturais.',
      localNote: {
        pt: 'Inclui mapas detalhados das 11 províncias de Moçambique.',
        changana: 'Yi ni mimepe ya swifundzhankulu swa 11 swa Mozambiki.',
        emakhuwa: 'Eri ni imapaa sa iprovíncia 11 sa oMozambiki.',
        sena: 'Ili na ma-mapa a zigawo 11 za Mozambiki.',
      },
    },
  ])

  // Resolução de exercícios passo a passo
  const exercises = ref([
    {
      id: 'ex1',
      subject: 'Matemática',
      grade: '10ª Classe',
      question: 'Resolva a equação quadrática: x² - 5x + 6 = 0',
      steps: [
        {
          pt: 'Passo 1: Identificar os coeficientes a = 1, b = -5 e c = 6.',
          changana: 'Goza 1: Kuma tinhlayo a = 1, b = -5 na c = 6.',
          emakhuwa: 'Ettima 1: Osuwela inúmero a = 1, b = -5 ni c = 6.',
          sena: 'Khala 1: Dziwani manambala a = 1, b = -5 na c = 6.',
        },
        {
          pt: 'Passo 2: Calcular o discriminante Δ = b² - 4ac = (-5)² - 4(1)(6) = 25 - 24 = 1.',
          changana: 'Goza 2: Hlayela Δ = b² - 4ac = (-5)² - 4(1)(6) = 25 - 24 = 1.',
          emakhuwa: 'Ettima 2: Ophima Δ = b² - 4ac = (-5)² - 4(1)(6) = 25 - 24 = 1.',
          sena: 'Khala 2: Verengani Δ = b² - 4ac = (-5)² - 4(1)(6) = 25 - 24 = 1.',
        },
        {
          pt: 'Passo 3: Aplicar a fórmula resolvente x = (-b ± √Δ) / 2a = (5 ± 1) / 2 → x₁ = 3 e x₂ = 2.',
          changana: 'Goza 3: Tirhisa fómula x = (5 ± 1) / 2 → x₁ = 3 na x₂ = 2.',
          emakhuwa: 'Ettima 3: Orumeela efómula x = (5 ± 1) / 2 → x₁ = 3 ni x₂ = 2.',
          sena: 'Khala 3: Phatisirani fómula x = (5 ± 1) / 2 → x₁ = 3 na x₂ = 2.',
        },
      ],
    },
    {
      id: 'ex2',
      subject: 'Física',
      grade: '10ª Classe',
      question: 'Um carro de massa 1000 kg acelera a 2 m/s². Qual é a força resultante aplicada?',
      steps: [
        {
          pt: 'Passo 1: Anotar os dados: massa m = 1000 kg, aceleração a = 2 m/s².',
          changana: 'Goza 1: Tsala switirhisiwa: ntikelo m = 1000 kg, ku hatlisa a = 2 m/s².',
          emakhuwa: 'Ettima 1: Oolepa itthu: nlembo m = 1000 kg, wowaakuva a = 2 m/s².',
          sena: 'Khala 1: Lembani pyakufunika: kulemera m = 1000 kg, kuthamanga a = 2 m/s².',
        },
        {
          pt: 'Passo 2: Usar a 2ª Lei de Newton: F = m · a.',
          changana: 'Goza 2: Tirhisa Nawu wa vumbirhi wa Newton: F = m · a.',
          emakhuwa: 'Ettima 2: Orumeela Nlamulo na nenli na Newton: F = m · a.',
          sena: 'Khala 2: Phatisirani Lamulo laciwiri la Newton: F = m · a.',
        },
        {
          pt: 'Passo 3: Calcular F = 1000 × 2 = 2000 N (Newtons).',
          changana: 'Goza 3: Hlayela F = 1000 × 2 = 2000 N.',
          emakhuwa: 'Ettima 3: Ophima F = 1000 × 2 = 2000 N.',
          sena: 'Khala 3: Verengani F = 1000 × 2 = 2000 N.',
        },
      ],
    },
  ])

  // Testes com correcção automática
  const quizQuestions = ref([
    {
      id: 'q1',
      subject: 'História de Moçambique',
      question: 'Em que data foi proclamada a Independência Nacional de Moçambique?',
      options: ['25 de Setembro de 1964', '25 de Junho de 1975', '7 de Setembro de 1974', '19 de Outubro de 1986'],
      correctIndex: 1,
      explanation: {
        pt: 'A Independência foi proclamada a 25 de Junho de 1975 por Samora Machel no Estádio da Machava.',
        changana: 'Ntshunxeko wa Mozambiki wu tivisiwile hi 25 Khotavuxika 1975 hi Samora Machel.',
        emakhuwa: 'Otaphuwa wa oMozambiki waalalenryiwe nihiku 25 ya Junho 1975 ni Samora Machel.',
        sena: 'Ufulu wa Mozambiki udalengezedwa pa 25 ya Junho 1975 ndi Samora Machel.',
      },
    },
    {
      id: 'q2',
      subject: 'Matemática',
      question: 'Se Δ = 0 numa equação do 2º grau, quantas raízes reais distintas existem?',
      options: ['Duas raízes reais distintas', 'Nenhuma raiz real', 'Uma única raiz real (raiz dupla)', 'Três raízes reais'],
      correctIndex: 2,
      explanation: {
        pt: 'Quando o discriminante Δ é igual a zero, a equação tem uma única raiz real dupla: x = -b / (2a).',
        changana: 'Loko Δ = 0, xiyimo xi na nhlamulo yin’we ntsena ya ntiyiso.',
        emakhuwa: 'Vaavo Δ = 0, ekwasaau erina naakhulo mmosa paahi.',
        sena: 'Ngati Δ = 0, bvunzo liri na ntawiro ubodzi basi.',
      },
    },
    {
      id: 'q3',
      subject: 'Literatura Moçambicana',
      question: 'Quem escreveu a obra "Terra Sonâmbula"?',
      options: ['José Craveirinha', 'Paulina Chiziane', 'Mia Couto', 'Ungulani Ba Ka Khosa'],
      correctIndex: 2,
      explanation: {
        pt: '"Terra Sonâmbula" (1992) é o primeiro romance de Mia Couto, considerado um dos melhores livros africanos do século XX.',
        changana: '"Terra Sonâmbula" yi tsariwile hi Mia Couto hi lembe ra 1992.',
        emakhuwa: '"Terra Sonâmbula" yaalempwe ni Mia Couto eyaakha ya 1992.',
        sena: '"Terra Sonâmbula" idalembedwa ndi Mia Couto mu chaka cha 1992.',
      },
    },
    {
      id: 'q4',
      subject: 'Física',
      question: 'Qual é a unidade da Força no Sistema Internacional (SI)?',
      options: ['Joule (J)', 'Watt (W)', 'Newton (N)', 'Pascal (Pa)'],
      correctIndex: 2,
      explanation: {
        pt: 'No Sistema Internacional, a força é medida em Newtons (N), equivalente a kg·m/s².',
        changana: 'Ntamu wu pimiwa hi ti-Newton (N).',
        emakhuwa: 'Ikuru siniphimiwa ni i-Newton (N).',
        sena: 'Mphamvu imayesedwa mu ma-Newton (N).',
      },
    },
  ])

  // Chat do Professor de IA
  const tutorMessages = ref([
    {
      id: 1,
      sender: 'ai',
      textPt: 'Olá! Sou o teu Professor de IA da MozEdu. Posso explicar matérias da 8ª à 12ª classe em Português ou na tua língua local, resolver exercícios passo a passo e recomendar conteúdos. O que queres estudar hoje?',
      textLocal: 'Xewani! Ndzi mudyondzisi wa wena wa AI eMozEdu. Ndzi nga ku pfuna hi Xichangana, Emakhuwa kumbe Cisena!',
      time: 'Agora',
    },
  ])

  function askTutor(question) {
    if (!question.trim()) return
    tutorMessages.value.push({
      id: Date.now(),
      sender: 'user',
      textPt: question,
      time: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
    })

    const q = question.toLowerCase()
    let replyPt =
      'Excelente pergunta! Para dominar este tópico, divide o problema em partes pequenas: identifica os dados principais, aplica a fórmula ou contexto histórico correspondente e verifica o resultado final. Queres que eu gere um exercício passo a passo sobre isto?'
    let replyLocal =
      'Xivutiso lexinene! Ava xirhangiso hi swiphemu switsongo, u tirhisa fómula leyi faneleke. (Explicação adaptada para a língua local selecionada.)'

    if (q.includes('equa') || q.includes('matem') || q.includes('bhaskara') || q.includes('x²')) {
      replyPt =
        'Nas equações quadráticas (ax² + bx + c = 0): 1) Calcula Δ = b² - 4ac. 2) Se Δ > 0, tens 2 soluções reais; se Δ = 0, tens 1 solução; se Δ < 0, não há raízes reais. 3) Usa x = (-b ± √Δ) / 2a.'
      replyLocal =
        'Eka ax² + bx + c = 0: Rhanga u hlayela Δ = b² - 4ac. Loko Δ > 0 ku ni tinhlamulo timbirhi. Tirhisa x = (-b ± √Δ) / 2a.'
    } else if (q.includes('gaza') || q.includes('ngungunhane') || q.includes('hist') || q.includes('indep')) {
      replyPt =
        'Na História de Moçambique, a resistência do Império de Gaza sob Ngungunhane (séc. XIX) e mais tarde a Luta Armada iniciada em 1964 culminaram na Independência a 25 de Junho de 1975.'
      replyLocal =
        'Matimu ya Mozambiki ma kombisa ku lwa ka Ngungunhane ni ntshunxeko hi 25 Khotavuxika 1975.'
    } else if (q.includes('mia couto') || q.includes('chiziane') || q.includes('craveirinha') || q.includes('liter')) {
      replyPt =
        'A Literatura Moçambicana destaca-se pela fusão entre o português e as línguas bantu, como nos neologismos de Mia Couto em "Terra Sonâmbula" e na crítica social de Paulina Chiziane em "Niketche".'
      replyLocal =
        'Matsalwa ya le Mozambiki ma hlanganisa Xiputukezi ni tindzimi ta le kaya ku fana na Xichangana ni Emakhuwa.'
    } else if (q.includes('newton') || q.includes('física') || q.includes('força')) {
      replyPt =
        'As 3 Leis de Newton explicam o movimento: 1ª Inércia, 2ª F = m·a (Força = massa × aceleração), e 3ª Acção e Reacção (forças iguais em sentidos opostos).'
      replyLocal =
        'Milawu ya Newton yi hlamusela ku famba: Nawu wa vumbirhi i F = m·a (Ntamu = ntikelo × ku hatlisa).'
    }

    setTimeout(() => {
      tutorMessages.value.push({
        id: Date.now() + 1,
        sender: 'ai',
        textPt: replyPt,
        textLocal: replyLocal,
        time: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
      })
    }, 350)
  }

  const filteredContents = computed(() => {
    return contents.value.filter((item) => {
      const matchGrade = selectedGrade.value === 'Todas' || item.grade === selectedGrade.value
      const matchSubject = selectedSubject.value === 'Todas' || item.subject === selectedSubject.value
      return matchGrade && matchSubject
    })
  })

  const recommendedContents = computed(() => {
    return contents.value.filter((c) => c.recommended)
  })

  return {
    selectedLanguage,
    selectedGrade,
    selectedSubject,
    languages,
    grades,
    subjects,
    contents,
    filteredContents,
    recommendedContents,
    libraryItems,
    exercises,
    quizQuestions,
    tutorMessages,
    askTutor,
  }
})

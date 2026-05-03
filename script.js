/**
 * SOLARPRIME - Lógica de Catálogo e Sistemas Solares
 */

const WHATSAPP_NUMBER = "5521998106862";

const products = [
  {
    id: 1,
    name: "Kit Solar Residencial 300 kWh/mês",
    category: "Residencial",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    price: "A partir de R$ 12.900",
    tag: "Mais Vendido",
    shortDesc: "Ideal para residências com conta entre R$ 150 e R$ 250. Elimina até 90% do valor da conta de luz.",
    technicalData: {
      "Economia Mensal Estimada": "R$ 200 – R$ 350",
      "Geração Média": "300 kWh/mês",
      "Área Necessária": "12 m²",
      "Tipo de Inversor": "String Monofásico",
      "Potência do Sistema": "3,3 kWp",
      "Garantia dos Módulos": "25 anos"
    },
    features: ["Instalação completa inclusa", "Homologação junto à distribuidora", "App de monitoramento 24/7", "Retorno do investimento em até 4 anos"]
  },
  {
    id: 2,
    name: "Kit Solar Residencial 500 kWh/mês",
    category: "Residencial",
    image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=800&auto=format&fit=crop",
    price: "A partir de R$ 19.900",
    tag: "Alta Demanda",
    shortDesc: "Para residências com ar-condicionado e alto consumo. Elimina até 95% da conta de energia.",
    technicalData: {
      "Economia Mensal Estimada": "R$ 350 – R$ 550",
      "Geração Média": "500 kWh/mês",
      "Área Necessária": "20 m²",
      "Tipo de Inversor": "String Bifásico",
      "Potência do Sistema": "5,5 kWp",
      "Garantia dos Módulos": "25 anos"
    },
    features: ["Módulos Tier 1 de alta eficiência", "Inversor com monitoramento wi-fi", "Suporte técnico anual gratuito", "Ideal para famílias acima de 4 pessoas"]
  },
  {
    id: 3,
    name: "Sistema Comercial 1.500 kWh/mês",
    category: "Comercial",
    image: "https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?q=80&w=800&auto=format&fit=crop",
    price: "A partir de R$ 42.000",
    tag: "Mais Econômico",
    shortDesc: "Solução para pequenas e médias empresas. Reduza o OPEX da sua operação drasticamente.",
    technicalData: {
      "Economia Mensal Estimada": "R$ 900 – R$ 1.500",
      "Geração Média": "1.500 kWh/mês",
      "Área Necessária": "60 m²",
      "Tipo de Inversor": "String Trifásico",
      "Potência do Sistema": "16,5 kWp",
      "Garantia dos Módulos": "25 anos"
    },
    features: ["Projeto elétrico personalizado", "Adequado para carga trifásica", "Relatório mensal de geração", "Retorno do investimento em até 3 anos"]
  },
  {
    id: 4,
    name: "Sistema Comercial 2.000 kWh/mês",
    category: "Comercial",
    image: "https://images.unsplash.com/photo-1548337138-e87d889cc369?q=80&w=800&auto=format&fit=crop",
    price: "A partir de R$ 58.000",
    tag: null,
    shortDesc: "Para empresas de médio porte com alto consumo. Máxima eficiência e retorno acelerado.",
    technicalData: {
      "Economia Mensal Estimada": "R$ 1.400 – R$ 2.200",
      "Geração Média": "2.000 kWh/mês",
      "Área Necessária": "80 m²",
      "Tipo de Inversor": "String Trifásico Premium",
      "Potência do Sistema": "22 kWp",
      "Garantia dos Módulos": "25 anos"
    },
    features: ["Painéis de alta eficiência (22%+)", "Inversor com gestão de demanda", "Dashboard em tempo real para gestores", "Adequado para ICMS e incentivos fiscais"]
  },
  {
    id: 5,
    name: "Sistema Rural 3.000 kWh/mês",
    category: "Rural",
    image: "images/Sistema Rural 3.000 kWhmês.jpg",
    price: "A partir de R$ 85.000",
    tag: "Agro Solar",
    shortDesc: "Solução para propriedades rurais e agronegócio. Reduza custos de bombeamento e irrigação.",
    technicalData: {
      "Economia Mensal Estimada": "R$ 2.000 – R$ 3.800",
      "Geração Média": "3.000 kWh/mês",
      "Área Necessária": "120 m²",
      "Tipo de Inversor": "String Trifásico + Bombeamento",
      "Potência do Sistema": "33 kWp",
      "Garantia dos Módulos": "25 anos"
    },
    features: ["Estrutura adequada para solo e telhado rural", "Compatível com sistemas de irrigação", "Baixíssima manutenção", "Financiamento via Pronaf e Banco do Brasil"]
  },
  {
    id: 6,
    name: "Sistema Híbrido Solar + Bateria 7 kWp",
    category: "Inteligente",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800&auto=format&fit=crop",
    price: "A partir de R$ 52.000",
    tag: "Mais Completo",
    shortDesc: "A combinação perfeita: gera, armazena e gerencia energia de forma 100% automática e inteligente.",
    technicalData: {
      "Economia Mensal Estimada": "R$ 600 – R$ 1.000",
      "Geração Média": "700 kWh/mês",
      "Armazenamento": "15 kWh (baterias LiFePO4)",
      "Tipo de Inversor": "Híbrido Inteligente",
      "Potência do Sistema": "7 kWp",
      "Garantia do Inversor": "10 anos"
    },
    features: ["Opera com e sem rede elétrica", "Prioriza consumo da bateria no horário de pico", "Compatível com tarifa branca e bandeiras tarifárias", "Painel de controle touchscreen incluso"]
  }
];

// ── Estado Global ────────────────────────────────────────────────
let activeCategory = 'Todos';
let searchTerm = '';

// ── Elementos do DOM ─────────────────────────────────────────────
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-inner-content');

// ── Init ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setupEventListeners();
  if (document.getElementById("calc-conta")) {
    calcularSolar();
  }
});

function setupEventListeners() {
  // Busca (se existir campo no HTML)
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderProducts();
    });
  }

  // Categorias — estilo pill (bg-neutral-900 = ativo)
  const categoryButtons = document.querySelectorAll('.cat-btn');
  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;

      categoryButtons.forEach(b => {
        b.classList.remove('bg-neutral-900', 'text-white', 'shadow-lg');
        b.classList.add('bg-black', 'text-neutral-400', 'border', 'border-neutral-800');
      });
      btn.classList.remove('bg-black', 'text-neutral-400', 'border', 'border-neutral-800');
      btn.classList.add('bg-neutral-900', 'text-white', 'shadow-lg');

      renderProducts();
    });
  });

  // Fechar Modal
  window.onclick = (event) => {
    if (event.target == modal) closeModal();
  };
}

// ── Renderizar Grid ───────────────────────────────────────────────
function renderProducts() {
  const filtered = products.filter(p => {
    const matchesSearch = !searchTerm ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'Todos' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `
            <div class="col-span-full text-center py-20 text-gray-400">
                <p class="text-xl font-bold">Nenhum sistema encontrado.</p>
                <button onclick="clearFilters()" class="mt-4 text-orange-500 underline font-semibold">Limpar filtros</button>
            </div>`;
    return;
  }

  productGrid.innerHTML = filtered.map(p => `
        <div class="bg-black rounded-[32px] p-3 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.07)] hover:shadow-[0_30px_80px_-10px_rgba(8,112,184,0.18)] transition-all duration-500 group cursor-pointer border border-neutral-800" onclick="openModal(${p.id})">
            <div class="h-56 rounded-[24px] overflow-hidden relative">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                ${p.tag ? `<div class="absolute top-3 left-3 bg-neutral-900 text-orange-500 text-[10px] font-bold uppercase px-3 py-1 rounded-full">${p.tag}</div>` : ''}
                <div class="absolute inset-0 bg-neutral-900/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span class="bg-black text-white px-5 py-2 rounded-full font-bold text-xs uppercase shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">Ver Detalhes</span>
                </div>
            </div>
            <div class="p-6">
                <p class="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-2">${p.category}</p>
                <h3 class="text-lg font-bold text-white mb-5 leading-snug group-hover:text-orange-500 transition-colors">${p.name}</h3>
                <div class="flex items-center justify-between border-t border-neutral-900 pt-5">
                    <div>
                        <span class="block text-[9px] uppercase font-black text-slate-300 tracking-widest">Investimento</span>
                        <span class="text-lg font-black text-emerald-600 tracking-tight">${p.price}</span>
                    </div>
                    <div class="w-11 h-11 bg-neutral-900 group-hover:bg-orange-500 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ── Limpar Filtros ────────────────────────────────────────────────
function clearFilters() {
  searchTerm = '';
  activeCategory = 'Todos';
  if (searchInput) searchInput.value = '';

  const categoryButtons = document.querySelectorAll('.cat-btn');
  categoryButtons.forEach(b => {
    b.classList.remove('bg-neutral-900', 'text-white', 'shadow-lg');
    b.classList.add('bg-black', 'text-neutral-400', 'border', 'border-neutral-800');
  });
  if (categoryButtons[0]) {
    categoryButtons[0].classList.remove('bg-black', 'text-neutral-400', 'border', 'border-neutral-800');
    categoryButtons[0].classList.add('bg-neutral-900', 'text-white', 'shadow-lg');
  }
  renderProducts();
}

// ── Modal ─────────────────────────────────────────────────────────
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const technicalRows = Object.entries(p.technicalData).map(([key, value], i) => `
        <tr class="${i % 2 === 0 ? 'bg-neutral-900' : 'bg-black'}">
            <td class="py-3 px-5 font-medium text-gray-500 w-1/2 border-b border-neutral-800 text-sm">${key}</td>
            <td class="py-3 px-5 font-bold text-gray-900 border-b border-neutral-800 text-sm">${value}</td>
        </tr>
    `).join('');

  const featureItems = p.features.map(f => `
        <li class="flex items-start gap-3 text-sm text-gray-700">
            <svg class="text-orange-500 shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            ${f}
        </li>
    `).join('');

  const economiaBadge = p.technicalData["Economia Mensal Estimada"] ? `
        <div class="bg-neutral-900 p-4 rounded-xl mb-3 border border-orange-500/20">
            <span class="block text-[10px] font-bold text-orange-500 uppercase mb-1 tracking-wider">Economia Mensal Estimada</span>
            <span class="font-black text-white text-xl">${p.technicalData["Economia Mensal Estimada"]}</span>
        </div>` : '';

  modalContent.innerHTML = `
        <div class="grid lg:grid-cols-3 gap-10 p-8">
            <div class="lg:col-span-2">
                <div class="bg-neutral-900 rounded-2xl relative overflow-hidden mb-8 h-[300px] md:h-[360px]">
                    ${p.tag ? `<div class="absolute top-4 left-4 z-10 bg-neutral-900 text-orange-500 px-3 py-1 text-xs font-bold uppercase rounded-full">${p.tag}</div>` : ''}
                    <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
                </div>
                <div>
                    <h2 class="text-lg font-black uppercase text-white mb-5 border-b border-neutral-800 pb-2 tracking-tight">Dados Técnicos</h2>
                    <div class="overflow-hidden rounded-xl border border-neutral-800">
                        <table class="w-full text-left"><tbody>${technicalRows}</tbody></table>
                    </div>
                </div>
                <div class="mt-8">
                    <h2 class="text-lg font-black uppercase text-white mb-5 border-b border-neutral-800 pb-2 tracking-tight">O que está incluso</h2>
                    <ul class="grid md:grid-cols-2 gap-3">${featureItems}</ul>
                </div>
            </div>
            <div class="lg:col-span-1">
                <div class="bg-black border border-neutral-800 p-6 rounded-2xl shadow-lg sticky top-8">
                    <span class="text-[10px] font-black text-orange-500 uppercase tracking-widest">${p.category}</span>
                    <h1 class="text-xl font-black text-white mt-1 mb-3 leading-tight">${p.name}</h1>
                    <p class="text-sm text-gray-500 mb-5 leading-relaxed">${p.shortDesc}</p>
                    ${economiaBadge}
                    <div class="bg-neutral-900 p-4 rounded-xl mb-5 border border-neutral-800">
                        <span class="block text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-wider">Investimento</span>
                        <span class="font-black text-white text-xl">${p.price}</span>
                    </div>
                    <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Quero%20uma%20proposta%20para%20o%20${encodeURIComponent(p.name)}." target="_blank"
                       class="w-full bg-orange-500 hover:bg-neutral-800 text-white font-black uppercase py-4 rounded-2xl text-sm transition-all flex items-center justify-center gap-2 mb-4 shadow-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        Gerar Minha Proposta Agora
                    </a>
                    <div class="space-y-2 border-t border-neutral-800 pt-5 mt-2">
                        <div class="flex items-center gap-2 text-xs text-gray-400 font-medium">
                            <svg class="text-orange-500" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            Garantia de fábrica inclusa
                        </div>
                        <div class="flex items-center gap-2 text-xs text-gray-400 font-medium">
                            <svg class="text-orange-500" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z"/></svg>
                            Homologação junto à distribuidora
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

// ── Calculadora Solar ────────────────────────────────────────────
function calcularSolar() {
  const contaInput = document.getElementById("calc-conta");
  if (!contaInput) return;
  
  const contaStr = contaInput.value;
  const conta = parseFloat(contaStr);

  const outPotencia = document.getElementById("res-potencia");
  const outAno = document.getElementById("res-ano");
  const out25Anos = document.getElementById("res-25anos");

  if (!conta || conta <= 0) {
      outPotencia.innerText = "-";
      outAno.innerText = "-";
      out25Anos.innerText = "-";
      return;
  }

  // Tarifa média estimada Brasil (R$/kWh)
  const tarifaMedia = 0.95; 

  // Consumo mensal estimado em kWh
  const consumoMensal = conta / tarifaMedia;
  
  // Fator de geração - Horas de Sol Pleno (HSP) média x dias x perdas = ~115 a 125 kWh gerados por kWp/mês
  let fatorGeracao = 115; // Padrão: Sudeste/Sul
  const estado = document.getElementById("calc-estado").value;
  
  if (estado === 'nordeste') fatorGeracao = 125; // Maior irradiação
  if (estado === 'centro') fatorGeracao = 120;
  
  // Potência do sistema em kWp
  let potenciaKwp = consumoMensal / fatorGeracao;
  
  // Margem de segurança de 10%
  potenciaKwp = potenciaKwp * 1.1; 

  // Economia mensal e anual (considerando a taxa mínima que não zera: aprox 5% a 10% da conta original)
  const economiaMensal = conta * 0.92; // 92% de economia média real
  const economiaAnual = economiaMensal * 12;

  // Projeção de 25 anos com inflação energética média de 8% ao ano
  let economia25Anos = 0;
  let economiaDesseAno = economiaAnual;
  for (let i = 0; i < 25; i++) {
      economia25Anos += economiaDesseAno;
      economiaDesseAno = economiaDesseAno * 1.08; 
  }

  // Formatar saídas
  outPotencia.innerText = potenciaKwp.toFixed(1).replace('.', ',');
  outAno.innerText = economiaAnual.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
  out25Anos.innerText = economia25Anos.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
}

function gerarPropostaWhatsApp() {
  const conta = document.getElementById("calc-conta").value || "0";
  const estadoDropdown = document.getElementById("calc-estado");
  const regiao = estadoDropdown.options[estadoDropdown.selectedIndex].text;
  
  const potencia = document.getElementById("res-potencia").innerText;
  const ecoAno = document.getElementById("res-ano").innerText;
  
  if (potencia === "-") return alert("Por favor, insira um valor válido para a conta de luz.");

  const msg = `Olá! Fiz uma simulação rápida na calculadora do site.%0A%0A💡 Minha conta média: R$ ${conta}%0A🌍 Região: ${regiao}%0A⚡ Sistema sugerido: ${potencia} kWp%0A💰 Economia anual estimada: R$ ${ecoAno}%0A%0AGostaria de receber uma proposta formal detalhada.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
}

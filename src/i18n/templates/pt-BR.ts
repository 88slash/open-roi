import type { TemplateDictionary } from '../types'

const templates: TemplateDictionary = {
  'community-coffee': {
    name: 'Cafeteria de especialidade de bairro',
    tagline: 'Ponto de 30–50 m² combinando salão e apps de delivery',
    unitLabel: 'xícara',
    keywords: ['café', 'cafeteria', 'espresso', 'latte', 'varejo', 'bebidas', 'loja'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~39% obra e mobília, ~33% máquina espresso/moinhos/geladeira, ~28% caução e primeiro estoque',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~46% aluguel, ~42% 1–2 baristas, ~12% luz, condomínio e consumo',
    priceLabel: 'Ticket médio por xícara',
    priceHint: 'Valor líquido médio pago pelo cliente por bebida',
    variableLabel: 'Custo direto por xícara',
    variableHint: 'Grãos, leite/aveia, copo, tampa e sacola (~20%–30% do preço)',
    volumeLabel: 'Xícaras vendidas/mês',
    volumeHint: '~105 xícaras/dia ≈ 3.200/mês; pico da manhã puxa o faturamento',
    typicalPaybackHint: 'Média do setor: 8–14 meses',
    entrepreneurTip:
      'Mantenha o aluguel abaixo de 18% da receita. As taxas do iFood comem margem — leve mais de 60% dos pedidos para o salão e recompra via WhatsApp.',
    customItems: {
      'coffee-pastry': {
        name: 'Venda casada de doces/pães e café em grão',
        note: 'Combos com croissant ou pão de queijo elevam ticket médio e margem',
      },
      'coffee-meituan': {
        name: 'Promoções e anúncios no iFood/delivery',
        note: 'Ative se mais de 50% dos pedidos vierem por aplicativo',
      },
    },
  },
  'milk-tea-shop': {
    name: 'Franquia de bubble tea / chás gelados',
    tagline: 'Quiosque ou loja de 20–35 m² em shopping/faculdade com alto giro',
    unitLabel: 'copo',
    keywords: ['bubble tea', 'chá', 'franquia', 'bebidas', 'shopping', 'alimentação'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~28% taxa e caução de franquia, ~50% obra e maquinário, ~22% estoque inicial e ponto',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~47% aluguel em ponto nobre, ~42% 3 atendentes, ~11% energia e frio',
    priceLabel: 'Preço médio por copo',
    priceHint: 'Valor médio pago por bebida',
    variableLabel: 'Custo direto por copo',
    variableHint: 'Chás, laticínios, toppings e embalagens (~32%–38% do preço)',
    volumeLabel: 'Copos vendidos/mês',
    volumeHint: '~220 copos/dia ≈ 6.600 copos/mês',
    typicalPaybackHint: 'Média do setor: 10–18 meses',
    entrepreneurTip:
      'Clássica armadilha de franquia: fila nos 3 primeiros meses e queda no 4º. Simule o cenário pessimista para garantir fôlego na baixa.',
    customItems: {
      'tea-royalty': {
        name: 'Royalties / fundo de marketing da rede',
        note: 'Várias redes cobram entre 1% e 3% sobre o faturamento bruto',
      },
    },
  },
  'light-food-delivery': {
    name: 'Dark kitchen de saladas e bowls fit',
    tagline: 'Aluguel enxuto só delivery focado no almoço corporativo',
    unitLabel: 'bowl',
    keywords: ['dark kitchen', 'delivery', 'ifood', 'salada', 'marmita fit', 'alimentação'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~38% adequação da cozinha, ~34% geladeiras e forno, ~28% alvarás, caução e insumos',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~38% aluguel dark kitchen, ~52% 2 auxiliares, ~10% energia e gás',
    priceLabel: 'Preço médio por bowl',
    priceHint: 'Valor médio líquido por refeição',
    variableLabel: 'Custo direto por bowl',
    variableHint: 'Proteína, vegetais, molho e embalagem térmica (~30%–35% do preço)',
    volumeLabel: 'Bowls vendidos/mês',
    volumeHint: '~70 pedidos/dia ≈ 2.100/mês (70% almoços em dias úteis)',
    typicalPaybackHint: 'Média do setor: 4–8 meses',
    entrepreneurTip:
      'Taxas do iFood, cupons e anúncios somam fácil 25%–30%. Segure o CMV + embalagem abaixo de 35% para sobrar lucro real.',
  },
  'private-bakery': {
    name: 'Confeitaria artesanal sob encomenda',
    tagline: 'Ateliê com pedidos pelo Instagram e desperdício quase zero',
    unitLabel: 'pedido',
    keywords: ['confeitaria', 'bolo', 'doces', 'encomenda', 'instagram', 'ateliê'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~60% fornos, batedeira e freezer, ~27% espaço e caução, ~13% formas e insumos',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~49% aluguel do ateliê, ~39% 1 ajudante meio período, ~12% luz e água',
    priceLabel: 'Ticket médio por pedido',
    priceHint: 'Valor médio por bolo ou caixa personalizada',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Creme fresco, manteiga, frutas, caixa presente e parte da entrega',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '~5 bolos personalizados/dia ≈ 155 pedidos/mês',
    typicalPaybackHint: 'Média do setor: 5–9 meses',
    entrepreneurTip:
      'Margem excelente, mas esbarra rápido no limite físico de produção. Configure o teto mensal de capacidade nos ajustes avançados.',
  },
  'craft-bistro': {
    name: 'Bar artesanal / Bistrô de bairro',
    tagline: 'Ambiente noturno com chope artesanal e petiscos de alta margem',
    unitLabel: 'cliente',
    keywords: ['bar', 'cervejaria', 'bistrô', 'chope', 'noite', 'restaurante'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~58% reforma, bar e luz, ~18% torneiras e câmara fria, ~24% caução e estoque inicial',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~43% aluguel, ~45% bartender e cozinha, ~12% contas e música ao vivo',
    priceLabel: 'Ticket médio por cliente',
    priceHint: 'Gasto médio por pessoa atendida',
    variableLabel: 'Custo direto por cliente',
    variableHint: 'Chope, destilados, porções e perdas (~28%–32% do ticket)',
    volumeLabel: 'Clientes/mês',
    volumeHint: '~35 pessoas/dia (com fins de semana cheios) ≈ 1.050/mês',
    typicalPaybackHint: 'Média do setor: 10–16 meses',
    entrepreneurTip:
      'Bares ficam vazios de terça a quinta e lotam no fim de semana. Eventos temáticos e clientes fiéis levantam a média e aceleram o payback.',
  },
  'noodle-fast-food': {
    name: 'Lámen / Restaurante fast-casual',
    tagline: 'Refeição de alta recorrência com picos no almoço e jantar',
    unitLabel: 'tigela',
    keywords: ['lámen', 'restaurante', 'fast casual', 'almoço', 'comida', 'loja'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~45% obra e exaustão, ~23% cozinha e salão, ~32% luvas/caução e estoque inicial',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~44% aluguel de rua, ~47% equipe de 3 pessoas, ~9% gás e contas',
    priceLabel: 'Preço médio por tigela',
    priceHint: 'Valor médio pago por prato servido',
    variableLabel: 'Custo direto por tigela',
    variableHint: 'Proteína, caldo, massa e acompanhamentos (~35% do preço)',
    volumeLabel: 'Pratos vendidos/mês',
    volumeHint: '~120 pratos/dia ≈ 3.600/mês',
    typicalPaybackHint: 'Média do setor: 7–12 meses',
    entrepreneurTip:
      'Alimentação exige suor diário: sempre coloque o seu próprio pró-labore nos custos fixos para enxergar o lucro verdadeiro.',
  },
  'douyin-live-ecom': {
    name: 'TikTok Shop / Live commerce',
    tagline: 'Tráfego pago + vídeos curtos orgânicos vendendo em live',
    unitLabel: 'pedido',
    keywords: ['tiktok shop', 'live', 'tráfego pago', 'ecommerce', 'vídeo curto'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~28% iluminação, câmera e cenário, ~72% caução e primeiro estoque',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~79% fixo de apresentador/gestor de tráfego, ~21% estúdio e internet',
    priceLabel: 'Ticket médio por pedido',
    priceHint: 'Valor médio pago por pedido faturado',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Produto + frete + embalagem (devoluções também geram custo de frete)',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '~93 pedidos/dia ≈ 2.800 pedidos/mês',
    typicalPaybackHint: 'Média do setor: 3–7 meses',
    entrepreneurTip:
      'Os maiores vilões da live são taxa de devolução e gasto em mídia. Produtos comuns costumam precisar de ROAS acima de 3,5x para sobrar caixa.',
    customItems: {
      'dy-commission': {
        name: 'Comissão de apresentador / afiliado',
        note: 'Em geral 2%–5% para host interno (mais alto p/ afiliados)',
      },
    },
  },
  'xhs-buyer-brand': {
    name: 'Marca autoral no Instagram / Pinterest',
    tagline: 'Estética forte + conteúdo desejável com margem alta',
    unitLabel: 'pedido',
    keywords: ['instagram', 'pinterest', 'boutique', 'acessórios', 'moda', 'ecommerce'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~64% amostras e lote inicial, ~18% cenário de fotos, ~18% plataforma e taxas',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Pequeno estúdio + apoio de atendimento/edição + ferramentas SaaS',
    priceLabel: 'Ticket médio',
    priceHint: 'Valor líquido médio por pedido',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Produto + embalagem caprichada + envio (~25%–35% do ticket)',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '~16 pedidos/dia ≈ 480 pedidos/mês',
    typicalPaybackHint: 'Média do setor: 3–6 meses',
    entrepreneurTip:
      'Quem compra por estética valoriza confiança e experiência. Segure margem bruta acima de 65% — mesmo 15 pedidos/dia já sustentam ótimo lucro.',
  },
  'pdd-taobao-store': {
    name: 'Loja de alto giro (Mercado Livre / Shopee)',
    tagline: 'Compra direta de fábrica com ads internos e máxima rotação',
    unitLabel: 'pedido',
    keywords: ['mercado livre', 'shopee', 'amazon', 'marketplace', 'ecommerce', 'giro'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~75% estoque inicial e reposição, ~25% fotos profissionais e estrutura',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Espaço de expedição + 1 assistente de operação/SAC',
    priceLabel: 'Ticket médio',
    priceHint: 'Valor médio por pedido entregue',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Custo de fábrica + etiqueta/envio + provisão de devolução (~45%–55%)',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '~115 pedidos/dia ≈ 3.500 pedidos/mês',
    typicalPaybackHint: 'Média do setor: 3–6 meses',
    entrepreneurTip:
      'Marketplace é jogo de margem líquida × giro. Não se iluda com faturamento bruto — cortar 5%–8% no preço pode zerar seu lucro.',
  },
  'crossborder-amazon': {
    name: 'Amazon FBA / Cross-border global',
    tagline: 'Receita em dólar/euro com importação marítima e estoque FBA',
    unitLabel: 'pedido',
    keywords: ['amazon fba', 'cross-border', 'importação', 'tiktok shop', 'ecommerce'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~68% lote fábrica + frete marítimo FBA, ~18% marca/fotos/homologação, ~14% reserva',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Operação + ferramentas SaaS de pesquisa/ERP + armazenagem mensal',
    priceLabel: 'Ticket médio',
    priceHint: 'Preço líquido médio por pedido',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Custo posto + frete internacional + tarifa FBA (~30%–40% do preço)',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '~28 pedidos/dia ≈ 850 pedidos/mês',
    typicalPaybackHint: 'Média do setor: 6–12 meses',
    entrepreneurTip:
      'Operações FBA costumam dar lucro no papel enquanto o caixa fica preso no navio. Dimensione o capital de giro com folga.',
  },
  'dtc-shopify': {
    name: 'Loja própria DTC (Shopify / Nuvemshop)',
    tagline: 'Tráfego pago Meta/Google + recompra por e-mail e WhatsApp',
    unitLabel: 'pedido',
    keywords: ['shopify', 'nuvemshop', 'dtc', 'meta ads', 'google ads', 'ecommerce'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~33% branding e fotos, ~50% estoque inicial, ~17% testes de anúncio',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Assinatura Shopify/Klaviyo/apps + criação e operação',
    priceLabel: 'Ticket médio',
    priceHint: 'Valor líquido médio por pedido no checkout',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Produto + envio direto + embalagem da marca',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '~14 pedidos/dia ≈ 420 pedidos/mês',
    typicalPaybackHint: 'Média do setor: 5–10 meses',
    entrepreneurTip:
      'A primeira compra quase empata com o CPA do anúncio. O lucro de verdade nasce na recompra via e-mail/CRM e WhatsApp.',
  },
  'private-group-buying': {
    name: 'Compra coletiva de bairro / Hortifrúti',
    tagline: 'Pré-venda no grupo de WhatsApp: recebe antes e compra sob demanda',
    unitLabel: 'pedido',
    keywords: ['whatsapp', 'compra coletiva', 'hortifrúti', 'orgânicos', 'bairro'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~42% freezer/carrinho de retirada, ~58% degustações e divulgação local',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Ponto de retirada, combustível e app de lista de pedidos',
    priceLabel: 'Ticket médio',
    priceHint: 'Valor médio por cesta ou pedido',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Compra no produtor/ceasa + reserva de perdas (~60%–70% do preço)',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '~20+ pedidos/dia ≈ 650 pedidos/mês',
    typicalPaybackHint: 'Média do setor: 1–3 meses',
    entrepreneurTip:
      'Confiança e reposição imediata de itens estragados são seu diferencial. Com boca a boca forte, o custo de anúncio vai quase a zero.',
  },
  'ai-wrapper-saas': {
    name: 'App ou agente de IA por assinatura',
    tagline: 'Produto indie/enxuto com recorrência mensal e custo de tokens',
    unitLabel: 'usuário',
    keywords: ['ia', 'ai', 'saas', 'agente', 'assinatura', 'indie', 'software', 'startup'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Domínio, design, abertura de empresa e material de lançamento (sem contar suas horas)',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Servidores cloud, banco de dados, monitoramento e ferramentas dev',
    priceLabel: 'Mensalidade (ARPU)',
    priceHint: 'Valor médio pago por assinante ativo/mês',
    variableLabel: 'Custo de IA / API por usuário',
    variableHint: 'Tokens LLM, geração de imagem/áudio (~5%–15% do ARPU)',
    volumeLabel: 'Novos assinantes/mês',
    volumeHint: '95 novos pagantes/mês após o lançamento (base acumula MRR)',
    typicalPaybackHint: 'Média do setor: 2–6 meses',
    entrepreneurTip:
      'Cuidado com usuários pesados estourando tokens em plano ilimitado e churn mensal >12%. Cobre por faixa de uso/créditos.',
    customItems: {
      'ai-annual-pack': {
        name: 'Pacotes extras de créditos e planos B2B',
        note: 'Upsell para quem consome mais volume ou contas de equipe',
      },
    },
  },
  'b2b-vertical-saas': {
    name: 'SaaS B2B de nicho vertical',
    tagline: 'Software para PMEs com ticket alto, churn baixo e MRR crescente',
    unitLabel: 'empresa',
    keywords: ['b2b', 'saas', 'erp', 'crm', 'pme', 'software', 'mrr'],
    initialLabel: 'Investimento inicial',
    initialHint:
      '3–4 meses de folha do MVP, jurídico e design inicial',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Time enxuto de dev/produto/CS e infraestrutura base na nuvem',
    priceLabel: 'Mensalidade por empresa',
    priceHint: 'MRR médio cobrado por cliente ativo',
    variableLabel: 'Nuvem e suporte por empresa',
    variableHint: 'Armazenamento, tráfego e implantação rateada por cliente',
    volumeLabel: 'Novas empresas/mês',
    volumeHint: '26 novas contas/mês (~96,5% de retenção mensal)',
    typicalPaybackHint: 'Média do setor: 12–18 meses',
    entrepreneurTip:
      'O caixa aperta no início, mas mantendo o churn abaixo de 3%/mês e LTV/CAC > 3,0x o lucro explode no ano 2.',
  },
  'indie-ios-app': {
    name: 'App pago independente (iOS / macOS)',
    tagline: 'Desenvolvimento solo aproveitando taxa reduzida de 15% na App Store',
    unitLabel: 'assinatura',
    keywords: ['ios', 'macos', 'app store', 'indie', 'app', 'assinatura'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Conta Apple Developer, design, screenshots ASO e divulgação inicial',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Supabase / Cloudflare / RevenueCat e rateio de aparelhos de teste',
    priceLabel: 'Ticket mensal médio',
    priceHint: 'Valor mensal equivalente (considerando planos anuais)',
    variableLabel: 'Custo sync/push por usuário',
    variableHint: 'Em apps utilitários o custo marginal é mínimo (<3% do ARPU)',
    volumeLabel: 'Novas assinaturas/mês',
    volumeHint: '260 novas assinaturas/mês via ASO e redes',
    typicalPaybackHint: 'Média do setor: 1–4 meses',
    entrepreneurTip:
      'Aplique ao programa Small Business da Apple (15% em vez de 30%). O plano anual antecipa caixa, mas separe ~3% para reembolsos.',
  },
  'browser-extension': {
    name: 'Extensão do Chrome / Micro-SaaS',
    tagline: 'Tráfego orgânico da loja do Chrome com altíssima margem solo',
    unitLabel: 'membro',
    keywords: ['chrome', 'extensão', 'navegador', 'micro-saas', 'produtividade', 'indie'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Domínio, landing page e ativação de Stripe / Lemon Squeezy',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'API leve e serviço de e-mail transacional',
    priceLabel: 'Mensalidade Pro',
    priceHint: 'Valor mensal por assinante pago',
    variableLabel: 'Custo mensal por membro',
    variableHint: 'API, servidor e suporte enxuto',
    volumeLabel: 'Novos assinantes Pro/mês',
    volumeHint: '110 upgrades/mês via busca orgânica na loja',
    typicalPaybackHint: 'Média do setor: 1–3 meses',
    entrepreneurTip:
      'Resolva uma dor diária bem específica. Manter nota acima de 4,8 estrelas gera aquisição orgânica quase de graça.',
  },
  'wechat-miniprogram': {
    name: 'Web app utilitário / Mini-app',
    tagline: 'Ferramenta viral monetizada com anúncios + versão Pro',
    unitLabel: 'compra',
    keywords: ['web app', 'mini-app', 'utilitário', 'anúncios', 'freemium', 'indie'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Validação, UI e primeira onda de divulgação em comunidades',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Hospedagem serverless, storage e CDN',
    priceLabel: 'Preço médio por compra',
    priceHint: 'Pacote único sem anúncios ou recursos extras',
    variableLabel: 'Custo direto por compra',
    variableHint: 'Taxas de gateway e custo marginal de servidor/API',
    volumeLabel: 'Compras/mês',
    volumeHint: '450 pacotes Pro/mês vendidos',
    typicalPaybackHint: 'Média do setor: 2–4 meses',
    entrepreneurTip:
      'Anúncios premiados para usuários grátis somados ao upgrade Pro na web aumentam bastante a receita por usuário.',
    customItems: {
      'mp-ad-rev': {
        name: 'Receita de anúncios premiados',
        note: 'Caixa recorrente vindo dos usuários gratuitos',
      },
    },
  },
  'digital-templates-store': {
    name: 'Templates digitais / UI kits / E-books',
    tagline: 'Crie uma vez e venda infinito via Hotmart, Gumroad ou Notion',
    unitLabel: 'cópia',
    keywords: ['templates', 'notion', 'ui kit', 'gumroad', 'hotmart', 'ebook', 'produto digital'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Domínio, página de vendas, vídeo demo e tráfego inicial',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Hospedagem estática, checkout e ferramenta de e-mail',
    priceLabel: 'Preço por cópia',
    priceHint: 'Valor líquido médio por download/licença',
    variableLabel: 'Custo direto por cópia',
    variableHint: 'Custo marginal quase zero — apenas suporte básico e banda',
    volumeLabel: 'Cópias vendidas/mês',
    volumeHint: '~3 vendas/dia ≈ 90 cópias/mês',
    typicalPaybackHint: 'Média do setor: <1 mês',
    entrepreneurTip:
      'Preço baixo demais passa ar amador. Capriche em uma demonstração interativa — o preview vende sozinho.',
  },
  'xhs-kol-creator': {
    name: 'Criador de nicho (Instagram / TikTok)',
    tagline: 'Domine um nicho (casa, tech, carreira) e fature com publis',
    unitLabel: 'publi',
    keywords: ['criador', 'influenciador', 'instagram', 'tiktok', 'publi', 'ugc'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~83% câmera/luz/microfone, ~17% impulsionamento para testar conteúdo',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Apps de edição, ferramentas de pauta e itens para gravar',
    priceLabel: 'Cachê médio por publi',
    priceHint: 'Valor bruto médio por post ou reels patrocinado',
    variableLabel: 'Produção / edição por publi',
    variableHint: 'Freelancer de edição ou cenários/props pontuais',
    volumeLabel: 'Publis por mês',
    volumeHint: '8 campanhas/mês após 3–4 meses ganhando tração (~10% taxa)',
    typicalPaybackHint: 'Média do setor: 3–5 meses',
    entrepreneurTip:
      'Nos primeiros 3 meses quase não fecham marcas; evite publis ruins que queimem a confiança da audiência. Fique abaixo de 30% do feed.',
  },
  'bilibili-youtube-creator': {
    name: 'Canal do YouTube (vídeo longo)',
    tagline: 'Conteúdo denso unindo AdSense e patrocínios de marcas',
    unitLabel: 'patrocínio',
    keywords: ['youtube', 'vídeo', 'criador', 'adsense', 'publi', 'mídia'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Câmera mirrorless, lente, áudio, PC de edição e cenário',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Estúdio, editor freela e banco de trilhas licenciadas',
    priceLabel: 'Cachê médio por inserção',
    priceHint: 'Valor bruto por publipost integrado ao vídeo',
    variableLabel: 'Edição e itens de review',
    variableHint: 'Edição terceirizada, thumbs e compras para teste',
    volumeLabel: 'Vídeos patrocinados/mês',
    volumeHint: '6–8 vídeos/mês sendo 4 com patrocínio',
    typicalPaybackHint: 'Média do setor: 5–9 meses',
    entrepreneurTip:
      'Vídeo longo gera juros compostos: vídeos antigos continuam pagando AdSense. Canais em inglês pagam RPM 5x–10x maior.',
    customItems: {
      'yt-adsense': {
        name: 'Receita de AdSense / anúncios',
        note: 'Gera receita contínua a partir do mês 4',
      },
    },
  },
  'knowledge-ip-short-video': {
    name: 'Funil de vídeo curto (Reels / TikTok)',
    tagline: 'Vídeos de autoridade levando para produtos de ticket médio/alto',
    unitLabel: 'venda',
    keywords: ['reels', 'tiktok', 'marca pessoal', 'funil', 'infoproduto', 'criador'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~40% teleprompter/luz/áudio, ~60% gravação e ferramentas de funil/CRM',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~81% editor e assistente comercial, ~19% testes de tráfego',
    priceLabel: 'Ticket médio da oferta',
    priceHint: 'Valor líquido cobrado por curso ou mentoria',
    variableLabel: 'Custo direto por venda',
    variableHint: 'Onboarding, materiais ou suporte por aluno/cliente',
    volumeLabel: 'Vendas/mês',
    volumeHint: '60 fechamentos/mês via Direct, WhatsApp ou lives',
    typicalPaybackHint: 'Média do setor: 2–4 meses',
    entrepreneurTip:
      '10 mil seguidores qualificados vendem mais que 500 mil curiosos. Acompanhe leads gerados por vídeo e taxa de conversão no Direct.',
  },
  'paid-community-newsletter': {
    name: 'Newsletter / Comunidade paga (Hotmart/Substack)',
    tagline: 'Análises profundas e networking com renovação anual previsível',
    unitLabel: 'membro',
    keywords: ['substack', 'hotmart', 'comunidade', 'newsletter', 'assinatura', 'membros'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Curadoria inicial, identidade visual e ações de lançamento',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Ferramentas de disparo, fontes de dados e moderação parcial',
    priceLabel: 'Mensalidade equivalente',
    priceHint: 'Valor médio mensal por membro (plano anual ÷ 12)',
    variableLabel: 'Custo por membro',
    variableHint: 'Plataforma e atendimento leve ao assinante',
    volumeLabel: 'Novos membros/mês',
    volumeHint: '120 novos pagantes/mês vindos do conteúdo gratuito',
    typicalPaybackHint: 'Média do setor: 1–2 meses',
    entrepreneurTip:
      'O segredo é a renovação no ano 2: entregar conteúdo difícil de achar e conexões reais vale muito mais que lançamento apelativo.',
  },
  'podcast-sponsor': {
    name: 'Podcast com patrocínio de marcas',
    tagline: 'Público fiel e qualificado monetizado com leitura dedicada',
    unitLabel: 'episódio',
    keywords: ['podcast', 'spotify', 'áudio', 'patrocínio', 'mídia'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Dois microfones profissionais, interface de áudio e tratamento acústico',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Edição terceirizada, hospedagem e artes dos episódios',
    priceLabel: 'Cachê por episódio patrocinado',
    priceHint: 'Valor bruto por inserção no episódio',
    variableLabel: 'Edição fina e logística',
    variableHint: 'Pós-produção e custos de convidados',
    volumeLabel: 'Episódios patrocinados/mês',
    volumeHint: '2–3 episódios pagos/mês após 6 meses de audiência',
    typicalPaybackHint: 'Média do setor: 7–11 meses',
    entrepreneurTip:
      'Demora mais a decolar, mas constrói autoridade absurda — ótimo alavancador para consultoria B2B ou eventos próprios.',
  },
  'online-bootcamp': {
    name: 'Curso gravado / Turma online ao vivo',
    tagline: 'Aulas gravadas + tira-dúvidas + feedback com alto efeito escala',
    unitLabel: 'aluno',
    keywords: ['curso', 'hotmart', 'kiwify', 'educação', 'infoproduto', 'turma'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Roteiro do curso, equipamento de gravação e configuração na Hotmart/Kiwify',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Monitoria/suporte de alunos e ferramentas de aula ao vivo',
    priceLabel: 'Preço por aluno',
    priceHint: 'Valor líquido recebido por matrícula',
    variableLabel: 'Custo direto por aluno',
    variableHint: 'Correção de projetos, apostilas e bônus/suporte',
    volumeLabel: 'Matrículas/mês',
    volumeHint: '35 alunos por turma mensal',
    typicalPaybackHint: 'Média do setor: 2–4 meses',
    entrepreneurTip:
      'Taxa de conclusão e estudos de caso são seu fosso defensivo — boa reputação derruba o tráfego pago de 25% para menos de 8%.',
  },
  'one-on-one-consulting': {
    name: 'Consultoria 1:1 / Mentoria individual',
    tagline: 'Zero estoque e ticket alto vendendo sua experiência direta',
    unitLabel: 'cliente',
    keywords: ['consultoria', 'mentoria', 'coach', 'assessor', '1:1'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Site/portfólio, agenda de vídeo e divulgação inicial',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Softwares de produtividade, pesquisas e cafés/reuniões',
    priceLabel: 'Valor por cliente',
    priceHint: 'Ticket médio do pacote de mentoria/consultoria',
    variableLabel: 'Custo direto por cliente',
    variableHint: 'Materiais, apoio pontual ou deslocamento',
    volumeLabel: 'Clientes/mês',
    volumeHint: '10 clientes ativos por mês',
    typicalPaybackHint: 'Média do setor: <1 mês',
    entrepreneurTip:
      'Risco quase zero e margem acima de 80%, mas limitado pela sua agenda. Quando lotar, empacote em mentoria em grupo.',
  },
  'offline-study-room': {
    name: 'Sala de estudos 24h autônoma',
    tagline: 'Acesso por app/fechadura smart com baixo custo de equipe',
    unitLabel: 'assinante',
    keywords: ['estudo', 'coworking', '24h', 'autoatendimento', 'concurso', 'local'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~67% divisórias acústicas e 50 baias, ~15% fechadura/câmeras, ~18% caução',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~71% aluguel, ~29% limpeza parcial, ar-condicionado e internet',
    priceLabel: 'Mensalidade equivalente',
    priceHint: 'Preço médio mensal (misto de plano mensal e trimestral)',
    variableLabel: 'Consumo por assinante',
    variableHint: 'Energia, café, limpeza e desgaste por pessoa',
    volumeLabel: 'Novos planos/mês',
    volumeHint: '38 novos planos/mês em época de prova; ~100 ativos com renovação',
    typicalPaybackHint: 'Média do setor: 10–16 meses',
    entrepreneurTip:
      'O ponto decide tudo (perto de faculdades, metrô ou polos de concurso) — reserve caixa para a queda logo após grandes provas.',
  },
  'kids-stem-studio': {
    name: 'Escola infantil de programação / artes',
    tagline: 'Ensino complementar com pacotes antecipados e ótima previsibilidade',
    unitLabel: 'aluno',
    keywords: ['infantil', 'programação', 'robótica', 'artes', 'escola', 'educação'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~53% reforma segura das salas, ~26% notebooks/kits, ~21% caução e captação',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~39% aluguel, ~54% 2 professores fixos, ~7% contas',
    priceLabel: 'Receita mensal por aluno',
    priceHint: 'Valor efetivamente reconhecido por mês de aula',
    variableLabel: 'Materiais e bônus docente',
    variableHint: 'Kits consumíveis e comissão por hora-aula',
    volumeLabel: 'Novos alunos/mês',
    volumeHint: '18 matrículas/mês escalando até 100+ ativos',
    typicalPaybackHint: 'Média do setor: 9–14 meses',
    entrepreneurTip:
      'Não misture caixa antecipado com receita ganha: o lucro só é real quando a aula acontece e os pais renovam o semestre.',
  },
  'ai-skill-training': {
    name: 'Treinamento prático de IA para equipes',
    tagline: 'Oficinas aplicadas de produtividade com IA para carreira e empresas',
    unitLabel: 'vaga',
    keywords: ['ia', 'treinamento', 'workshop', 'empresas', 'carreira', 'educação'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Cases práticos, ambiente de demonstração, landing page e primeiros anúncios',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Apoio comercial/monitoria + licenças demo de IA',
    priceLabel: 'Preço por vaga',
    priceHint: 'Ticket líquido médio por participante',
    variableLabel: 'Custo direto por vaga',
    variableHint: 'Créditos de lab, apostilas e suporte por aluno',
    volumeLabel: 'Vagas vendidas/mês',
    volumeHint: '28 vagas/mês (feche treinamentos in-company para escalar)',
    typicalPaybackHint: 'Média do setor: 2–3 meses',
    entrepreneurTip:
      'Entregue templates prontos e cases reais de economia de tempo — indicações passam fácil de 35%.',
    customItems: {
      'ai-corp-training': {
        name: 'Treinamento corporativo B2B in-company',
        note: 'Apenas 1 turma empresarial por mês turbina o lucro',
      },
    },
  },
  'nail-lash-studio': {
    name: 'Estúdio de unhas, cílios e beleza',
    tagline: 'Espaço compacto boutique com margem acima de 85% e alta recompra',
    unitLabel: 'cliente',
    keywords: ['unhas', 'cílios', 'beleza', 'estúdio', 'salão', 'local'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~45% decoração boutique, ~33% mesas/cabines/esmaltes, ~22% caução',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~48% aluguel, ~43% base de 1 profissional, ~9% contas',
    priceLabel: 'Ticket médio por atendimento',
    priceHint: 'Valor médio pago por visita',
    variableLabel: 'Materiais por atendimento',
    variableHint: 'Gel, pedrarias, descartáveis e remoção (<15% do ticket)',
    volumeLabel: 'Atendimentos/mês',
    volumeHint: '2 profissionais atendendo 6–7 clientes/dia ≈ 190/mês',
    typicalPaybackHint: 'Média do setor: 3–6 meses',
    entrepreneurTip:
      'Atraia a primeira visita pelo Google/Instagram e fidelize o agendamento direto pelo WhatsApp para fugir de taxas de plataforma.',
  },
  'pet-grooming-hotel': {
    name: 'Pet shop, banho & tosa e hospedagem',
    tagline: 'Banho atrai cliente; hospedagem e ração garantem a margem',
    unitLabel: 'banho',
    keywords: ['pet', 'banho e tosa', 'cachorro', 'gato', 'hospedagem', 'local'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~52% obra impermeável e gatil, ~26% banheiras/sopradores, ~22% estoque inicial',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~49% aluguel, ~44% 1–2 tosadores, ~7% água e higiene',
    priceLabel: 'Ticket médio do banho/tosa',
    priceHint: 'Valor médio cobrado por atendimento',
    variableLabel: 'Custo direto por banho',
    variableHint: 'Shampoo, lâminas, toalhas e comissão variável',
    volumeLabel: 'Banhos/mês',
    volumeHint: '~12 pets/dia ≈ 360 atendimentos/mês',
    typicalPaybackHint: 'Média do setor: 7–11 meses',
    entrepreneurTip:
      'Só banho limita o teto de faturamento. Venda ração/petiscos e hospedagem em feriados — só a alta temporada gera até 30% do lucro do ano.',
    customItems: {
      'pet-food-boarding': {
        name: 'Lucro com hospedagem e venda de ração',
        note: 'Adicional de margem alta em feriados e recorrência mensal',
      },
    },
  },
  'self-service-billiards': {
    name: 'Bilhar / Lounge 24h autoatendimento',
    tagline: 'Destravamento via app e luz automática rodando quase sem equipe',
    unitLabel: 'partida',
    keywords: ['bilhar', 'sinuca', '24h', 'autoatendimento', 'lounge', 'local'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~58% 6–8 mesas/salas e obra, ~27% mesas e automação, ~15% caução',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~71% aluguel, ~19% limpeza/rondinha parcial, ~10% internet e condomínio',
    priceLabel: 'Ticket médio por reserva (2–3h)',
    priceHint: 'Valor médio por turno alugado',
    variableLabel: 'Energia e reposição por turno',
    variableHint: 'Ar-condicionado, giz e consumo básico por reserva',
    volumeLabel: 'Reservas/mês',
    volumeHint: '8 mesas/salas com 26 jogos/dia ≈ 780 reservas/mês',
    typicalPaybackHint: 'Média do setor: 9–14 meses',
    entrepreneurTip:
      'Mapeie concorrentes e preço/hora num raio de 3 km antes de alugar. Uma geladeira inteligente de bebidas rende margem extra sem esforço.',
    customItems: {
      'billiards-vending': {
        name: 'Receita líquida de geladeira/snacks autônoma',
      },
    },
  },
  'boutique-fitness-studio': {
    name: 'Estúdio de pilates / personal trainer',
    tagline: 'Pacotes de aulas personalizadas com alta receita por m²',
    unitLabel: 'aula',
    keywords: ['academia', 'pilates', 'personal', 'yoga', 'estúdio', 'local'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~49% espaço de ~100 m² e vestiários, ~35% aparelhos/reformers, ~16% caução',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~54% aluguel, ~38% fixo de instrutores, ~8% contas e limpeza',
    priceLabel: 'Valor médio por aula',
    priceHint: 'Receita reconhecida por sessão dada',
    variableLabel: 'Repasse ao professor/aula',
    variableHint: 'Comissão variável por aula + lavanderia e água',
    volumeLabel: 'Aulas dadas/mês',
    volumeHint: '2–3 professores somando 7 aulas/dia ≈ 210 aulas/mês',
    typicalPaybackHint: 'Média do setor: 8–13 meses',
    entrepreneurTip:
      'A conta fecha em aulas por professor e taxa de renovação. Não comece com espaço grande demais carregando aluguel pesado.',
  },
  'car-detailing-wrap': {
    name: 'Estética automotiva / PPF e envelopamento',
    tagline: 'Lavagem traz confiança; vitrificação e PPF trazem o lucro real',
    unitLabel: 'carro',
    keywords: ['estética automotiva', 'lavagem', 'ppf', 'envelopamento', 'insulfilm', 'local'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~54% box fechado e drenagem, ~29% lavadoras/LED/película inicial, ~17% caução',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~48% aluguel, ~45% fixo de 3 técnicos, ~7% contas',
    priceLabel: 'Ticket misto por veículo',
    priceHint: 'Média entre lavagens técnicas e serviços de alto valor (PPF)',
    variableLabel: 'Insumos e comissão técnica',
    variableHint: 'Películas, produtos químicos e repasse por carro',
    volumeLabel: 'Veículos/mês',
    volumeHint: 'Lavagens diárias + 8–12 projetos grandes de PPF/película',
    typicalPaybackHint: 'Média do setor: 8–14 meses',
    entrepreneurTip:
      'Só lavagem mal paga o aluguel. Use o serviço rápido como porta de entrada para vitrificação, película e PPF completo.',
  },
  'home-cleaning-organizing': {
    name: 'Equipe de limpeza e personal organizer',
    tagline: 'Serviço agendado em domicílio: baixíssimo custo inicial e payback veloz',
    unitLabel: 'diária',
    keywords: ['limpeza', 'diarista', 'personal organizer', 'domicílio', 'local'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~56% extratora/aspiradores/vapor, ~44% uniformes, seguro e divulgação local',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Pequeno depósito, coordenação e anúncios locais',
    priceLabel: 'Preço médio por serviço',
    priceHint: 'Valor médio em faxina detalhada, pós-obra e organização',
    variableLabel: 'Custo direto por serviço',
    variableHint: 'Repasse à equipe + produtos ecológicos e transporte (~50%–60%)',
    volumeLabel: 'Serviços/mês',
    volumeHint: 'Time de 3–4 pessoas realizando ~110 atendimentos/mês',
    typicalPaybackHint: 'Média do setor: 2–3 meses',
    entrepreneurTip:
      'A mina de ouro é a recorrência quinzenal ou semanal: feche 30 residências fixas e seu caixa mensal vira rocha.',
  },
  'design-brand-studio': {
    name: 'Estúdio independente de branding e UI',
    tagline: 'Time enxuto de 1–3 pessoas entregando marcas, sites e interfaces',
    unitLabel: 'projeto',
    keywords: ['design', 'branding', 'ui/ux', 'agência', 'figma', 'b2b'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~71% máquinas e monitores calibrados, ~29% CNPJ e portfólio',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Estúdio compartilhado + designer parceiro + Adobe/Figma',
    priceLabel: 'Valor médio do projeto',
    priceHint: 'Contrato médio fechado por cliente',
    variableLabel: 'Freelas / fontes / protótipos',
    variableHint: 'Ilustração, licenças de fonte ou amostras externas',
    volumeLabel: 'Projetos entregues/mês',
    volumeHint: '~2,8 projetos finalizados por mês',
    typicalPaybackHint: 'Média do setor: 2–4 meses',
    entrepreneurTip:
      'Alterações sem limite derrubam a margem. Trabalhe com marcos 50/30/20 e defina no contrato quantas rodadas de ajuste estão inclusas.',
  },
  'software-dev-agency': {
    name: 'Software house / Agência de apps sob medida',
    tagline: 'Equipe ágil de 3–5 devs entregando MVPs e projetos digitais',
    unitLabel: 'projeto',
    keywords: ['software house', 'desenvolvimento', 'app', 'mvp', 'agência', 'b2b'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Caução de sala, notebooks de dev e abertura da empresa',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Folha de 3 devs/PM, encargos e escritório',
    priceLabel: 'Ticket médio por projeto',
    priceHint: 'Valor médio fechado por entrega',
    variableLabel: 'Indicação, QA e cloud temporário',
    variableHint: 'Comissões de parceiros, testes externos e ambientes de staging',
    volumeLabel: 'Projetos entregues/mês',
    volumeHint: '~2,2 entregas médias por mês',
    typicalPaybackHint: 'Média do setor: 3–6 meses',
    entrepreneurTip:
      'Reaproveite boilerplate e IA para encurtar horas de código — e transforme clientes entregues em contratos mensais de manutenção.',
    customItems: {
      'agency-retainer': {
        name: 'Fee mensal de suporte e sustentação',
      },
    },
  },
  'short-video-agency': {
    name: 'Agência de vídeos curtos / social media',
    tagline: 'Fee mensal fixo + variável por resultado com receita recorrente',
    unitLabel: 'cliente',
    keywords: ['social media', 'agência', 'reels', 'tiktok', 'conteúdo', 'b2b'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~63% câmeras/gimbal/áudio, ~37% caução e portfólio demo',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Squad de 3: roteiro + captação/edição + atendimento',
    priceLabel: 'Mensalidade por cliente',
    priceHint: 'Retainer médio cobrado por conta',
    variableLabel: 'Edição e deslocamento/cliente',
    variableHint: 'Freelas de edição, locações e transporte',
    volumeLabel: 'Novos clientes/mês',
    volumeHint: 'Comece com 4 e feche 3/mês para manter 12–16 contas ativas',
    typicalPaybackHint: 'Média do setor: 2–4 meses',
    entrepreneurTip:
      'Churn alto (~14%/mês no modelo) é comum em agências. Foque em 1–2 nichos com roteiros padronizados para escalar com lucro.',
  },
  'tax-overseas-agency': {
    name: 'Contabilidade / BPO financeiro e abertura',
    tagline: 'Serviço obrigatório e recorrente com baixíssima taxa de saída',
    unitLabel: 'cliente',
    keywords: ['contabilidade', 'bpo financeiro', 'cnpj', 'offshore', 'b2b'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Certificações, software contábil e marketing de conteúdo inicial',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Contadores/analistas e estrutura de escritório',
    priceLabel: 'Mensalidade por empresa',
    priceHint: 'Ticket médio recorrente de contabilidade/BPO',
    variableLabel: 'Sistema e horas alocadas',
    variableHint: 'Licenças por CNPJ e rateio operacional',
    volumeLabel: 'Novas empresas/mês',
    volumeHint: '18 novos clientes/mês com ~97,5% de retenção mensal',
    typicalPaybackHint: 'Média do setor: 4–7 meses',
    entrepreneurTip:
      'Cresce devagar no começo e vira uma bola de neve super estável. Venda abertura de empresa e registro de marca para fazer caixa rápido.',
    customItems: {
      'tax-setup-fee': {
        name: 'Abertura de empresa e registro de marca',
      },
    },
  },
  'ai-automation-agency': {
    name: 'Agência de automação com IA (AAA)',
    tagline: 'Implemente bots de atendimento e fluxos inteligentes para PMEs',
    unitLabel: 'projeto',
    keywords: ['ia', 'automação', 'rpa', 'agentes', 'n8n', 'b2b'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Protótipos prontos, servidor de testes e créditos de API',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Ferramentas de IA + apoio técnico part-time',
    priceLabel: 'Valor por projeto entregue',
    priceHint: 'Ticket médio por implantação de automação',
    variableLabel: 'Testes API e apoio externo',
    variableHint: 'Tokens de homologação e integrações pontuais',
    volumeLabel: 'Implantações/mês',
    volumeHint: '2 projetos fechados por mês para PMEs',
    typicalPaybackHint: 'Média do setor: 1–2 meses',
    entrepreneurTip:
      'Não venda hype de IA. Mostre ao dono quantos salários/horas ele economiza por ano — se pagar em 90 dias, o sim vem duas vezes mais rápido.',
  },
  '3d-print-toys': {
    name: 'Fazenda de impressão 3D / colecionáveis',
    tagline: 'Impressoras multicolor rápidas produzindo sob demanda sem molde',
    unitLabel: 'peça',
    keywords: ['impressão 3d', 'bambu', 'colecionáveis', 'miniaturas', 'shopee', 'produto'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~74% 6–8 impressoras multicolor rápidas, ~26% secadores, prateleiras e PLA',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Espaço compacto + energia 24/7 + manutenção de bicos e peças',
    priceLabel: 'Preço médio por peça',
    priceHint: 'Valor líquido médio por item vendido',
    variableLabel: 'Custo direto por peça',
    variableHint: 'Filamento PLA/PETG + embalagem + frete (~20%–30% do preço)',
    volumeLabel: 'Peças vendidas/mês',
    volumeHint: '8 máquinas entregando 15–20 peças/dia ≈ 460/mês',
    typicalPaybackHint: 'Média do setor: 3–5 meses',
    entrepreneurTip:
      'Imprimir arquivo gratuito vira guerra de preço na hora. Crie modelos autorais, gravação sob medida ou acessórios úteis.',
  },
  'cultural-creative-merch': {
    name: 'Papelaria criativa / Pins e eco bags',
    tagline: 'Venda online própria somada a consignação em lojas descoladas',
    unitLabel: 'peça',
    keywords: ['papelaria', 'pins', 'ecobag', 'merch', 'ilustração', 'produto'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~78% moldes e lote pequeno multi-SKU, ~22% embalagem e fotos',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Canto de estoque/envio + conteúdo e gestão de loja',
    priceLabel: 'Preço por peça',
    priceHint: 'Valor médio por item vendido',
    variableLabel: 'Custo direto por peça',
    variableHint: 'Produção unitária, tag/embalagem e frete',
    volumeLabel: 'Peças vendidas/mês',
    volumeHint: 'Online + consignação somando ~900 peças/mês',
    typicalPaybackHint: 'Média do setor: 3–6 meses',
    entrepreneurTip:
      'Criar modelos demais trava o caixa em estoque parado. Teste antes em pré-venda ou lotes de 200 unidades.',
  },
  'smart-hardware-kickstarter': {
    name: 'Hardware inteligente / Kickstarter',
    tagline: 'Valide no financiamento coletivo antes de investir em produção em massa',
    unitLabel: 'unidade',
    keywords: ['hardware', 'kickstarter', 'crowdfunding', 'iot', 'molde', 'produto'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~32% protótipo ID/PCB, ~42% moldes e certificações CE/FCC, ~26% vídeo e pré-campanha',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Time enxuto de P&D/operação + suporte + fulfillment 3PL',
    priceLabel: 'Preço médio de venda',
    priceHint: 'Média entre cotas do Kickstarter e venda direta',
    variableLabel: 'Custo direto por unidade',
    variableHint: 'BOM + montagem + embalagem e frete (mantenha ≤ 33% do preço final)',
    volumeLabel: 'Unidades/mês',
    volumeHint: '260 unidades/mês contínuas pós-campanha',
    typicalPaybackHint: 'Média do setor: 9–15 meses',
    entrepreneurTip:
      'Preço de varejo precisa ser ao menos 3x o custo BOM — e reserve 30% extras para retrabalho de molde e certificações.',
  },
  'indie-fashion-brand': {
    name: 'Marca autoral de moda / streetwear',
    tagline: 'Lotes curtos rápidos impulsionados por Instagram e TikTok',
    unitLabel: 'peça',
    keywords: ['moda', 'roupas', 'streetwear', 'marca autoral', 'dtc', 'ecommerce'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~67% tecidos e facção piloto, ~20% fotos/lookbook, ~13% taxas e garantias',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Showroom/estoque + 1 modelista ou operação/SAC',
    priceLabel: 'Ticket médio por peça',
    priceHint: 'Preço médio por peça vendida',
    variableLabel: 'Custo direto por peça',
    variableHint: 'Confecção, etiquetas/caixa e custos de troca/devolução',
    volumeLabel: 'Peças enviadas/mês',
    volumeHint: '420 envios/mês (já considera ~28% de devoluções reais em moda)',
    typicalPaybackHint: 'Média do setor: 7–12 meses',
    entrepreneurTip:
      'Em moda, quem quebra ou vence é a taxa de devolução e a sobra de coleção. Simule trocas sem mascarar o resultado.',
  },
  'aroma-lifestyle-brand': {
    name: 'Velas aromáticas e home care autoral',
    tagline: 'Fabricação terceirizada (white-label) com alta margem p/ presentes',
    unitLabel: 'caixa',
    keywords: ['velas', 'aromas', 'home care', 'presentes', 'marca própria', 'ecommerce'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~65% pedido mínimo + caixas presente, ~23% branding e fotos, ~12% testes e registro',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Fulfillment 3PL, criação de conteúdo e operação enxuta',
    priceLabel: 'Preço por caixa',
    priceHint: 'Ticket médio por vela ou kit presenteável',
    variableLabel: 'Custo direto por caixa',
    variableHint: 'Produto envasado + embalagem rígida + proteção (~20%–25% do preço)',
    volumeLabel: 'Caixas vendidas/mês',
    volumeHint: '680 caixas/mês entre tráfego social e datas comemorativas',
    typicalPaybackHint: 'Média do setor: 4–7 meses',
    entrepreneurTip:
      'Aposte em brindes corporativos e datas sazonais: a apresentação sofisticada permite trabalhar com margem bruta acima de 75%.',
  },
  'paid-ads-campaign': {
    name: 'ROI de tráfego pago (Meta / TikTok / Google)',
    tagline: 'Meça lucro real, CPA e ROAS de equilíbrio sem ilusão de GMV',
    unitLabel: 'conversão',
    keywords: ['tráfego pago', 'meta ads', 'tiktok ads', 'google ads', 'roas', 'cpa'],
    initialLabel: 'Criativos e landing page',
    initialHint:
      'Gravação dos vídeos de anúncio e criação da página de vendas',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Gestor de tráfego + ferramentas de rastreamento/atribuição',
    priceLabel: 'Ticket médio por pedido',
    priceHint: 'Receita líquida por venda gerada',
    variableLabel: 'Produto e frete/pedido',
    variableHint: 'Apenas custo físico (o CPA do anúncio fica separado nos ajustes avançados)',
    volumeLabel: 'Conversões/mês',
    volumeHint: '1.200 pedidos válidos/mês durante a campanha',
    typicalPaybackHint: 'Apuração mensal · valide no mês 1',
    entrepreneurTip:
      'Nunca olhe apenas faturamento ÷ investimento em ads. Desconte devoluções, taxas e CMV para ver lucro líquido real ÷ mídia.',
  },
  'kol-seeding-campaign': {
    name: 'Campanha de seeding com influenciadores',
    tagline: 'Avalie cachês, envio de recebidos e retorno na cauda longa',
    unitLabel: 'pedido',
    keywords: ['influenciadores', 'recebidos', 'seeding', 'creators', 'marketing'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Cachês fixos e envio de produtos para 20 micro e médios criadores',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Pessoa de relacionamento com creators + plataforma de curadoria',
    priceLabel: 'Ticket médio por pedido',
    priceHint: 'Valor líquido médio das vendas geradas',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Produto, embalagem e logística por pedido',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '750 pedidos/mês unindo pico dos posts e busca orgânica',
    typicalPaybackHint: 'Média do setor: 2–4 meses',
    entrepreneurTip:
      'Raramente se paga na primeira semana — o retorno forte aparece nos meses 2 e 3 com busca pela marca e recompra.',
  },
  'popup-expo-event': {
    name: 'Loja pop-up / Estande em feira',
    tagline: 'Investimento concentrado com venda presencial e geração de leads',
    unitLabel: 'pedido',
    keywords: ['pop-up', 'feira', 'estande', 'evento', 'marketing', 'ativação'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~53% espaço/estande, ~35% cenografia e material, ~12% viagem e logística',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Equipe temporária + atendimento/CRM pós-evento',
    priceLabel: 'Ticket médio por pedido',
    priceHint: 'Valor médio por venda na hora ou pós-feira',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Produto, sacola/embalagem e frete',
    volumeLabel: 'Pedidos/mês',
    volumeHint: 'Vendas no estande + conversão de leads (queda natural após o evento)',
    typicalPaybackHint: 'Média do setor: 1–3 meses',
    entrepreneurTip:
      'Não saia só com fotos: capture 60%+ do público via QR Code/WhatsApp com benefício exclusivo para vender nos 3 meses seguintes.',
  },
  'private-referral-campaign': {
    name: 'Programa Indique e Ganhe / Afiliados',
    tagline: 'Avalie comissão de indicação versus margem líquida retida',
    unitLabel: 'pedido',
    keywords: ['indicação', 'afiliados', 'boca a boca', 'fidelização', 'marketing'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Artes de divulgação, plataforma de rastreio e prêmios iniciais',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Gestão da comunidade e pagamentos',
    priceLabel: 'Ticket médio por pedido',
    priceHint: 'Valor médio de cada cliente indicado',
    variableLabel: 'Custo direto por pedido',
    variableHint: 'Entrega do produto (os 20% de comissão já estão em % de marketing)',
    volumeLabel: 'Pedidos indicados/mês',
    volumeHint: '480 vendas/mês trazidas pela própria base',
    typicalPaybackHint: 'Payback já no mês 1',
    entrepreneurTip:
      'Pagar 15%–25% só sobre venda concluída é muito mais previsível que leilão de anúncio — desde que sobre >40% de margem líquida.',
  },
  'xianyu-resell': {
    name: 'Revenda online (OLX / Enjoei / Mercado Livre)',
    tagline: '1 hora após o trabalho: capital baixíssimo para começar a lucrar',
    unitLabel: 'venda',
    keywords: ['olx', 'enjoei', 'revenda', 'usados', 'renda extra', 'mercado livre'],
    initialLabel: 'Capital de giro inicial',
    initialHint:
      'Caixa curto para garimpo/estoque inicial e fotos simples',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Ferramentas mínimas, fitas e embalagens',
    priceLabel: 'Preço médio de venda',
    priceHint: 'Valor final cobrado por item',
    variableLabel: 'Custo de compra e frete',
    variableHint: 'Valor pago no garimpo/fornecedor + etiqueta de envio',
    volumeLabel: 'Vendas/mês',
    volumeHint: '~3 vendas/dia ≈ 95 vendas/mês',
    typicalPaybackHint: 'Payback já no mês 1',
    entrepreneurTip:
      'Fuja de brigar por centavos em produto batido. Foque num nicho que você entende (camping, eletrônicos, moda circular) buscando 25%–35%+ líquido.',
  },
  'ai-custom-art-service': {
    name: 'Artes, livros e fotos de produto com IA',
    tagline: 'Produção solo veloz com IA para atender marcas e presentes',
    unitLabel: 'pedido',
    keywords: ['ia', 'design', 'fotos de produto', 'ilustração', 'renda extra'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Montagem de portfólio e vitrine no Instagram/Etsy/Shopee',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Assinaturas de IA (imagem/vídeo) e créditos de GPU',
    priceLabel: 'Preço por pedido',
    priceHint: 'Valor líquido médio por entrega personalizada',
    variableLabel: 'Geração e acabamento',
    variableHint: 'Créditos de API, impressão ou retoque fino',
    volumeLabel: 'Pedidos/mês',
    volumeHint: '1–2 pedidos/dia ≈ 55 pedidos/mês',
    typicalPaybackHint: 'Payback já no mês 1',
    entrepreneurTip:
      'Esqueça avatares baratos: foque em livros personalizados de pets ou fotos de modelos para lojas de roupa e multiplique o ticket por 10x.',
  },
  'weekend-market-stall': {
    name: 'Feira / Barraca de fim de semana',
    tagline: 'Teste seu produto na rua gastando pouco antes de alugar loja',
    unitLabel: 'unidade',
    keywords: ['feira', 'barraca', 'café móvel', 'artesanato', 'fim de semana', 'renda extra'],
    initialLabel: 'Estrutura e estoque inicial',
    initialHint:
      'Tenda dobrável, carrinho, iluminação, preparo e insumos iniciais',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      '8 dias de feira/mês (taxa diária do espaço × 8)',
    priceLabel: 'Preço por unidade',
    priceHint: 'Ticket médio por bebida, doce ou peça',
    variableLabel: 'Custo direto por unidade',
    variableHint: 'Insumos + embalagem bonita',
    volumeLabel: 'Unidades vendidas/mês',
    volumeHint: '8 dias × ~45 itens/dia ≈ 360 unidades/mês',
    typicalPaybackHint: 'Média do setor: 2–3 meses',
    entrepreneurTip:
      'Chuva derruba feira ao ar livre: separe folga para dias perdidos. O maior bônus é validar seu produto ao vivo quase sem risco.',
  },
  'freelance-photography': {
    name: 'Fotografia freelance / still de produto',
    tagline: 'Fature nos fins de semana sem aluguel e com bom cachê por ensaio',
    unitLabel: 'ensaio',
    keywords: ['fotografia', 'ensaio', 'produto', 'casamento', 'freelance', 'renda extra'],
    initialLabel: 'Investimento em equipamento',
    initialHint:
      'Câmera full-frame, lente clara e flash (zere este campo se você já tem!)',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Softwares de edição, galeria em nuvem e pequenos acessórios',
    priceLabel: 'Cachê médio por ensaio',
    priceHint: 'Valor líquido por pacote fechado',
    variableLabel: 'Custo direto por ensaio',
    variableHint: 'Deslocamento, locação, tratamento extra ou álbuns',
    volumeLabel: 'Ensaios/mês',
    volumeHint: '14 ensaios em fins de semana/feriados (~3–4/semana)',
    typicalPaybackHint: 'Média do setor: 2–3 meses',
    entrepreneurTip:
      'Já possui câmera? Arraste o investimento inicial para 0. Nichos como casamento civil, pets e foto de e-commerce fecham mais fácil.',
  },
  'airbnb-homestay': {
    name: 'Airbnb / Temporada (sublocação)',
    tagline: 'Aluguel mensal, decoração estratégica e diária premium por temporada',
    unitLabel: 'diária',
    keywords: ['airbnb', 'temporada', 'aluguel', 'apartamento', 'renda extra'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Referência: ~38% caução e 1º mês, ~54% móveis/decoração/projetor, ~8% fechadura digital e fotos',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Referência: ~87% aluguel fixo, ~13% condomínio, internet e taxas base',
    priceLabel: 'Diária média (ADR)',
    priceHint: 'Valor médio cobrado por noite reservada',
    variableLabel: 'Limpeza e enxoval por noite',
    variableHint: 'Faxina de saída, lavanderia e itens de boas-vindas rateados',
    volumeLabel: 'Diárias reservadas/mês',
    volumeHint: '~70% de ocupação média ≈ 21 noites/mês (teto real 28–30)',
    typicalPaybackHint: 'Média do setor: 12–18 meses',
    entrepreneurTip:
      'Nunca simule 100% de ocupação — 65% a 75% é a realidade urbana. Confirme na convenção se o condomínio libera curta temporada.',
  },
  'blank-custom': {
    name: 'Modelo em branco personalizado',
    tagline: 'Comece do zero para qualquer negócio, ideia ou investimento',
    unitLabel: 'unidade',
    keywords: ['personalizado', 'em branco', 'livre', 'negócio', 'investimento', 'roi'],
    initialLabel: 'Investimento inicial',
    initialHint:
      'Todos os gastos únicos de partida: equipamentos, dev, estoque inicial e cauções',
    fixedLabel: 'Custos fixos mensais',
    fixedHint:
      'Despesas que você paga mesmo vendendo zero: aluguel, folha fixa, servidor e SaaS',
    priceLabel: 'Preço médio por unidade',
    priceHint: 'Valor líquido médio pago pelo cliente por unidade',
    variableLabel: 'Custo direto por unidade',
    variableHint: 'Insumos, embalagem, frete ou entrega ligados a cada venda',
    volumeLabel: 'Unidades vendidas/mês',
    volumeHint: 'Volume mensal esperado (troque para Assinatura ou Publis quando quiser)',
    typicalPaybackHint: 'Calculado em tempo real pelas suas premissas',
    entrepreneurTip:
      'Abra “Ajustes avançados e itens personalizados” para alternar entre Transacional, SaaS e Publis e criar linhas extras ilimitadas.',
  },
}

export default templates

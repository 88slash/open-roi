import type { TemplateDictionary } from '../types'

const templates: TemplateDictionary = {
  'community-coffee': {
    name: 'Cafetería de especialidad de barrio',
    tagline: 'Local de 30–50 m² con consumo en sala y apps de delivery',
    unitLabel: 'taza',
    keywords: ['café', 'cafetería', 'latte', 'espresso', 'local', 'bebidas', 'gastronomía'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~39% obra y mobiliario, ~33% máquina espresso/molinos/frío, ~28% depósito y primeros insumos',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~46% alquiler, ~42% 1–2 baristas, ~12% servicios e insumos generales',
    priceLabel: 'Precio promedio por taza',
    priceHint: 'Ticket medio real que paga el cliente por bebida',
    variableLabel: 'Costo directo por taza',
    variableHint: 'Granos, leche/avena, vaso, tapa y bolsa (~20%–30% del precio)',
    volumeLabel: 'Tazas vendidas al mes',
    volumeHint: '~105 tazas/día ≈ 3.200 tazas/mes; el pico matutino define el flujo',
    typicalPaybackHint: 'Promedio del sector: 8–14 meses',
    entrepreneurTip:
      'Mantén el alquiler bajo el 18% de las ventas. Las comisiones de Uber Eats / Rappi golpean el margen: impulsa más de 60% de recompra directa.',
    customItems: {
      'coffee-pastry': {
        name: 'Pastelería y café en grano adicional',
        note: 'Combos con croissants o bagels suben ticket promedio y margen',
      },
      'coffee-meituan': {
        name: 'Promociones y pauta en apps de delivery',
        note: 'Actívalo si Uber Eats / Rappi supera el 50% de los pedidos',
      },
    },
  },
  'milk-tea-shop': {
    name: 'Franquicia de bubble tea / té helado',
    tagline: 'Barra de 20–35 m² en plaza o campus con alta rotación',
    unitLabel: 'vaso',
    keywords: ['bubble tea', 'té', 'franquicia', 'bebidas', 'plaza', 'gastronomía'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~28% canon y garantía de franquicia, ~50% obra y equipo, ~22% depósito e inventario inicial',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~47% alquiler comercial, ~42% 3 empleados, ~11% luz y cadena de frío',
    priceLabel: 'Precio promedio por vaso',
    priceHint: 'Ticket medio cobrado por bebida',
    variableLabel: 'Costo directo por vaso',
    variableHint: 'Bases, lácteos, toppings y envases (~32%–38% del precio de venta)',
    volumeLabel: 'Vasos vendidos al mes',
    volumeHint: '~220 vasos/día ≈ 6.600 vasos/mes',
    typicalPaybackHint: 'Promedio del sector: 10–18 meses',
    entrepreneurTip:
      'Trampa clásica: furor los primeros 3 meses y caída brusca en el mes 4. Verifica el escenario pesimista para resistir temporada baja.',
    customItems: {
      'tea-royalty': {
        name: 'Regalías / cuota de marketing de marca',
        note: 'Muchas franquicias cobran entre 1% y 3% de las ventas brutas',
      },
    },
  },
  'light-food-delivery': {
    name: 'Cocina oculta de ensaladas y bowls',
    tagline: 'Bajo alquiler solo delivery enfocado en almuerzos de oficina',
    unitLabel: 'bowl',
    keywords: ['delivery', 'cocina oculta', 'ensalada', 'healthy', 'uber eats', 'rappi', 'comida'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~38% adecuación de cocina, ~34% refrigeración y horno, ~28% permisos, depósito e insumos',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~38% alquiler de cocina oculta, ~52% 2 cocineros/armado, ~10% servicios',
    priceLabel: 'Precio promedio por bowl',
    priceHint: 'Ticket medio pagado por pedido',
    variableLabel: 'Costo directo por bowl',
    variableHint: 'Proteína, vegetales, aderezo y envase térmico (~30%–35% del precio)',
    volumeLabel: 'Bowls vendidos al mes',
    volumeHint: '~70 pedidos/día ≈ 2.100/mes (70% almuerzos lunes a viernes)',
    typicalPaybackHint: 'Promedio del sector: 4–8 meses',
    entrepreneurTip:
      'Comisiones, descuentos y anuncios en Uber Eats / Rappi suelen sumar 25%–30%. Mantén el costo de alimento por debajo del 35%.',
  },
  'private-bakery': {
    name: 'Pastelería de estudio y tortas por encargo',
    tagline: 'Producción bajo pedido vía Instagram con merma casi nula',
    unitLabel: 'pedido',
    keywords: ['pastelería', 'repostería', 'tortas', 'postres', 'instagram', 'estudio'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~60% hornos, batidora y congelador, ~27% estudio y depósito, ~13% moldes e ingredientes',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~49% alquiler del estudio, ~39% 1 ayudante parcial, ~12% servicios',
    priceLabel: 'Precio promedio por pedido',
    priceHint: 'Ticket medio por torta o caja personalizada',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Crema, mantequilla, fruta, caja de regalo y subsidio de envío',
    volumeLabel: 'Pedidos al mes',
    volumeHint: '~5 pedidos diarios ≈ 155 pedidos/mes',
    typicalPaybackHint: 'Promedio del sector: 5–9 meses',
    entrepreneurTip:
      'Tiene gran margen pero choca con el límite físico del tiempo personal. Define una capacidad máxima mensual realista en ajustes avanzados.',
  },
  'craft-bistro': {
    name: 'Cervecería artesanal / Bistró de barrio',
    tagline: 'Punto de encuentro nocturno con cerveza artesanal y tapeo rentable',
    unitLabel: 'comensal',
    keywords: ['bar', 'cerveza artesanal', 'bistro', 'gastronomía', 'noche', 'restaurante'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~58% obra, barra e iluminación, ~18% grifos y cámara fría, ~24% depósito y stock inicial',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~43% alquiler, ~45% bartender y cocina, ~12% servicios y eventos',
    priceLabel: 'Ticket promedio por comensal',
    priceHint: 'Gasto medio por cliente atendido',
    variableLabel: 'Costo directo por comensal',
    variableHint: 'Cerveza, licores, cocina y merma (~28%–32% del ticket)',
    volumeLabel: 'Comensales al mes',
    volumeHint: '~35 clientes/día (con fines de semana llenos) ≈ 1.050/mes',
    typicalPaybackHint: 'Promedio del sector: 10–16 meses',
    entrepreneurTip:
      'Suele estar tranquilo entre semana y lleno viernes y sábado. Fidelizar habituales y eventos temáticos dispara la ocupación media.',
  },
  'noodle-fast-food': {
    name: 'Local de ramen / comida rápida casual',
    tagline: 'Alta frecuencia de consumo con doble pico de almuerzo y cena',
    unitLabel: 'plato',
    keywords: ['ramen', 'comida rápida', 'restaurante', 'casual', 'almuerzo', 'gastronomía'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~45% obra y extracción, ~23% equipo y mesas, ~32% depósito, llave e insumos iniciales',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~44% alquiler a calle, ~47% 3 empleados, ~9% gas y servicios',
    priceLabel: 'Precio promedio por plato',
    priceHint: 'Ticket medio real por cliente',
    variableLabel: 'Costo directo por plato',
    variableHint: 'Proteína, caldo, fideos/guarnición y vegetales (~35% del precio)',
    volumeLabel: 'Platos vendidos al mes',
    volumeHint: '~120 platos/día ≈ 3.600 platos/mes',
    typicalPaybackHint: 'Promedio del sector: 7–12 meses',
    entrepreneurTip:
      'En gastronomía incluye siempre tu propio sueldo de mercado dentro de los gastos fijos; así sabrás si el negocio realmente deja utilidad.',
  },
  'douyin-live-ecom': {
    name: 'TikTok Shop / Ventas en vivo',
    tagline: 'Pauta pagada + video corto orgánico para vender en directo',
    unitLabel: 'pedido',
    keywords: ['tiktok shop', 'live', 'streaming', 'ecommerce', 'pauta', 'video corto'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~28% set de luces, cámara y estudio, ~72% depósito y primer lote de stock',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~79% sueldo base de presentador/editor/traffic, ~21% estudio e internet',
    priceLabel: 'Ticket promedio por pedido',
    priceHint: 'Monto medio cobrado por pedido',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Costo de producto + envío + embalaje (las devoluciones también pagan flete)',
    volumeLabel: 'Pedidos mensuales',
    volumeHint: '~93 pedidos/día ≈ 2.800 pedidos/mes',
    typicalPaybackHint: 'Promedio del sector: 3–7 meses',
    entrepreneurTip:
      'Los dos asesinos de margen son la tasa de devolución y el gasto en pauta. Para productos estándar necesitas un ROAS mínimo de 3.5x.',
    customItems: {
      'dy-commission': {
        name: 'Comisión de presentador / afiliados',
        note: 'Habitual 2%–5% para host interno (mayor si usas creadores afiliados)',
      },
    },
  },
  'xhs-buyer-brand': {
    name: 'Marca boutique en Instagram / Pinterest',
    tagline: 'Contenido estético y alto valor percibido para nichos rentables',
    unitLabel: 'pedido',
    keywords: ['instagram', 'pinterest', 'boutique', 'joyería', 'moda', 'hogar', 'ecommerce'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~64% muestras y stock inicial, ~18% utilería de foto, ~18% tienda y garantías',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Estudio pequeño + apoyo de edición/atención + suscripciones SaaS',
    priceLabel: 'Ticket promedio',
    priceHint: 'Pago medio neto por pedido',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Producto + empaque premium + envío exprés (~25%–35% del ticket)',
    volumeLabel: 'Pedidos mensuales',
    volumeHint: '~16 pedidos/día ≈ 480 pedidos/mes',
    typicalPaybackHint: 'Promedio del sector: 3–6 meses',
    entrepreneurTip:
      'En redes visuales manda la estética y confianza. Mantén el margen bruto arriba del 65% con ticket medio-alto y vivirás cómodo con 15 pedidos/día.',
  },
  'pdd-taobao-store': {
    name: 'Tienda de volumen en Mercado Libre / Amazon',
    tagline: 'Alta rotación con compra directa de fábrica y anuncios patrocinados',
    unitLabel: 'pedido',
    keywords: ['mercado libre', 'amazon', 'temu', 'marketplace', 'ecommerce', 'volumen'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~75% stock inicial y reposición, ~25% fotos de ficha y alta de cuenta',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Bodega de empaque + 1 asistente operativo/soporte',
    priceLabel: 'Ticket promedio',
    priceHint: 'Valor neto pagado por pedido',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Costo de fábrica + etiqueta de envío + provisión de devoluciones (~45%–55%)',
    volumeLabel: 'Pedidos mensuales',
    volumeHint: '~115 pedidos/día ≈ 3.500 pedidos/mes',
    typicalPaybackHint: 'Promedio del sector: 3–6 meses',
    entrepreneurTip:
      'En marketplaces ganas por margen neto × rotación. No te enamores de la facturación: bajar 5%–8% el precio puede borrar toda la utilidad.',
  },
  'crossborder-amazon': {
    name: 'Amazon FBA / TikTok Shop internacional',
    tagline: 'Ingresos en USD/EUR con logística marítima e inventario FBA',
    unitLabel: 'pedido',
    keywords: ['amazon fba', 'comercio exterior', 'tiktok shop', 'importación', 'ecommerce'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~68% lote inicial + flete marítimo FBA, ~18% marca/fotos/normativas, ~14% reserva',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Operación + herramientas SaaS de analítica + almacenaje mensual',
    priceLabel: 'Ticket promedio',
    priceHint: 'Precio neto cobrado por pedido',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Producto puesto en bodega + envío + tarifa logística FBA (~30%–40%)',
    volumeLabel: 'Pedidos mensuales',
    volumeHint: '~28 pedidos/día ≈ 850 pedidos/mes',
    typicalPaybackHint: 'Promedio del sector: 6–12 meses',
    entrepreneurTip:
      'Muchos negocios FBA ganan en papel pero tienen la caja atrapada en contenedores. Calcula siempre un capital de trabajo holgado.',
  },
  'dtc-shopify': {
    name: 'Marca propia DTC en Shopify',
    tagline: 'Adquisición con Meta/Google Ads + recompra por email marketing',
    unitLabel: 'pedido',
    keywords: ['shopify', 'dtc', 'meta ads', 'google ads', 'klaviyo', 'marca propia', 'ecommerce'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~33% branding y fotos, ~50% primer inventario, ~17% testeo inicial de anuncios',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Shopify/Klaviyo/apps + edición creativa y gestión de tienda',
    priceLabel: 'Ticket promedio',
    priceHint: 'Valor medio del carrito neto',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Producto + envío directo internacional + empaque de marca',
    volumeLabel: 'Pedidos mensuales',
    volumeHint: '~14 pedidos/día ≈ 420 pedidos/mes',
    typicalPaybackHint: 'Promedio del sector: 5–10 meses',
    entrepreneurTip:
      'La primera compra suele empatar el CPA publicitario. La ganancia real llega con la recompra vía email y WhatsApp/SMS.',
  },
  'private-group-buying': {
    name: 'Compra grupal vecinal / Canastas frescas',
    tagline: 'Preventa por grupos de WhatsApp: cobras primero y compras después',
    unitLabel: 'pedido',
    keywords: ['whatsapp', 'compra grupal', 'frutas', 'verduras', 'barrio', 'preventa'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~42% nevera y carrito de entrega, ~58% degustaciones y difusión barrial',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Punto de retiro, combustible y app de pedidos grupales',
    priceLabel: 'Ticket promedio',
    priceHint: 'Precio medio de cada canasta o combo',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Compra mayorista/directa al productor + merma (~60%–70% del precio)',
    volumeLabel: 'Pedidos mensuales',
    volumeHint: '~20+ pedidos/día ≈ 650 pedidos/mes',
    typicalPaybackHint: 'Promedio del sector: 1–3 meses',
    entrepreneurTip:
      'Tu ventaja competitiva es la confianza y reposición inmediata de merma. Con boca a boca activo casi no necesitas pagar anuncios.',
  },
  'ai-wrapper-saas': {
    name: 'App o agente IA por suscripción',
    tagline: 'Producto indie o equipo pequeño con cobro mensual y costo de tokens',
    unitLabel: 'usuario',
    keywords: ['ia', 'ai', 'saas', 'agente', 'suscripción', 'indie', 'software', 'startup'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Dominio, diseño, constitución y materiales de lanzamiento (sin contar tu tiempo)',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Servidores cloud, base de datos, monitoreo y herramientas de desarrollo',
    priceLabel: 'Cuota mensual (ARPU)',
    priceHint: 'Pago mensual medio por suscriptor activo',
    variableLabel: 'Costo IA / API por usuario',
    variableHint: 'Tokens LLM, inferencia de imagen/audio (~5%–15% del ARPU)',
    volumeLabel: 'Nuevos usuarios/mes',
    volumeHint: '95 nuevos suscriptores/mes tras el arranque (los activos se acumulan)',
    typicalPaybackHint: 'Promedio del sector: 2–6 meses',
    entrepreneurTip:
      'Evita planes ilimitados que disparen el consumo de tokens y vigila la tasa de cancelación (>12%/mes). Cobra por niveles de uso desde el día 1.',
    customItems: {
      'ai-annual-pack': {
        name: 'Paquetes de créditos y planes empresa',
        note: 'Ingresos extra por usuarios intensivos o cuentas equipo',
      },
    },
  },
  'b2b-vertical-saas': {
    name: 'SaaS B2B de nicho vertical',
    tagline: 'Software para pymes: ticket alto, baja cancelación e ingreso compuesto',
    unitLabel: 'empresa',
    keywords: ['b2b', 'saas', 'erp', 'crm', 'pymes', 'software', 'mrr'],
    initialLabel: 'Inversión inicial',
    initialHint:
      '3–4 meses de desarrollo de MVP, asesoría legal y diseño inicial',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Nómina base de producto/ingeniería/soporte e infraestructura cloud',
    priceLabel: 'Mensualidad por empresa',
    priceHint: 'Ingreso recurrente mensual promedio por cliente',
    variableLabel: 'Nube y soporte por empresa',
    variableHint: 'Almacenamiento, ancho de banda e implementación prorrateada',
    volumeLabel: 'Nuevas empresas/mes',
    volumeHint: '26 nuevas cuentas/mes (~96,5% de retención mensual)',
    typicalPaybackHint: 'Promedio del sector: 12–18 meses',
    entrepreneurTip:
      'Requiere más capital al arranque, pero con cancelación bajo 3%/mes y LTV/CAC > 3.0x el beneficio del año 2 se dispara.',
  },
  'indie-ios-app': {
    name: 'App de pago independiente (iOS / macOS)',
    tagline: 'Desarrollo en solitario con comisión reducida del 15% en App Store',
    unitLabel: 'suscripción',
    keywords: ['ios', 'macos', 'app store', 'indie', 'móvil', 'suscripción'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Licencia Apple Developer, recursos de diseño, capturas ASO y promoción inicial',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Supabase / Cloudflare / RevenueCat y amortización de dispositivos de prueba',
    priceLabel: 'Precio mensual medio',
    priceHint: 'Cuota mensual equivalente (incluyendo planes anuales)',
    variableLabel: 'Costo sync/push por usuario',
    variableHint: 'En apps utilitarias es mínimo (<3% del ARPU)',
    volumeLabel: 'Nuevas suscripciones/mes',
    volumeHint: '260 altas/mes gracias a ASO y redes sociales',
    typicalPaybackHint: 'Promedio del sector: 1–4 meses',
    entrepreneurTip:
      'Solicita el programa Small Business de Apple (15% vs 30%). Los planes anuales adelantan caja, pero reserva ~3% para reembolsos.',
  },
  'browser-extension': {
    name: 'Extensión de Chrome / Micro-SaaS',
    tagline: 'Tráfico orgánico de Chrome Web Store con margen altísimo',
    unitLabel: 'miembro',
    keywords: ['chrome', 'extensión', 'navegador', 'micro-saas', 'productividad', 'indie'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Dominio, web de producto y alta en Stripe / Lemon Squeezy',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Servidor API ligero y correo transaccional',
    priceLabel: 'Cuota mensual Pro',
    priceHint: 'Suscripción mensual por usuario de pago',
    variableLabel: 'Costo mensual por miembro',
    variableHint: 'Consumo de API y soporte básico',
    volumeLabel: 'Nuevos miembros Pro/mes',
    volumeHint: '110 conversiones/mes desde instalaciones orgánicas',
    typicalPaybackHint: 'Promedio del sector: 1–3 meses',
    entrepreneurTip:
      'Resuelve un problema cotidiano y molesto. Mantener 4,8★ en la versión gratuita convierte las búsquedas en adquisición casi sin costo.',
  },
  'wechat-miniprogram': {
    name: 'Utilidad web / Mini-app móvil',
    tagline: 'Herramienta viral monetizada con anuncios + desbloqueo Pro',
    unitLabel: 'compra',
    keywords: ['web app', 'mini-app', 'utilidad', 'anuncios', 'freemium', 'indie'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Verificación, diseño UI y difusión inicial con primeros creadores',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Hosting serverless, almacenamiento y CDN',
    priceLabel: 'Precio medio por compra',
    priceHint: 'Pago único por pack sin anuncios o funciones avanzadas',
    variableLabel: 'Costo directo por compra',
    variableHint: 'Comisión de cobro y uso marginal de servidores/API',
    volumeLabel: 'Compras mensuales',
    volumeHint: '450 packs Pro o sin anuncios al mes',
    typicalPaybackHint: 'Promedio del sector: 2–4 meses',
    entrepreneurTip:
      'Combina anuncios recompensados para usuarios gratuitos con mejoras Pro desde la web para maximizar el valor por usuario.',
    customItems: {
      'mp-ad-rev': {
        name: 'Ingresos por anuncios recompensados',
        note: 'Flujo recurrente generado por usuarios del plan gratuito',
      },
    },
  },
  'digital-templates-store': {
    name: 'Plantillas digitales / Kits UI / E-books',
    tagline: 'Crea una vez, vende infinito en Gumroad, Lemon Squeezy o Notion',
    unitLabel: 'copia',
    keywords: ['plantillas', 'notion', 'ui kit', 'gumroad', 'ebook', 'producto digital'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Dominio, página de venta, video demo y campaña de lanzamiento',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Hosting estático, pasarela de pago y herramienta de newsletter',
    priceLabel: 'Precio por copia',
    priceHint: 'Valor neto medio pagado por licencia/descarga',
    variableLabel: 'Costo directo por copia',
    variableHint: 'Prácticamente cero: soporte ligero y ancho de banda',
    volumeLabel: 'Copias vendidas/mes',
    volumeHint: '~3 ventas/día ≈ 90 copias/mes',
    typicalPaybackHint: 'Promedio del sector: <1 mes',
    entrepreneurTip:
      'Un precio demasiado bajo resta credibilidad. Invierte en una vista previa interactiva impecable: esa demo dispara la conversión.',
  },
  'xhs-kol-creator': {
    name: 'Creador de nicho (Instagram / TikTok)',
    tagline: 'Especialízate en hogar, tech o carrera y monetiza patrocinios',
    unitLabel: 'campaña',
    keywords: ['creador', 'influencer', 'instagram', 'tiktok', 'ugc', 'patrocinio'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~83% cámara/luces/micrófono, ~17% pauta inicial para testear formatos',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Apps de edición, herramientas de guion y materiales de prueba',
    priceLabel: 'Tarifa media por campaña',
    priceHint: 'Ingreso bruto medio por post o reel patrocinado',
    variableLabel: 'Utilería / Edición por campaña',
    variableHint: 'Edición externa, props o licencias puntuales',
    volumeLabel: 'Campañas al mes',
    volumeHint: '8 colaboraciones/mes tras 3–4 meses creciendo (~10% comisión)',
    typicalPaybackHint: 'Promedio del sector: 3–5 meses',
    entrepreneurTip:
      'Los primeros 3 meses casi no entran marcas; no aceptes publicidad de baja calidad que dañe tu comunidad. Mantén patrocinios bajo el 30%.',
  },
  'bilibili-youtube-creator': {
    name: 'Canal de YouTube formato largo',
    tagline: 'Videos profundos que combinan AdSense e integraciones de marca',
    unitLabel: 'patrocinio',
    keywords: ['youtube', 'video', 'creador', 'adsense', 'patrocinio', 'medios'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Cámara mirrorless, lente, audio, PC de edición e iluminación de estudio',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Espacio de estudio, editor freelance y banco de música con licencia',
    priceLabel: 'Tarifa media de integración',
    priceHint: 'Cobro bruto por mención o segmento patrocinado',
    variableLabel: 'Edición y compras de prueba',
    variableHint: 'Edición externa, miniaturas y muestras por episodio',
    volumeLabel: 'Videos patrocinados/mes',
    volumeHint: '6–8 videos/mes incluyendo 4 con marca integrada',
    typicalPaybackHint: 'Promedio del sector: 5–9 meses',
    entrepreneurTip:
      'El video largo genera interés compuesto: los videos antiguos siguen pagando AdSense. Publicar también en inglés multiplica el RPM por 5x–10x.',
    customItems: {
      'yt-adsense': {
        name: 'Ingresos por AdSense / anuncios',
        note: 'Flujo constante a partir del mes 4 aproximadamente',
      },
    },
  },
  'knowledge-ip-short-video': {
    name: 'Embudo de video corto (Reels / Shorts)',
    tagline: 'Videos educativos breves hacia servicios o cursos de ticket alto',
    unitLabel: 'venta',
    keywords: ['reels', 'shorts', 'tiktok', 'marca personal', 'embudo', 'infoproducto'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~40% teleprompter/luces/micrófono, ~60% grabación y herramientas CRM',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~81% editor y asistente comercial, ~19% pruebas de anuncios',
    priceLabel: 'Ticket promedio de la oferta',
    priceHint: 'Valor medio cobrado por producto o mentoría',
    variableLabel: 'Costo directo por venta',
    variableHint: 'Materiales, soporte de incorporación o comisiones',
    volumeLabel: 'Ventas mensuales',
    volumeHint: '60 cierres/mes vía mensajes, webinars o email',
    typicalPaybackHint: 'Promedio del sector: 2–4 meses',
    entrepreneurTip:
      '10.000 seguidores compradores valen más que 500.000 curiosos. Mide leads calificados por video y tasa de cierre, no solo reproducciones.',
  },
  'paid-community-newsletter': {
    name: 'Newsletter / Comunidad de pago (Substack)',
    tagline: 'Contenido de nicho y red de contactos con renovación anual',
    unitLabel: 'miembro',
    keywords: ['substack', 'patreon', 'skool', 'newsletter', 'comunidad', 'suscripción'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Estructuración de contenidos, identidad visual y acciones de lanzamiento',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Fuentes de datos, software de envío y moderación parcial',
    priceLabel: 'Cuota mensual equivalente',
    priceHint: 'Precio mensual medio (ej. plan anual dividido entre 12)',
    variableLabel: 'Costo por miembro',
    variableHint: 'Entrega de plataforma y atención básica al suscriptor',
    volumeLabel: 'Nuevos miembros/mes',
    volumeHint: '120 nuevos suscriptores/mes desde tu audiencia gratuita',
    typicalPaybackHint: 'Promedio del sector: 1–2 meses',
    entrepreneurTip:
      'La clave es la renovación del segundo año: aportar análisis escasos y conexión útil supera por mucho a las ventas agresivas.',
  },
  'podcast-sponsor': {
    name: 'Pódcast con patrocinio de marcas',
    tagline: 'Audiencia fiel de alto poder adquisitivo con menciones dedicadas',
    unitLabel: 'episodio',
    keywords: ['podcast', 'spotify', 'apple podcasts', 'audio', 'patrocinio'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Dos micrófonos profesionales, interfaz de audio y acondicionamiento acústico',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Edición externa, hosting y diseño de portadas',
    priceLabel: 'Tarifa media por episodio',
    priceHint: 'Cobro bruto por patrocinio en un episodio',
    variableLabel: 'Edición y producción',
    variableHint: 'Postproducción fina y gastos de invitados',
    volumeLabel: 'Episodios patrocinados/mes',
    volumeHint: '2–3 episodios/mes tras unos 6 meses de crecimiento',
    typicalPaybackHint: 'Promedio del sector: 7–11 meses',
    entrepreneurTip:
      'Crece más lento pero genera una lealtad enorme; ideal como palanca para consultoría B2B, cursos o eventos en vivo.',
  },
  'online-bootcamp': {
    name: 'Bootcamp online / Curso grabado',
    tagline: 'Clases grabadas + Q&A en vivo + revisión de proyectos',
    unitLabel: 'alumno',
    keywords: ['curso', 'bootcamp', 'hotmart', 'kajabi', 'educación', 'formación'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Diseño curricular, equipo de grabación y montaje en plataforma LMS',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Tutores/coordinación y software de clases en vivo',
    priceLabel: 'Precio por alumno',
    priceHint: 'Importe neto cobrado por inscripción',
    variableLabel: 'Costo directo por alumno',
    variableHint: 'Revisión de tareas, materiales y soporte directo',
    volumeLabel: 'Alumnos al mes',
    volumeHint: '35 alumnos inscritos por cohorte mensual',
    typicalPaybackHint: 'Promedio del sector: 2–4 meses',
    entrepreneurTip:
      'Tu foso defensivo son los casos de éxito y la tasa de finalización. Un buen boca a boca baja la pauta del 25% a menos del 8%.',
  },
  'one-on-one-consulting': {
    name: 'Consultoría 1 a 1 / Mentoría ejecutiva',
    tagline: 'Sin inventario y ticket alto monetizando tu experiencia directa',
    unitLabel: 'cliente',
    keywords: ['consultoría', 'mentoría', 'coaching', 'asesor', '1 a 1'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Web de portafolio, agenda/videollamada y difusión inicial',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Software de productividad, bases de datos y cafés/espacio de reunión',
    priceLabel: 'Tarifa por cliente',
    priceHint: 'Precio medio del paquete de acompañamiento',
    variableLabel: 'Costo directo por cliente',
    variableHint: 'Materiales, apoyo externo puntual o traslados',
    volumeLabel: 'Clientes al mes',
    volumeHint: '10 clientes activos de consultoría al mes',
    typicalPaybackHint: 'Promedio del sector: <1 mes',
    entrepreneurTip:
      'Riesgo mínimo y margen mayor al 80%, pero limitado por tus horas. Cuando llenes agenda, empaquétalo en programas grupales.',
  },
  'offline-study-room': {
    name: 'Sala de estudio 24h autoservicio',
    tagline: 'Acceso inteligente con app y bajo gasto de personal',
    unitLabel: 'abono',
    keywords: ['estudio', 'coworking', '24h', 'autoservicio', 'local', 'membresía'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~67% insonorización y 50 escritorios, ~15% control de acceso/cámaras, ~18% depósito',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~71% alquiler de oficina, ~29% limpieza parcial, aire y wifi',
    priceLabel: 'Cuota mensual equivalente',
    priceHint: 'Tarifa media mensual (mezcla de abono mensual y trimestral)',
    variableLabel: 'Consumos por miembro',
    variableHint: 'Electricidad, café, limpieza y desgaste por usuario',
    volumeLabel: 'Altas de abono al mes',
    volumeHint: '38 altas/mes en época de exámenes; renovaciones mantienen ~100 activos',
    typicalPaybackHint: 'Promedio del sector: 10–16 meses',
    entrepreneurTip:
      'Todo depende de la ubicación (universidades, metro, oficinas) y de prever caja para los meses flojos tras los exámenes.',
  },
  'kids-stem-studio': {
    name: 'Academia infantil de programación / arte',
    tagline: 'Educación complementaria con cobro adelantado por trimestre',
    unitLabel: 'alumno',
    keywords: ['niños', 'programación', 'stem', 'robótica', 'arte', 'academia'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~53% adecuación segura del aula, ~26% equipos/kits, ~21% depósito y captación local',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~39% alquiler, ~54% 2 profesores fijos, ~7% servicios',
    priceLabel: 'Ingreso mensual devengado/alumno',
    priceHint: 'Cuota mensual real correspondiente a clases impartidas',
    variableLabel: 'Materiales y bono docente',
    variableHint: 'Kits consumibles y comisión por hora dictada',
    volumeLabel: 'Nuevos alumnos/mes',
    volumeHint: '18 altas/mes hasta escalar a 100+ alumnos activos',
    typicalPaybackHint: 'Promedio del sector: 9–14 meses',
    entrepreneurTip:
      'Separa el dinero cobrado por adelantado de los ingresos reales: solo es ganancia cuando se dicta la clase y las familias renuevan.',
  },
  'ai-skill-training': {
    name: 'Talleres prácticos de IA para profesionales',
    tagline: 'Capacitación aplicada en flujos de trabajo con IA para personas y empresas',
    unitLabel: 'plaza',
    keywords: ['ia', 'formación', 'taller', 'empresas', 'productividad', 'educación'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Biblioteca de casos, cuentas demo, página de registro y primeros anuncios',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Asistencia comercial/tutoría + licencias demo de IA',
    priceLabel: 'Precio por plaza',
    priceHint: 'Ticket medio pagado por participante',
    variableLabel: 'Costo directo por plaza',
    variableHint: 'Créditos de laboratorio, guías y soporte por alumno',
    volumeLabel: 'Plazas vendidas/mes',
    volumeHint: '28 plazas/mes (suma talleres corporativos para escalar)',
    typicalPaybackHint: 'Promedio del sector: 2–3 meses',
    entrepreneurTip:
      'Entrega plantillas reutilizables y casos reales de ahorro de tiempo: la tasa de recomendación supera fácilmente el 35%.',
    customItems: {
      'ai-corp-training': {
        name: 'Taller corporativo B2B a medida',
        note: 'Cerrar solo 1 empresa al mes multiplica la utilidad',
      },
    },
  },
  'nail-lash-studio': {
    name: 'Estudio de uñas y pestañas / estética',
    tagline: 'Local boutique con margen superior al 85% y alta recurrencia',
    unitLabel: 'clienta',
    keywords: ['uñas', 'pestañas', 'estética', 'belleza', 'estudio', 'local'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~45% ambientación boutique, ~33% mesas/lámparas/geles, ~22% depósito',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~48% alquiler, ~43% sueldo base de 1 técnica, ~9% servicios',
    priceLabel: 'Ticket promedio por visita',
    priceHint: 'Gasto medio por clienta atendida',
    variableLabel: 'Insumos por visita',
    variableHint: 'Esmaltes, accesorios y desechables (<15% del ticket)',
    volumeLabel: 'Visitas al mes',
    volumeHint: '2 especialistas atendiendo 6–7 clientas/día ≈ 190/mes',
    typicalPaybackHint: 'Promedio del sector: 3–6 meses',
    entrepreneurTip:
      'Capta la primera visita por Google/Instagram y luego agenda por WhatsApp directo para ahorrar comisiones de plataformas.',
  },
  'pet-grooming-hotel': {
    name: 'Peluquería canina y guardería',
    tagline: 'El baño atrae flujo; guardería y tienda de alimento multiplican margen',
    unitLabel: 'servicio',
    keywords: ['mascotas', 'perros', 'gatos', 'peluquería', 'guardería', 'local'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~52% obra impermeable y suites, ~26% bañeras/sopladores, ~22% stock inicial',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~49% alquiler, ~44% 1–2 estilistas, ~7% agua/desinfección',
    priceLabel: 'Precio medio del baño/corte',
    priceHint: 'Ticket promedio por sesión de peluquería',
    variableLabel: 'Costo directo por sesión',
    variableHint: 'Champú, cuchillas, toallas y comisión variable',
    volumeLabel: 'Sesiones al mes',
    volumeHint: '~12 mascotas/día ≈ 360 sesiones/mes',
    typicalPaybackHint: 'Promedio del sector: 7–11 meses',
    entrepreneurTip:
      'No dependas solo del baño: en festivos y vacaciones, la guardería y la venta de alimento premium aportan hasta 30% del beneficio anual.',
    customItems: {
      'pet-food-boarding': {
        name: 'Guardería y venta de alimento/snacks',
        note: 'Ingreso de alto margen con clientes habituales y feriados',
      },
    },
  },
  'self-service-billiards': {
    name: 'Sala de billar / ocio 24h autoservicio',
    tagline: 'Reserva por app y encendido automático con mínimo personal',
    unitLabel: 'sesión',
    keywords: ['billar', '24h', 'autoservicio', 'sala', 'ocio', 'local'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~58% 6–8 mesas/salas y obra, ~27% mesas y domótica, ~15% depósito',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~71% alquiler, ~19% limpieza parcial, ~10% internet y gastos comunes',
    priceLabel: 'Ticket medio por sesión (2–3h)',
    priceHint: 'Gasto promedio por reserva',
    variableLabel: 'Luz y reposición por sesión',
    variableHint: 'Climatización, tiza y consumibles por turno',
    volumeLabel: 'Sesiones mensuales',
    volumeHint: '8 mesas/salas con 26 turnos/día ≈ 780 sesiones/mes',
    typicalPaybackHint: 'Promedio del sector: 9–14 meses',
    entrepreneurTip:
      'Revisa cuántos competidores hay a 2–3 km y su tarifa por hora antes de firmar; una nevera de bebidas autoservicio suma margen fácil.',
    customItems: {
      'billiards-vending': {
        name: 'Ingreso neto de máquina de bebidas/snacks',
      },
    },
  },
  'boutique-fitness-studio': {
    name: 'Estudio boutique de pilates / entrenador personal',
    tagline: 'Paquetes de sesiones personalizadas con alta rentabilidad por metro cuadrado',
    unitLabel: 'sesión',
    keywords: ['fitness', 'pilates', 'entrenamiento', 'yoga', 'estudio', 'local'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~49% local de ~100 m² y duchas, ~35% máquinas/reformers, ~16% depósito',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~54% alquiler, ~38% base de entrenadores, ~8% servicios y limpieza',
    priceLabel: 'Precio medio por clase',
    priceHint: 'Ingreso reconocido por sesión impartida',
    variableLabel: 'Comisión del entrenador/clase',
    variableHint: 'Pago variable al coach más lavandería e insumos',
    volumeLabel: 'Clases dictadas al mes',
    volumeHint: '2–3 entrenadores sumando 7 clases/día ≈ 210 clases/mes',
    typicalPaybackHint: 'Promedio del sector: 8–13 meses',
    entrepreneurTip:
      'Todo gira en torno a clases por entrenador y tasa de renovación. No alquiles un local sobredimensionado desde el inicio.',
  },
  'car-detailing-wrap': {
    name: 'Detailing automotriz y vinilo / PPF',
    tagline: 'El lavado genera confianza; cerámicos, polarizado y PPF dejan la utilidad',
    unitLabel: 'vehículo',
    keywords: ['detailing', 'lavado', 'ppf', 'vinilo', 'autos', 'local'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~54% cabina sin polvo y drenaje, ~29% hidrolavadoras/LED/material inicial, ~17% depósito',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~48% alquiler, ~45% sueldo base de 3 técnicos, ~7% servicios',
    priceLabel: 'Ticket mixto por vehículo',
    priceHint: 'Promedio combinando lavados detallados y trabajos grandes de PPF',
    variableLabel: 'Materiales y comisión técnica',
    variableHint: 'Películas, químicos y pago variable por vehículo',
    volumeLabel: 'Vehículos atendidos/mes',
    volumeHint: 'Lavado frecuente más 8–12 instalaciones grandes al mes',
    typicalPaybackHint: 'Promedio del sector: 8–14 meses',
    entrepreneurTip:
      'El lavado solo rara vez deja ganancia; úsalo como puerta de entrada para vender recubrimiento cerámico, polarizado y PPF.',
  },
  'home-cleaning-organizing': {
    name: 'Equipo de limpieza y organización del hogar',
    tagline: 'Servicio a domicilio sin local comercial: baja inversión y retorno veloz',
    unitLabel: 'servicio',
    keywords: ['limpieza', 'hogar', 'organización', 'domicilio', 'servicio local'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~56% vaporizadoras/aspiradoras profesionales, ~44% uniformes, seguro y difusión local',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Mini bodega, coordinación y anuncios locales',
    priceLabel: 'Precio medio por servicio',
    priceHint: 'Ticket promedio en limpieza profunda, mudanzas y orden',
    variableLabel: 'Costo directo por servicio',
    variableHint: 'Pago al especialista + insumos ecológicos y traslado (~50%–60%)',
    volumeLabel: 'Servicios al mes',
    volumeHint: 'Equipo de 3–4 personas realizando ~110 servicios/mes',
    typicalPaybackHint: 'Promedio del sector: 2–3 meses',
    entrepreneurTip:
      'El oro está en los abonos quincenales o semanales: 30 hogares recurrentes te aseguran una caja estable todo el año.',
  },
  'design-brand-studio': {
    name: 'Estudio independiente de marca y UI',
    tagline: 'Equipo ágil de 1–3 personas para identidad, web y diseño de producto',
    unitLabel: 'proyecto',
    keywords: ['diseño', 'marca', 'ui/ux', 'agencia', 'figma', 'b2b'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~71% equipos y monitores calibrados, ~29% constitución y portafolio',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Estudio compartido + diseñador colaborador + Adobe/Figma',
    priceLabel: 'Honorario medio por proyecto',
    priceHint: 'Valor medio del contrato cerrado',
    variableLabel: 'Ilustración / fuentes / maquetas',
    variableHint: 'Gastos externos y licencias asociadas al proyecto',
    volumeLabel: 'Proyectos entregados/mes',
    volumeHint: '~2,8 proyectos liquidados por mes',
    typicalPaybackHint: 'Promedio del sector: 2–4 meses',
    entrepreneurTip:
      'Las rondas infinitas de cambios matan la rentabilidad. Firma hitos 50/30/20 y fija el número máximo de revisiones por contrato.',
  },
  'software-dev-agency': {
    name: 'Agencia de desarrollo de software / apps',
    tagline: 'Equipo compacto de 3–5 personas enfocado en MVPs y digitalización',
    unitLabel: 'proyecto',
    keywords: ['software', 'desarrollo', 'apps', 'agencia', 'mvp', 'b2b'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Depósito de oficina, laptops de desarrollo y alta societaria',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Nómina de 3 desarrolladores/PM, cargas sociales y oficina',
    priceLabel: 'Valor medio por proyecto',
    priceHint: 'Presupuesto medio cerrado por cliente',
    variableLabel: 'Comisiones, QA y servidores',
    variableHint: 'Referidos, pruebas externas e infraestructura temporal',
    volumeLabel: 'Proyectos cerrados/mes',
    volumeHint: '~2,2 proyectos entregados por mes',
    typicalPaybackHint: 'Promedio del sector: 3–6 meses',
    entrepreneurTip:
      'Apóyate en plantillas propias y herramientas de IA para reducir horas de entrega, y convierte clientes en contratos anuales de mantenimiento.',
    customItems: {
      'agency-retainer': {
        name: 'Iguala mensual de mantenimiento',
      },
    },
  },
  'short-video-agency': {
    name: 'Agencia de video corto / redes sociales',
    tagline: 'Fee mensual recurrente + bonus por resultados para flujo estable',
    unitLabel: 'cliente',
    keywords: ['agencia', 'redes sociales', 'reels', 'tiktok', 'contenido', 'b2b'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~63% cámaras/estabilizador/audio, ~37% depósito y reels de muestra',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Equipo de 3: guionista + cámara/editor + ejecutivo de cuentas',
    priceLabel: 'Fee mensual por cliente',
    priceHint: 'Cuota recurrente media por cuenta',
    variableLabel: 'Producción y traslados/cliente',
    variableHint: 'Edición externa, locaciones y transporte local',
    volumeLabel: 'Nuevos clientes/mes',
    volumeHint: 'Arranca con 4 cuentas y suma 3/mes para sostener 12–16 activas',
    typicalPaybackHint: 'Promedio del sector: 2–4 meses',
    entrepreneurTip:
      'La rotación de clientes (~14%/mes modelada) es habitual. Especialízate en 1–2 nichos con formatos repetibles para subir tu margen.',
  },
  'tax-overseas-agency': {
    name: 'Estudio contable / fiscal y constitución',
    tagline: 'Servicios de cumplimiento recurrente con retención altísima',
    unitLabel: 'cliente',
    keywords: ['contabilidad', 'impuestos', 'gestoría', 'llc', 'empresas', 'b2b'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Licencias, software contable y contenido inicial para captación',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Sueldos de contadores/asesores y oficina',
    priceLabel: 'Cuota mensual por cliente',
    priceHint: 'Fee medio de contabilidad y cumplimiento',
    variableLabel: 'Software y horas prorrateadas',
    variableHint: 'Licencias fiscales y tiempo operativo asignado',
    volumeLabel: 'Nuevas empresas/mes',
    volumeHint: '18 altas/mes con ~97,5% de retención mensual',
    typicalPaybackHint: 'Promedio del sector: 4–7 meses',
    entrepreneurTip:
      'Empieza lento pero se vuelve una renta muy estable. Suma constitución de sociedades y marcas para adelantar caja.',
    customItems: {
      'tax-setup-fee': {
        name: 'Alta de sociedades y registro de marca',
      },
    },
  },
  'ai-automation-agency': {
    name: 'Agencia de automatización con IA (AAA)',
    tagline: 'Implementa agentes de soporte y flujos RPA para pymes',
    unitLabel: 'proyecto',
    keywords: ['ia', 'automatización', 'rpa', 'agentes', 'flujos', 'b2b'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Demos sectoriales, servidor de pruebas y créditos iniciales de API',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Suscripciones de herramientas IA + apoyo técnico parcial',
    priceLabel: 'Precio por implementación',
    priceHint: 'Fee medio cobrado por solución desplegada',
    variableLabel: 'Pruebas API y soporte externo',
    variableHint: 'Consumo de tokens y subcontrataciones puntuales',
    volumeLabel: 'Implementaciones/mes',
    volumeHint: '2 proyectos entregados por mes a pymes',
    typicalPaybackHint: 'Promedio del sector: 1–2 meses',
    entrepreneurTip:
      'No vendas «moda IA». Muestra al dueño cuántas horas de nómina ahorra al año: cuando se paga solo en 90 días, cierras el doble de rápido.',
  },
  '3d-print-toys': {
    name: 'Granja de impresión 3D / coleccionables',
    tagline: 'Producción bajo demanda sin moldes con impresoras multicolor rápidas',
    unitLabel: 'pieza',
    keywords: ['impresión 3d', 'bambu', 'coleccionables', 'figuras', 'etsy', 'producto'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~74% 6–8 impresoras rápidas multicolor, ~26% secadores, estantes y filamento inicial',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Alquiler de estudio pequeño + electricidad 24/7 + boquillas/mantenimiento',
    priceLabel: 'Precio por pieza',
    priceHint: 'Precio neto medio por artículo vendido',
    variableLabel: 'Costo directo por pieza',
    variableHint: 'Filamento PLA/PETG + caja protectora + envío (~20%–30% del precio)',
    volumeLabel: 'Piezas vendidas/mes',
    volumeHint: '8 impresoras produciendo 15–20 piezas/día ≈ 460/mes',
    typicalPaybackHint: 'Promedio del sector: 3–5 meses',
    entrepreneurTip:
      'Copiar modelos gratuitos lleva a guerra de precios. Destaca con diseño propio, grabado personalizado o accesorios útiles.',
  },
  'cultural-creative-merch': {
    name: 'Merch creativo / pines, tote bags y papelería',
    tagline: 'Venta en tienda online propia y consignación en librerías/tiendas',
    unitLabel: 'pieza',
    keywords: ['merch', 'pines', 'tote bag', 'papelería', 'etsy', 'ilustración'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~78% moldes y tirada corta de SKUs, ~22% empaque y sesión de fotos',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Rincón de empaque + gestión de redes y tienda',
    priceLabel: 'Precio por pieza',
    priceHint: 'Ticket medio por producto vendido',
    variableLabel: 'Costo directo por pieza',
    variableHint: 'Fabricación, tarjeta/empaque y envío postal',
    volumeLabel: 'Piezas vendidas/mes',
    volumeHint: 'Tienda online + consignación ≈ 900 piezas/mes',
    typicalPaybackHint: 'Promedio del sector: 3–6 meses',
    entrepreneurTip:
      'Sacar demasiados modelos inmoviliza efectivo. Valida primero con preventa o lotes de 200 unidades antes de escalar.',
  },
  'smart-hardware-kickstarter': {
    name: 'Hardware inteligente / Kickstarter',
    tagline: 'Financia con preventa antes de fabricar en masa',
    unitLabel: 'unidad',
    keywords: ['hardware', 'kickstarter', 'crowdfunding', 'iot', 'moldes', 'producto'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~32% prototipos ID/PCB, ~42% moldes y certificaciones CE/FCC, ~26% video y precampaña',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Equipo compacto de I+D/operación + soporte + almacenaje 3PL',
    priceLabel: 'Precio de venta medio',
    priceHint: 'Promedio entre tramos de Kickstarter y tienda directa',
    variableLabel: 'Costo directo por unidad',
    variableHint: 'BOM + ensamblaje + empaque y flete (ideal ≤ 33% del PVP)',
    volumeLabel: 'Unidades vendidas/mes',
    volumeHint: '260 unidades/mes de venta constante tras la campaña',
    typicalPaybackHint: 'Promedio del sector: 9–15 meses',
    entrepreneurTip:
      'Busca un precio final al menos 3 veces el costo BOM y deja un 30% de colchón para ajustes de molde y demoras de certificación.',
  },
  'indie-fashion-brand': {
    name: 'Marca de ropa independiente / autor',
    tagline: 'Tiradas cortas ágiles impulsadas por contenido en Instagram y TikTok',
    unitLabel: 'prenda',
    keywords: ['ropa', 'moda', 'streetwear', 'diseñador', 'dtc', 'ecommerce'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~67% telas y confección en lote corto, ~20% lookbook/fotos, ~13% garantías',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Taller/showroom + 1 patronista u operaciones/soporte',
    priceLabel: 'Precio medio por prenda',
    priceHint: 'Ticket promedio por pieza vendida',
    variableLabel: 'Costo directo por prenda',
    variableHint: 'Confección, etiquetas/caja y costos de envíos/cambios',
    volumeLabel: 'Prendas enviadas/mes',
    volumeHint: '420 envíos/mes (simulado con ~28% de devoluciones reales en moda)',
    typicalPaybackHint: 'Promedio del sector: 7–12 meses',
    entrepreneurTip:
      'En moda deciden dos cifras: tasa de devolución y stock sobrante de temporada. Modela las devoluciones con honestidad.',
  },
  'aroma-lifestyle-brand': {
    name: 'Velas aromáticas y hogar de marca propia',
    tagline: 'Producción por maquila (ODM) con alto margen para regalos',
    unitLabel: 'caja',
    keywords: ['velas', 'aromas', 'hogar', 'regalos', 'marca propia', 'ecommerce'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~65% mínimo de maquila y cajas regalo, ~23% branding y fotos, ~12% pruebas/registros',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Bodega 3PL, contenido visual y operación ligera',
    priceLabel: 'Precio por caja',
    priceHint: 'Ticket medio por vela o set de regalo',
    variableLabel: 'Costo directo por caja',
    variableHint: 'Producto terminado + caja rigida + embalaje antifragil (~20%–25%)',
    volumeLabel: 'Cajas vendidas/mes',
    volumeHint: '680 cajas/mes entre redes y picos de regalo/festivos',
    typicalPaybackHint: 'Promedio del sector: 4–7 meses',
    entrepreneurTip:
      'Aunque se recompren menos que un consumible diario, los regalos corporativos y fechas especiales permiten superar el 75% de margen bruto.',
  },
  'paid-ads-campaign': {
    name: 'ROI de anuncios en Meta / TikTok / Google',
    tagline: 'Calcula utilidad real, CPA y ROAS de equilibrio sin autoengaños',
    unitLabel: 'conversión',
    keywords: ['anuncios', 'meta ads', 'tiktok ads', 'google ads', 'roas', 'cpa', 'marketing'],
    initialLabel: 'Creatividades y landing page',
    initialHint:
      'Grabación de anuncios iniciales y construcción de página de aterrizaje',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Honorario de media buyer + herramientas de atribución',
    priceLabel: 'Ticket medio por pedido',
    priceHint: 'Ingreso neto por conversión lograda',
    variableLabel: 'Producto y envío/pedido',
    variableHint: 'Solo costo físico (el CPA publicitario se carga aparte en ajustes avanzados)',
    volumeLabel: 'Conversiones mensuales',
    volumeHint: '1.200 pedidos válidos al mes durante la campaña',
    typicalPaybackHint: 'Cierre mensual · valida desde el mes 1',
    entrepreneurTip:
      'Nunca evalúes anuncios dividiendo ventas entre pauta. Descuenta devoluciones, comisiones y producto para medir utilidad real ÷ inversión.',
  },
  'kol-seeding-campaign': {
    name: 'Campaña de seeding con creadores',
    tagline: 'Evalúa tarifas, envío de muestras y retorno a medio plazo',
    unitLabel: 'pedido',
    keywords: ['influencers', 'creadores', 'seeding', 'ugc', 'campaña', 'marketing'],
    initialLabel: 'Inversión inicial de campaña',
    initialHint:
      'Tarifas fijas más muestras y envíos para 20 micro y medianos creadores',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Coordinación de creadores + herramienta de búsqueda',
    priceLabel: 'Ticket medio por pedido',
    priceHint: 'Valor neto de cada venta atribuida',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Producto, empaque y envío de cada orden',
    volumeLabel: 'Pedidos mensuales',
    volumeHint: '750 pedidos/mes sumando pico de publicación y búsquedas orgánicas',
    typicalPaybackHint: 'Promedio del sector: 2–4 meses',
    entrepreneurTip:
      'Rara vez se recupera la primera semana: el verdadero retorno llega en los meses 2 y 3 con búsqueda de marca y recompra.',
  },
  'popup-expo-event': {
    name: 'Pop-up store / Stand en feria',
    tagline: 'Inversión concentrada con ventas en vivo y seguimiento posterior',
    unitLabel: 'pedido',
    keywords: ['pop-up', 'feria', 'expo', 'evento', 'stand', 'marketing'],
    initialLabel: 'Inversión inicial del evento',
    initialHint:
      'Referencia: ~53% espacio/stand, ~35% montaje y cartelería, ~12% viajes y logística',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Personal temporal + seguimiento posterior de leads captados',
    priceLabel: 'Ticket medio por pedido',
    priceHint: 'Venta promedio en el evento o cierre posterior',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Costo de producto, empaque y despacho',
    volumeLabel: 'Pedidos mensuales',
    volumeHint: 'Ventas directas + leads del QR (caída natural tras el evento)',
    typicalPaybackHint: 'Promedio del sector: 1–3 meses',
    entrepreneurTip:
      'No te quedes solo con las fotos: capta al 60%+ de visitantes vía QR/WhatsApp con un incentivo para monetizarlos en los meses siguientes.',
  },
  'private-referral-campaign': {
    name: 'Programa de referidos / afiliados',
    tagline: 'Mide comisiones por recomendación frente a margen retenido',
    unitLabel: 'pedido',
    keywords: ['referidos', 'afiliados', 'boca a boca', 'lealtad', 'marketing'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Diseño de creatividades, software de referidos e incentivos iniciales',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Gestión de comunidad y pago de comisiones',
    priceLabel: 'Ticket medio por pedido',
    priceHint: 'Valor medio de cada cliente referido',
    variableLabel: 'Costo directo por pedido',
    variableHint: 'Entrega del producto (la comisión del 20% ya está en % de marketing)',
    volumeLabel: 'Pedidos referidos/mes',
    volumeHint: '480 ventas/mes traídas por clientes actuales',
    typicalPaybackHint: 'Recuperación en el mes 1',
    entrepreneurTip:
      'Pagar 15%–25% por venta efectiva suele ser más estable que subastar anuncios, siempre que te quede >40% de margen neto tras comisión.',
  },
  'xianyu-resell': {
    name: 'Reventa online (Mercado Libre / Wallapop)',
    tagline: '1 hora tras tu jornada: capital mínimo para tus primeras ventas',
    unitLabel: 'venta',
    keywords: ['reventa', 'segunda mano', 'wallapop', 'mercado libre', 'ingreso extra'],
    initialLabel: 'Capital inicial rotativo',
    initialHint:
      'Fondo para comprar oportunidades y montar fotos limpias',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Herramientas básicas y consumibles de embalaje',
    priceLabel: 'Precio medio de venta',
    priceHint: 'Valor final cobrado por artículo',
    variableLabel: 'Costo de compra y envío',
    variableHint: 'Costo del artículo + etiqueta de paquetería',
    volumeLabel: 'Ventas al mes',
    volumeHint: '~3 ventas/día ≈ 95 operaciones/mes',
    typicalPaybackHint: 'Recuperación en el mes 1',
    entrepreneurTip:
      'No compitas por márgenes mínimos en productos genéricos. Domina un nicho concreto (camping, tecnología, vintage) buscando 25%–35%+ neto.',
  },
  'ai-custom-art-service': {
    name: 'Ilustración, retratos y fotos con IA',
    tagline: 'Flujo visual con IA para entregar rápido como profesional independiente',
    unitLabel: 'encargo',
    keywords: ['ia', 'diseño', 'fotos producto', 'retratos', 'etsy', 'ingreso extra'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Portafolio de muestras y montaje de tienda en Instagram/Etsy',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Suscripciones de IA de imagen/video y créditos GPU',
    priceLabel: 'Precio por encargo',
    priceHint: 'Tarifa media por paquete visual entregado',
    variableLabel: 'Cómputo y retoque',
    variableHint: 'Créditos de generación, impresión o edición final',
    volumeLabel: 'Encargos al mes',
    volumeHint: '1–2 encargos/día ≈ 55 pedidos/mes',
    typicalPaybackHint: 'Recuperación en el mes 1',
    entrepreneurTip:
      'Huye de avatares baratos: ofrece cuentos ilustrados de mascotas o fotos de catálogo para marcas online y multiplica tu ticket por 10x.',
  },
  'weekend-market-stall': {
    name: 'Puesto en feria de fin de semana',
    tagline: 'Valida tu producto físico con muy bajo riesgo antes de alquilar local',
    unitLabel: 'unidad',
    keywords: ['feria', 'mercadillo', 'café móvil', 'artesanía', 'fin de semana', 'extra'],
    initialLabel: 'Equipo y stock inicial',
    initialHint:
      'Carpa plegable, carrito, luces, utensilios e insumos del primer fin de semana',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      '8 días de feria al mes (cuota diaria del puesto × 8)',
    priceLabel: 'Precio por unidad',
    priceHint: 'Valor medio cobrado por bebida, postre o pieza',
    variableLabel: 'Costo directo por unidad',
    variableHint: 'Ingredientes/materiales y empaque vistoso',
    volumeLabel: 'Unidades vendidas/mes',
    volumeHint: '8 días × ~45 ventas/día ≈ 360 unidades/mes',
    typicalPaybackHint: 'Promedio del sector: 2–3 meses',
    entrepreneurTip:
      'La lluvia cancela jornadas: ten margen para imprevistos climáticos. La gran ventaja oculta es validar tu producto cara a cara casi gratis.',
  },
  'freelance-photography': {
    name: 'Fotografía freelance / de producto',
    tagline: 'Monetiza fines de semana sin alquiler y con buen ticket por sesión',
    unitLabel: 'sesión',
    keywords: ['fotografía', 'sesión', 'producto', 'bodas', 'freelance', 'ingreso extra'],
    initialLabel: 'Inversión en equipo',
    initialHint:
      'Cámara full-frame, lente luminoso y flash (pon 0 si ya tienes equipo)',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Software de edición, galería en la nube y utilería básica',
    priceLabel: 'Tarifa media por sesión',
    priceHint: 'Cobro promedio por reportaje o catálogo',
    variableLabel: 'Costo directo por sesión',
    variableHint: 'Traslados, locación, retoque externo o impresiones',
    volumeLabel: 'Sesiones al mes',
    volumeHint: '14 sesiones en fines de semana y festivos (~3–4/semana)',
    typicalPaybackHint: 'Promedio del sector: 2–3 meses',
    entrepreneurTip:
      'Si ya cuentas con cámara, baja la inversión inicial a 0. Enfócate en bodas civiles, mascotas o fotos de e-commerce: cierran más rápido.',
  },
  'airbnb-homestay': {
    name: 'Alquiler temporal / Airbnb (arbitraje)',
    tagline: 'Arrienda largo plazo, equipa con buen gusto y renta por noche',
    unitLabel: 'noche',
    keywords: ['airbnb', 'alquiler temporal', 'apartamento', 'turismo', 'extra'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Referencia: ~38% depósito y primer mes, ~54% muebles/decoración/proyector, ~8% cerradura smart y fotos',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Referencia: ~87% alquiler base, ~13% expensas, wifi y servicios fijos',
    priceLabel: 'Tarifa media por noche (ADR)',
    priceHint: 'Ingreso medio cobrado por noche reservada',
    variableLabel: 'Limpieza y blancos por noche',
    variableHint: 'Aseo de salida, lavandería y amenidades prorrateadas',
    volumeLabel: 'Noches reservadas/mes',
    volumeHint: '~70% de ocupación media ≈ 21 noches/mes (tope real 28–30)',
    typicalPaybackHint: 'Promedio del sector: 12–18 meses',
    entrepreneurTip:
      'Nunca calcules 100% de ocupación: 65%–75% es lo real en ciudad. Confirma siempre que el edificio permita renta temporal legal.',
  },
  'blank-custom': {
    name: 'Modelo en blanco personalizado',
    tagline: 'Diseña libremente cualquier idea de negocio, inversión o proyecto',
    unitLabel: 'unidad',
    keywords: ['personalizado', 'blanco', 'general', 'emprender', 'inversión', 'roi'],
    initialLabel: 'Inversión inicial',
    initialHint:
      'Todos los gastos únicos de arranque: equipo, desarrollo, stock inicial y depósitos',
    fixedLabel: 'Gastos fijos mensuales',
    fixedHint:
      'Costos fijos que pagas aunque vendas cero: alquiler, sueldos base, servidores y SaaS',
    priceLabel: 'Precio medio por unidad',
    priceHint: 'Ingreso medio neto pagado por unidad vendida',
    variableLabel: 'Costo directo por unidad',
    variableHint: 'Insumos, fabricación, empaque o envío asociados a cada venta',
    volumeLabel: 'Unidades vendidas/mes',
    volumeHint: 'Volumen mensual estable esperado (cambia a SaaS o Patrocinios cuando quieras)',
    typicalPaybackHint: 'Calculado en vivo según tus parámetros',
    entrepreneurTip:
      'Abre «Ajustes avanzados y partidas personalizadas» para alternar entre Transaccional, SaaS y Patrocinios y añadir ingresos/gastos extra.',
  },
}

export default templates

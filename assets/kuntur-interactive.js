// KUNTUR - Interacción y Componentes Dinámicos (Static Drop Build)
document.addEventListener("DOMContentLoaded", () => {
  initWeatherWidget();
  initLanguageToggle();
  initMobileMenu();
  initLoginModal();
  initHeroSearch();
  initAlojamientoReservaModal();
  initExperienciaContactModal();
  initFloatingChat();
  initDestinosFilter();
  initRecomendadorInline();
  initExperienciasFilter();
  initGoogleMapSwitcher();
  initEventosFilter();
  initPreciosCalculator();
  initMapaInteligente();
});

const I18N_DICT = {
  es: {
    "nav.inicio": "Inicio",
    "nav.alojamientos": "Alojamientos",
    "nav.experiencias": "Experiencias",
    "nav.destinos": "Destinos",
    "nav.eventos": "Eventos",
    "nav.precios": "Precios",
    "nav.guiaIa": "Guía con IA",
    "eventsPage.eyebrow": "Calendario Cultural de Salta",
    "eventsPage.title": "Eventos y Fiestas Populares en Cachi y los Valles.",
    "eventsPage.subtitle": "Descubrí fechas patronales, peñas folclóricas, vendimias, ferias de poroto pallar y ceremonias ancestrales para planificar tu viaje.",
    "pricesPage.eyebrow": "Transparencia KUNTUR",
    "pricesPage.title": "Precios y presupuestos claros para viajar a los Valles.",
    "pricesPage.subtitle": "Sin comisiones ocultas para el viajero. Tarifas orientativas reales de alojamientos en Cachi y la región, actividades y simulador de costos.",
    "cachi.badge": "Pueblo Auténtico · 2.280 msnm",
    "cachi.title": "Cachi: historia colonial, arqueología y cielos infinitos",
    "cachi.subtitle": "A 150,6 km de Salta cruzando la Cuesta del Obispo y la Recta del Tin Tin: descubrí sus barrios rurales, bodegas de altura, sitios arqueológicos en Las Pailas y sabores con poroto pallar.",
    "cachi.ctaExplore": "Ver guía completa de Cachi",
    "cachi.ctaEvents": "Calendario de Eventos",
    "cachi.ctaPrices": "Tarifas y Presupuesto",
    "nav.login": "Iniciar sesión",
    "nav.explorar": "Explorar destinos",
    "nav.mapa": "Mapa Cachi",
    "weather.city": "Cachi",
    "weather.clear": "Despejado",
    "weather.partlyCloudy": "Algo nublado",
    "weather.cloudy": "Nublado",
    "weather.rain": "Lluvias leves",
    "weather.storm": "Tormenta",
    "hero.eyebrow": "Valles Calchaquíes · Salta, Argentina",
    "hero.title": "Descubrí los Valles Calchaquíes como nunca antes.",
    "hero.subtitle":
      "Tu próximo viaje comienza acá. Encontrá alojamientos, experiencias únicas y recomendaciones inteligentes para descubrir la esencia de Salta.",
    "hero.destino": "Destino",
    "hero.todosDestinos": "Todos los Valles",
    "hero.fecha": "Fecha",
    "hero.personas": "Personas",
    "hero.presupuesto": "Presupuesto",
    "hero.cualquierPresupuesto": "Cualquiera",
    "hero.presupuestoEco": "Accesible (hasta $65k)",
    "hero.presupuestoMid": "Intermedio ($65k - $120k)",
    "hero.presupuestoLux": "Boutique (+$120k)",
    "hero.tipo": "Experiencia",
    "hero.todoKuntur": "Todo KUNTUR",
    "hero.soloAloj": "Alojamientos",
    "hero.buscarBtn": "Explorar destinos",
    "aloj.eyebrow": "Hospitalidad Calchaquí",
    "aloj.title": "Alojamientos con esencia andina",
    "aloj.subtitle":
      "Fincas entre viñedos, casonas históricas de adobe y posadas rurales seleccionadas en toda la región para reservar de manera directa.",
    "aloj.reset": "Ver todos los alojamientos",
    "aloj.from": "Tarifa desde",
    "aloj.night": "/ noche",
    "aloj.cta": "Conocer y reservar",
    "exp.eyebrow": "Categorías Curadas",
    "exp.title": "Experiencias auténticas en Salta",
    "exp.subtitle":
      "Elegí cómo querés conectar con el valle: aventura entre quebradas, vinos de altura, gastronomía regional o oficios ancestrales.",
    "exp.badge": "Experiencia",
    "exp.allBtn": "Explorar experiencias",
    "ia.badge": "Tecnología KUNTUR IA",
    "ia.title": "Tu viaje, diseñado por inteligencia artificial.",
    "ia.quote": "“El cóndor observa todo el valle para elegir el camino exacto para vos.”",
    "ia.subtitle":
      "Nuestro motor de recomendación combina las preferencias de cada viajero con el catálogo verificado de anfitriones y destinos de los Valles Calchaquíes:",
    "ia.ctaPrimary": "Crear mi viaje con IA",
    "ia.ctaChat": "Chatear con la Guía IA",
    "ia.boxTitle": "¿Qué analiza KUNTUR para armar tu ruta?",
    "ia.crit1": "Tus intereses culturales, gastronómicos o de aventura",
    "ia.crit2": "Presupuesto estimado por viajero",
    "ia.crit3": "Duración total de tu estadía",
    "ia.crit4": "Cantidad de personas o grupo familiar",
    "ia.crit5": "Localidades y pueblos que querés conocer",
    "ia.crit6": "Tipo de turismo y ritmo de viaje que preferís",
    "rec.title": "Planificador Inteligente KUNTUR",
    "rec.subtitle":
      "Combiná tus preferencias o contanos qué querés vivir para obtener un itinerario real en los Valles Calchaquíes.",
    "rec.curated": "Curaduría Local",
    "rec.lugares": "Lugares",
    "rec.duracion": "Duración",
    "rec.viajeros": "Viajeros",
    "rec.presupuesto": "Presupuesto",
    "rec.tipoTurismo": "Tipo de turismo",
    "rec.submit": "Crear mi viaje con IA",
    "dest.eyebrow": "Territorio Calchaquí & Salta",
    "dest.title": "Destinos para explorar",
    "dest.subtitle":
      "Cafayate, Cachi, Molinos, Seclantás, San Carlos, Angastaco, Animaná, Payogasta y pueblos de toda la provincia con sus alojamientos y experiencias disponibles.",
    "dest.desdeSalta": "desde Salta",
    "dest.verDestino": "Ver destino",
    "guias.eyebrow": "Guías Personalizadas",
    "guias.title": "Circuitos diseñados a tu ritmo",
    "guias.subtitle":
      "Recorridos curados por los Valles Calchaquíes para combinar pueblos, bodegas y paradas imperdibles según los días disponibles.",
    "guias.quote": "“Cada kilómetro de la Ruta 40 guarda una historia viva.”",
    "guias.base": "Ver destino base →",
    "guias.custom": "Personalizar con IA",
    "socios.badge": "Red de Prestadores Locales",
    "socios.title": "Impulsamos la economía real de los Valles Calchaquíes.",
    "socios.subtitle":
      "KUNTUR otorga visibilidad tecnológica, reservas directas y promoción inteligente a alojamientos, emprendedores rurales, guías baqueanos y artesanos salteños, conectando al turismo consciente sin intermediación abusiva.",
    "socios.cta": "Sumar mi emprendimiento",
    "socios.listTitle": "Prestadores y anfitriones destacados",
    "socios.agendaTag": "Agenda Cultural",
    "socios.agendaTitle": "Fechas destacadas en los Valles",
    "socios.agendaLink": "Consultar calendario anual completo →",
    "map.eyebrow": "Ubicación & Cartografía Interactiva",
    "map.title": "Mapa Interactivo en Google Maps — Cachi y los Valles",
    "map.subtitle":
      "Explorá Cachi en Google Maps o alterná entre los principales pueblos calchaquíes para ubicar rutas, alojamientos y anfitriones.",
    "map.openExternal": "Abrir en Google Maps",
    "footer.desc":
      "KUNTUR es la plataforma digital de turismo inteligente especializada en los Valles Calchaquíes de Salta. Conectamos viajeros con alojamientos auténticos, guías locales y experiencias diseñadas con inteligencia artificial para impulsar la economía regional.",
    "footer.follow": "Seguinos:",
    "footer.platform": "Plataforma",
    "footer.valleys": "Valles Calchaquíes",
    "footer.providers": "Prestadores y Legal",
    "footer.accessProviders": "Acceso para prestadores",
    "footer.addStay": "Publicar alojamiento",
    "footer.addExp": "Sumar experiencia local",
    "footer.legal": "Información legal y privacidad",
    "footer.copyright":
      "© 2026 KUNTUR · Marketplace de Turismo Inteligente · Valles Calchaquíes, Salta, Argentina.",
    "footer.terms": "Términos de uso y privacidad",
    "footer.tagline": "Economía Regional & Identidad Andina",
    "chat.title": "KUNTUR IA",
    "chat.online": "Guía inteligente en línea",
    "chat.budgetLabel": "Presupuesto para ofrecerte:",
    "chat.budgetAny": "Todos",
    "chat.budgetEco": "Accesible",
    "chat.budgetMid": "Intermedio",
    "chat.budgetLux": "Boutique",
    "chat.ctaBtn": "Recomendador IA",
    "whatsapp.label": "WhatsApp",
    "expPage.eyebrow": "Turismo Inteligente · Valles Calchaquíes",
    "expPage.title": "Experiencias auténticas diseñadas con anfitriones locales.",
    "expPage.subtitle":
      "Aventura, gastronomía criolla, vinos de extrema altura y cultura viva en cada pueblo de Salta. Contale a nuestra IA qué querés vivir o explorá el catálogo completo.",
    "expPage.catalogTitle": "Catálogo de experiencias",
    "detail.back": "Volver al inicio",
  },
  en: {
    "nav.inicio": "Home",
    "nav.alojamientos": "Stays",
    "nav.experiencias": "Experiences",
    "nav.destinos": "Destinations",
    "nav.eventos": "Events",
    "nav.precios": "Pricing",
    "nav.guiaIa": "AI Guide",
    "eventsPage.eyebrow": "Cultural Calendar · Salta",
    "eventsPage.title": "Festivals & Traditional Events in Cachi and the Valleys.",
    "eventsPage.subtitle": "Plan around patron saint celebrations, folk festivals, harvest fairs, pallar food events, and Andean ceremonies.",
    "pricesPage.eyebrow": "KUNTUR Transparency",
    "pricesPage.title": "Clear pricing & budgets for your Calchaquí journey.",
    "pricesPage.subtitle": "Zero hidden booking fees for travelers. Real reference rates for Cachi lodges, wineries, guided treks, plus a custom trip budget calculator.",
    "cachi.badge": "Authentic Village · 2,280 masl",
    "cachi.title": "Cachi: colonial charm, pre-Inca archaeology & pristine skies",
    "cachi.subtitle": "150.6 km from Salta crossing Cuesta del Obispo & Recta del Tin Tin: discover Cachi Adentro, Las Pailas ruins, El Colte looms, and extreme-altitude vineyards.",
    "cachi.ctaExplore": "Full Cachi guide",
    "cachi.ctaEvents": "Events Calendar",
    "cachi.ctaPrices": "Rates & Budget",
    "nav.login": "Sign in",
    "nav.explorar": "Explore destinations",
    "nav.mapa": "Cachi Map",
    "weather.city": "Cachi",
    "weather.clear": "Clear sky",
    "weather.partlyCloudy": "Partly cloudy",
    "weather.cloudy": "Cloudy",
    "weather.rain": "Light rain",
    "weather.storm": "Storm",
    "hero.eyebrow": "Calchaquí Valleys · Salta, Argentina",
    "hero.title": "Discover the Calchaquí Valleys like never before.",
    "hero.subtitle":
      "Your next journey starts here. Find boutique stays, unique local experiences, and smart AI recommendations across authentic Salta.",
    "hero.destino": "Destination",
    "hero.todosDestinos": "All Calchaquí Valleys",
    "hero.fecha": "Travel date",
    "hero.personas": "Guests",
    "hero.presupuesto": "Budget",
    "hero.cualquierPresupuesto": "Any budget",
    "hero.presupuestoEco": "Budget (up to $65k ARS)",
    "hero.presupuestoMid": "Mid-range ($65k - $120k)",
    "hero.presupuestoLux": "Luxury Boutique (+$120k)",
    "hero.tipo": "Experience",
    "hero.todoKuntur": "All KUNTUR",
    "hero.soloAloj": "Stays & Lodges",
    "hero.buscarBtn": "Explore now",
    "aloj.eyebrow": "Calchaquí Hospitality",
    "aloj.title": "Accommodations with Andean soul",
    "aloj.subtitle":
      "Vineyard wine estates, historic colonial adobe houses, and rural inns curated across the valley for direct booking.",
    "aloj.reset": "Show all stays",
    "aloj.from": "Rates from",
    "aloj.night": "/ night",
    "aloj.cta": "Explore & book",
    "exp.eyebrow": "Curated Categories",
    "exp.title": "Authentic experiences in Salta",
    "exp.subtitle":
      "Choose how to connect with the valley: red-rock adventures, extreme-altitude wines, regional cuisine, or ancestral crafts.",
    "exp.badge": "Experience",
    "exp.allBtn": "Browse all experiences",
    "ia.badge": "KUNTUR AI Technology",
    "ia.title": "Your trip, designed by artificial intelligence.",
    "ia.quote": "“The condor surveys the entire valley to chart the exact path for your journey.”",
    "ia.subtitle":
      "Our smart recommendation engine matches your preferences with verified local hosts, stays, and destinations in the Calchaquí Valleys:",
    "ia.ctaPrimary": "Build my AI trip",
    "ia.ctaChat": "Chat with AI Guide",
    "ia.boxTitle": "What does KUNTUR analyze for your itinerary?",
    "ia.crit1": "Cultural, culinary, wine, or adventure interests",
    "ia.crit2": "Estimated budget per traveler",
    "ia.crit3": "Total length of your stay",
    "ia.crit4": "Number of travelers or group size",
    "ia.crit5": "Towns and villages you want to visit",
    "ia.crit6": "Travel style and preferred daily pace",
    "rec.title": "KUNTUR Smart Trip Planner",
    "rec.subtitle":
      "Combine your filters or tell us in your own words what you want to experience in the Calchaquí Valleys.",
    "rec.curated": "Local Curation",
    "rec.lugares": "Places",
    "rec.duracion": "Duration",
    "rec.viajeros": "Travelers",
    "rec.presupuesto": "Budget",
    "rec.tipoTurismo": "Travel style",
    "rec.submit": "Design my AI trip",
    "dest.eyebrow": "Calchaquí Territory & Salta",
    "dest.title": "Destinations to explore",
    "dest.subtitle":
      "Cafayate, Cachi, Molinos, Seclantás, San Carlos, Angastaco, Animaná, Payogasta and villages across Salta with local stays and activities.",
    "dest.desdeSalta": "from Salta city",
    "dest.verDestino": "Explore town",
    "guias.eyebrow": "Personalized Guides",
    "guias.title": "Circuits tailored to your pace",
    "guias.subtitle":
      "Curated Calchaquí Valleys itineraries combining colonial towns, high-altitude wineries, and scenic Ruta 40 stops.",
    "guias.quote": "“Every mile along Ruta 40 preserves a living story.”",
    "guias.base": "Base destination →",
    "guias.custom": "Customize with AI",
    "socios.badge": "Local Providers Network",
    "socios.title": "Empowering the real economy of the Calchaquí Valleys.",
    "socios.subtitle":
      "KUNTUR brings modern digital visibility, direct reservations, and AI-powered discovery to rural families, lodges, artisans, and local guides in Salta.",
    "socios.cta": "Join as a provider",
    "socios.listTitle": "Verified local hosts & partners",
    "socios.agendaTag": "Cultural Calendar",
    "socios.agendaTitle": "Key festivals in the Valleys",
    "socios.agendaLink": "Request full annual calendar →",
    "map.eyebrow": "Location & Interactive Map",
    "map.title": "Google Maps View — Cachi & the Calchaquí Valleys",
    "map.subtitle":
      "Inspect Cachi directly on Google Maps or switch between key valley villages to plan your Ruta 40 route.",
    "map.openExternal": "Open in Google Maps",
    "footer.desc":
      "KUNTUR is a smart tourism marketplace specialized in the Calchaquí Valleys of Salta, Argentina. We connect conscious travelers with boutique stays, local guides, and AI-curated experiences.",
    "footer.follow": "Follow us:",
    "footer.platform": "Platform",
    "footer.valleys": "Calchaquí Valleys",
    "footer.providers": "Providers & Legal",
    "footer.accessProviders": "Provider access",
    "footer.addStay": "List a stay",
    "footer.addExp": "Add local experience",
    "footer.legal": "Legal & Privacy",
    "footer.copyright":
      "© 2026 KUNTUR · Smart Tourism Marketplace · Calchaquí Valleys, Salta, Argentina.",
    "footer.terms": "Terms of Use & Privacy",
    "footer.tagline": "Regional Economy & Andean Identity",
    "chat.title": "KUNTUR AI",
    "chat.online": "Smart guide online",
    "chat.budgetLabel": "Select budget to tailor offers:",
    "chat.budgetAny": "All",
    "chat.budgetEco": "Budget",
    "chat.budgetMid": "Mid-range",
    "chat.budgetLux": "Boutique",
    "chat.ctaBtn": "AI Guide",
    "whatsapp.label": "WhatsApp",
    "expPage.eyebrow": "Smart Tourism · Calchaquí Valleys",
    "expPage.title": "Authentic experiences crafted with local hosts.",
    "expPage.subtitle":
      "Red-rock adventure, regional flavors, high-altitude vineyards, and living traditions across Salta.",
    "expPage.catalogTitle": "Experience catalog",
    "detail.back": "Back to home",
  },
};

function getCurrentLang() {
  try {
    return localStorage.getItem("kuntur_lang") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

// 0. DATO DEL CLIMA EN VIVO (CACHI, SALTA)
function initWeatherWidget() {
  const tempEls = document.querySelectorAll("[data-weather-temp]");
  const condEls = document.querySelectorAll("[data-weather-cond]");
  if (tempEls.length === 0) return;

  fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=-25.1203&longitude=-66.1653&current=temperature_2m,weather_code&timezone=America/Argentina/Salta"
  )
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !data.current) return;
      const temp = Math.round(data.current.temperature_2m);
      const code = Number(data.current.weather_code ?? 0);
      let condKey = "weather.clear";
      if (code === 2) condKey = "weather.partlyCloudy";
      else if (code >= 3 && code <= 48) condKey = "weather.cloudy";
      else if (code >= 51 && code <= 82) condKey = "weather.rain";
      else if (code >= 95) condKey = "weather.storm";

      const lang = getCurrentLang();
      tempEls.forEach((el) => (el.textContent = `${temp}°C`));
      condEls.forEach((el) => {
        el.setAttribute("data-i18n", condKey);
        el.textContent = I18N_DICT[lang][condKey] || I18N_DICT.es[condKey];
      });
    })
    .catch(() => {});
}

// 0b. TRADUCCIÓN DE PLATAFORMA EN INGLÉS (ES / EN)
function applyTranslations(lang) {
  document.documentElement.lang = lang;
  const dict = I18N_DICT[lang] || I18N_DICT.es;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-lang-label]").forEach((el) => {
    el.textContent = lang === "es" ? "ES | EN" : "EN | ES";
  });

  const waBtn = document.querySelector("[data-whatsapp-floating]");
  if (waBtn) {
    const msg =
      lang === "en"
        ? "Hello KUNTUR! I would like information about stays and experiences in Cachi and the Calchaquí Valleys, Salta."
        : "¡Hola KUNTUR! Quiero consultar por alojamientos y experiencias en Cachi y los Valles Calchaquíes, Salta.";
    waBtn.setAttribute("href", `https://wa.me/5493872198899?text=${encodeURIComponent(msg)}`);
  }

  const aiHelperBtn = document.getElementById("hero-ai-offer-btn");
  if (aiHelperBtn) {
    aiHelperBtn.textContent =
      lang === "en"
        ? "✨ Ask AI Assistant with this budget →"
        : "✨ Pedirle opciones al Asistente IA con este presupuesto →";
  }
}

function initLanguageToggle() {
  const btns = document.querySelectorAll("[data-lang-toggle]");
  let lang = getCurrentLang();
  applyTranslations(lang);

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = lang === "es" ? "en" : "es";
      try {
        localStorage.setItem("kuntur_lang", lang);
      } catch {}
      applyTranslations(lang);
    });
  });
}

// 1. MENÚ HAMBURGUESA UNIFICADO (DESKTOP Y MÓVIL)
function initMobileMenu() {
  const toggleBtn =
    document.querySelector('[data-menu-toggle="true"]') ||
    document.querySelector('button[aria-label="Abrir menú"]');
  if (!toggleBtn) return;

  let menuContainer = document.getElementById("kuntur-drawer-menu");
  if (!menuContainer) {
    menuContainer = document.createElement("div");
    menuContainer.id = "kuntur-drawer-menu";
    menuContainer.className = "hidden border-t border-[#E5DFD3] bg-[#F7F5F0] shadow-2xl";
    menuContainer.innerHTML = `
      <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div class="grid gap-6 md:grid-cols-12">
          <div class="md:col-span-8">
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A65B3F] mb-3">
              Navegación KUNTUR
            </p>
            <nav class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-sm font-semibold text-[#080B14]">
              <a href="/" class="flex items-center gap-2.5 rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 hover:border-[#3A010A]/40 hover:text-[#3A010A]" data-i18n="nav.inicio">Inicio</a>
              <a href="/destinos/cachi" class="flex items-center gap-2.5 rounded-xl border border-[#D6A43A]/45 bg-white px-3.5 py-2.5 text-[#3A010A] font-bold hover:bg-[#EFECE4]">✨ Especial Cachi</a>
              <a href="/#alojamientos" class="flex items-center gap-2.5 rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 hover:border-[#3A010A]/40 hover:text-[#3A010A]" data-i18n="nav.alojamientos">Alojamientos</a>
              <a href="/experiencias" class="flex items-center gap-2.5 rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 hover:border-[#3A010A]/40 hover:text-[#3A010A]" data-i18n="nav.experiencias">Experiencias</a>
              <a href="/#destinos" class="flex items-center gap-2.5 rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 hover:border-[#3A010A]/40 hover:text-[#3A010A]" data-i18n="nav.destinos">Destinos</a>
              <a href="/eventos" class="flex items-center gap-2.5 rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 hover:border-[#3A010A]/40 hover:text-[#3A010A]" data-i18n="nav.eventos">Eventos</a>
              <a href="/precios" class="flex items-center gap-2.5 rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 hover:border-[#3A010A]/40 hover:text-[#3A010A]" data-i18n="nav.precios">Precios</a>
              <a href="/#mapa" class="flex items-center gap-2.5 rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 hover:border-[#3A010A]/40 hover:text-[#3A010A]" data-i18n="nav.mapa">Mapa Cachi</a>
              <a href="/#ia-trip" class="flex items-center gap-2.5 rounded-xl border border-[#3A010A]/20 bg-[#3A010A]/5 px-3.5 py-2.5 text-[#3A010A] hover:bg-[#3A010A]/10" data-i18n="nav.guiaIa">Guía con IA</a>
            </nav>
          </div>
          <div class="md:col-span-4 flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-white p-4 sm:p-5">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777E72]">Contacto Directo</p>
              <div class="mt-3 space-y-2 text-xs text-[#080B14]/85">
                <a href="mailto:kuntur.destinos@gmail.com" class="block hover:text-[#3A010A]">✉ kuntur.destinos@gmail.com</a>
                <a href="https://wa.me/5493872198899" target="_blank" rel="noopener noreferrer" class="block font-semibold text-[#1E8E4E] hover:underline">💬 +54 9 387 219-8899 (WhatsApp)</a>
              </div>
            </div>
            <div class="mt-4 pt-4 border-t border-[#E5DFD3] flex flex-col gap-2">
              <button type="button" id="mobile-login-trigger" data-i18n="nav.login" class="w-full text-center rounded-xl border border-[#080B14]/20 bg-[#F7F5F0] py-2 text-xs font-semibold text-[#080B14] cursor-pointer">
                Iniciar sesión
              </button>
              <a href="/#destinos" data-i18n="nav.explorar" class="w-full text-center rounded-xl bg-[#3A010A] py-2 text-xs font-bold text-white border border-[#D6A43A]/40 shadow">
                Explorar destinos
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
    toggleBtn.closest("header")?.appendChild(menuContainer);
    applyTranslations(getCurrentLang());
  }

  toggleBtn.addEventListener("click", () => {
    const isHidden = menuContainer.classList.toggle("hidden");
    toggleBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  menuContainer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      menuContainer.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. MODAL DE INICIAR SESIÓN
function initLoginModal() {
  const loginBtns = Array.from(
    document.querySelectorAll('button[aria-label="Iniciar sesión"], header button, #mobile-login-trigger')
  ).filter((b) => b.textContent.includes("Iniciar") || b.textContent.includes("Sign") || b.getAttribute("aria-label") === "Iniciar sesión");

  if (loginBtns.length === 0) return;

  let modal = document.getElementById("kuntur-login-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "kuntur-login-modal";
    modal.className =
      "hidden fixed inset-0 z-50 flex items-center justify-center bg-[#080B14]/70 backdrop-blur-xs p-4";
    modal.innerHTML = `
      <div class="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-2xl sm:p-7">
        <div class="absolute inset-x-0 top-0 h-1 bg-[#3A010A]">
          <div class="h-full w-1/3 bg-[#D6A43A]"></div>
        </div>
        <button id="close-login-btn" class="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground hover:bg-[#EFECE4] hover:text-[#080B14] transition-colors cursor-pointer" aria-label="Cerrar modal">
          <svg class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div class="text-center pt-1">
          <div class="mx-auto flex size-16 items-center justify-center">
            <img src="/assets/kuntur-logo.png" alt="KUNTUR Logo" class="size-full object-contain" />
          </div>
          <h2 class="mt-2 font-display text-2xl font-extrabold text-[#080B14]">Acceso a KUNTUR</h2>
          <p class="mt-1 text-xs text-muted-foreground">Ingresá para guardar itinerarios, reservas o gestionar tu perfil de prestador</p>
        </div>

        <div class="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-[#EFECE4] p-1 text-[11px] font-semibold">
          <button type="button" id="tab-emprendedor" class="flex flex-col items-center justify-center rounded-lg py-2 bg-white text-[#3A010A] shadow-xs cursor-pointer border border-[#D6A43A]/40">
            <span class="font-bold">Emprendedor</span>
            <span class="text-[9px] text-[#25D366] font-extrabold">1° Mes Gratis</span>
          </button>
          <button type="button" id="tab-empresario" class="flex flex-col items-center justify-center rounded-lg py-2 text-muted-foreground hover:text-[#080B14] cursor-pointer">
            <span class="font-bold">Empresario</span>
            <span class="text-[9px] text-muted-foreground">Hotel/Bodega</span>
          </button>
          <button type="button" id="tab-viajero" class="flex flex-col items-center justify-center rounded-lg py-2 text-muted-foreground hover:text-[#080B14] cursor-pointer">
            <span class="font-bold">Viajero</span>
            <span class="text-[9px] text-muted-foreground">Turista</span>
          </button>
        </div>

        <div id="promo-emprendedor-box" class="mt-3 rounded-xl border border-[#D6A43A]/40 bg-[#3A010A] p-2.5 text-center text-white">
          <p class="text-[11px] font-bold text-[#D6A43A]">★ Promoción Lanzamiento: 1° Mes 100% Gratis</p>
          <p class="text-[10px] text-white/80">Publicá tus servicios en KUNTUR y recibí reservas directas sin comisiones.</p>
        </div>

        <form id="kuntur-login-form" class="mt-4 space-y-3">
          <div id="group-negocio">
            <label class="block text-xs font-semibold text-[#080B14] mb-1">Nombre de tu Emprendimiento / Empresa</label>
            <input type="text" id="login-negocio" placeholder="Ej: Artesanías El Colte, Posada Los Valles" class="w-full rounded-xl border border-[#DDD6C8] bg-[#F7F5F0]/60 px-3 py-2 text-xs text-[#080B14] focus:outline-none focus:ring-1 focus:ring-[#D6A43A]" />
          </div>

          <div>
            <label class="block text-xs font-semibold text-[#080B14] mb-1">Nombre y Apellido</label>
            <input type="text" id="login-nombre" placeholder="Tu nombre" class="w-full rounded-xl border border-[#DDD6C8] bg-[#F7F5F0]/60 px-3 py-2 text-xs text-[#080B14] focus:outline-none focus:ring-1 focus:ring-[#D6A43A]" />
          </div>

          <div>
            <label class="block text-xs font-semibold text-[#080B14] mb-1">Correo electrónico</label>
            <input type="email" required id="login-email" placeholder="tu-email@gmail.com" class="w-full rounded-xl border border-[#DDD6C8] bg-[#F7F5F0]/60 px-3 py-2 text-xs text-[#080B14] focus:outline-none focus:ring-1 focus:ring-[#D6A43A]" />
          </div>

          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="block text-xs font-semibold text-[#080B14]">Contraseña</label>
              <a href="#" class="text-[11px] font-medium text-[#A65B3F] hover:underline">¿Olvidaste tu contraseña?</a>
            </div>
            <input type="password" required id="login-pass" placeholder="••••••••" class="w-full rounded-xl border border-[#DDD6C8] bg-[#F7F5F0]/60 px-3 py-2 text-xs text-[#080B14] focus:outline-none focus:ring-1 focus:ring-[#D6A43A]" />
          </div>

          <div class="flex items-center gap-2 pt-1">
            <input type="checkbox" id="login-remember" class="rounded border-[#DDD6C8] size-3.5" checked />
            <label for="login-remember" class="text-xs text-muted-foreground cursor-pointer">Recordar mi sesión en este dispositivo</label>
          </div>

          <button type="submit" id="login-submit-btn" class="w-full rounded-xl bg-[#3A010A] py-2.5 text-xs font-bold text-white shadow border border-[#D6A43A]/40 hover:bg-[#520411] transition cursor-pointer mt-1">
            Acceder como Emprendedor (1° Mes Gratis)
          </button>
        </form>

        <div class="mt-4 border-t border-[#E5DFD3] pt-3 text-center text-xs text-muted-foreground">
          <p id="login-footer-text">Consultas de registro directo: <a href="https://wa.me/5493872198899" target="_blank" class="font-semibold text-[#3A010A] hover:underline">+54 9 387 219-8899</a></p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    let activeRole = "emprendedor";
    const tabEmprendedor = document.getElementById("tab-emprendedor");
    const tabEmpresario = document.getElementById("tab-empresario");
    const tabViajero = document.getElementById("tab-viajero");
    const promoBox = document.getElementById("promo-emprendedor-box");
    const groupNegocio = document.getElementById("group-negocio");
    const submitBtn = document.getElementById("login-submit-btn");
    const emailInput = document.getElementById("login-email");
    const nombreInput = document.getElementById("login-nombre");
    const negocioInput = document.getElementById("login-negocio");

    function setRole(r) {
      activeRole = r;
      [tabEmprendedor, tabEmpresario, tabViajero].forEach((t) => {
        t.className = "flex flex-col items-center justify-center rounded-lg py-2 text-muted-foreground hover:text-[#080B14] cursor-pointer";
      });

      if (r === "emprendedor") {
        tabEmprendedor.className = "flex flex-col items-center justify-center rounded-lg py-2 bg-white text-[#3A010A] shadow-xs cursor-pointer border border-[#D6A43A]/40";
        promoBox.style.display = "block";
        groupNegocio.style.display = "block";
        submitBtn.textContent = "Acceder como Emprendedor (1° Mes Gratis)";
        emailInput.placeholder = "emprendedor@cachi.ar";
      } else if (r === "empresario") {
        tabEmpresario.className = "flex flex-col items-center justify-center rounded-lg py-2 bg-white text-[#3A010A] shadow-xs cursor-pointer border border-[#D6A43A]/40";
        promoBox.style.display = "none";
        groupNegocio.style.display = "block";
        submitBtn.textContent = "Acceder como Empresario";
        emailInput.placeholder = "reservas@hotel-bodega.com";
      } else {
        tabViajero.className = "flex flex-col items-center justify-center rounded-lg py-2 bg-white text-[#3A010A] shadow-xs cursor-pointer border border-[#D6A43A]/40";
        promoBox.style.display = "none";
        groupNegocio.style.display = "none";
        submitBtn.textContent = "Acceder como Viajero";
        emailInput.placeholder = "tu-email@gmail.com";
      }
    }

    tabEmprendedor.addEventListener("click", () => setRole("emprendedor"));
    tabEmpresario.addEventListener("click", () => setRole("empresario"));
    tabViajero.addEventListener("click", () => setRole("viajero"));

    document.getElementById("close-login-btn").addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });

    document.getElementById("kuntur-login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const user = {
        email: emailInput.value || "usuario@kuntur.travel",
        nombre: nombreInput.value || (activeRole === "viajero" ? "Viajero KUNTUR" : "Prestador Vallisto"),
        rol: activeRole,
        negocio: negocioInput.value || (activeRole === "emprendedor" ? "Emprendimiento Local" : "Empresa Turística"),
        pueblo: "Cachi / Valles Calchaquíes",
        fechaIngreso: new Date().toLocaleDateString("es-AR"),
      };
      localStorage.setItem("kuntur_user_session_v1", JSON.stringify(user));
      window.dispatchEvent(new CustomEvent("kuntur:session-changed", { detail: user }));
      alert(`¡Bienvenido a KUNTUR! Sesión iniciada como ${user.nombre} (${activeRole.toUpperCase()}).`);
      modal.classList.add("hidden");
      // Recargar si estamos en mapa o home para reflejar sesión
      window.location.reload();
    });
  }

  loginBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("kuntur-drawer-menu")?.classList.add("hidden");
      modal.classList.remove("hidden");
    });
  });
}

// 3. BUSCADOR CENTRAL DEL HERO (CON PRESUPUESTO)
function matchesBudget(price, tier) {
  if (tier === "todos") return true;
  if (tier === "economico") return price <= 70000;
  if (tier === "intermedio") return price > 70000 && price <= 120000;
  if (tier === "premium") return price > 120000;
  return true;
}

function initHeroSearch() {
  const form = document.getElementById("hero-search-form");
  if (!form) return;

  let soloPreSaltaActive = false;
  const preSaltaFilterBtn = document.querySelector("[data-presalta-filter-btn]");
  if (preSaltaFilterBtn) {
    preSaltaFilterBtn.addEventListener("click", () => {
      soloPreSaltaActive = !soloPreSaltaActive;
      preSaltaFilterBtn.classList.toggle("bg-[#3A010A]", soloPreSaltaActive);
      preSaltaFilterBtn.classList.toggle("text-[#F7F5F0]", soloPreSaltaActive);
      preSaltaFilterBtn.classList.toggle("border-[#D6A43A]", soloPreSaltaActive);
      applyAlojFilter();
    });
  }

  function applyAlojFilter() {
    const destinoSlug = document.getElementById("hero-destino")?.value || "todos";
    const presupuesto = document.getElementById("hero-presupuesto")?.value || "todos";
    const alojCards = Array.from(document.querySelectorAll("[data-alojamiento-card]"));

    let visibleCount = 0;
    alojCards.forEach((c) => {
      const slugMatch = destinoSlug === "todos" || c.getAttribute("data-destino-slug") === destinoSlug;
      const price = Number(c.getAttribute("data-alojamiento-price") || "0");
      const budgetMatch = matchesBudget(price, presupuesto);
      const preSaltaMatch = soloPreSaltaActive ? c.getAttribute("data-presalta") === "true" : true;
      const show = slugMatch && budgetMatch && preSaltaMatch;
      c.style.display = show ? "" : "none";
      if (show) visibleCount++;
    });

    if (visibleCount === 0) {
      alojCards.forEach((c) => {
        const price = Number(c.getAttribute("data-alojamiento-price") || "0");
        const preSaltaMatch = soloPreSaltaActive ? c.getAttribute("data-presalta") === "true" : true;
        c.style.display = matchesBudget(price, presupuesto) && preSaltaMatch ? "" : "none";
      });
    }
  }

  document.getElementById("hero-presupuesto")?.addEventListener("change", applyAlojFilter);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const destinoSlug = document.getElementById("hero-destino")?.value || "todos";
    const presupuesto = document.getElementById("hero-presupuesto")?.value || "todos";
    const tipo = document.getElementById("hero-tipo")?.value || "todas";

    if (tipo !== "todas" && tipo !== "Alojamientos") {
      window.location.href = `/experiencias?categoria=${encodeURIComponent(tipo)}`;
      return;
    }

    applyAlojFilter();

    if (presupuesto !== "todos" || tipo === "Alojamientos") {
      document.getElementById("alojamientos")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (destinoSlug !== "todos") {
      const destSearch = document.querySelector('input[aria-label="Buscar destinos"]');
      if (destSearch) {
        const optText = document.querySelector(`#hero-destino option[value="${destinoSlug}"]`)?.textContent || "";
        destSearch.value = optText.trim();
        destSearch.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }

    document.getElementById("destinos")?.scrollIntoView({ behavior: "smooth" });
  });
}

// 4. MODAL DE RESERVA PARA ALOJAMIENTOS Y EXPERIENCIAS
function getOrCreateReservaModal() {
  let modal = document.getElementById("kuntur-reserva-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "kuntur-reserva-modal";
    modal.className = "hidden fixed inset-0 z-50 flex items-center justify-center bg-[#080B14]/70 backdrop-blur-xs p-4";
    modal.innerHTML = `
      <div class="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-2xl">
        <button id="close-reserva-btn" class="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground hover:bg-[#EFECE4] cursor-pointer" aria-label="Cerrar">
          <svg class="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
        <h2 id="reserva-modal-heading" class="font-display text-2xl font-extrabold text-[#080B14]">Reservar / Consultar</h2>
        <p id="reserva-modal-sub" class="mt-1 text-xs text-muted-foreground"></p>
        <div class="mt-4 rounded-xl bg-[#F7F5F0] p-3.5 border border-[#E5DFD3]">
          <p id="reserva-item-title" class="font-display font-bold text-sm text-[#080B14]"></p>
          <p id="reserva-item-meta" class="text-xs font-medium text-[#A65B3F] mt-0.5"></p>
        </div>
        <form id="kuntur-reserva-form" class="mt-4 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-[#080B14] mb-1">Nombre completo</label>
              <input type="text" required id="res-nombre" placeholder="Tu nombre y apellido" class="w-full rounded-xl border border-[#DDD6C8] px-3 py-2 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-[#080B14] mb-1">Correo electrónico</label>
              <input type="email" required id="res-email" placeholder="tu@email.com" class="w-full rounded-xl border border-[#DDD6C8] px-3 py-2 text-sm" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-[#080B14] mb-1">Fecha estimada</label>
              <input type="date" id="res-fecha" class="w-full rounded-xl border border-[#DDD6C8] px-3 py-2 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-[#080B14] mb-1">N° Viajeros</label>
              <input type="number" min="1" max="20" value="2" id="res-personas" class="w-full rounded-xl border border-[#DDD6C8] px-3 py-2 text-sm" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-[#080B14] mb-1">Consultas adicionales</label>
            <textarea rows="2" id="res-msg" placeholder="Cantidad de noches, horarios o requerimientos especiales..." class="w-full rounded-xl border border-[#DDD6C8] px-3 py-2 text-sm"></textarea>
          </div>
          <div class="pt-2 flex justify-end gap-2">
            <button type="button" id="cancel-reserva-btn" class="rounded-xl border border-[#DDD6C8] px-4 py-2 text-xs font-semibold text-[#080B14] cursor-pointer">Cancelar</button>
            <button type="submit" class="rounded-xl bg-[#3A010A] px-5 py-2 text-xs font-bold text-white border border-[#D6A43A]/40 hover:bg-[#520411] cursor-pointer">Enviar solicitud directa</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("close-reserva-btn").addEventListener("click", () => modal.classList.add("hidden"));
    document.getElementById("cancel-reserva-btn").addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });

    document.getElementById("kuntur-reserva-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("reserva-item-title").textContent;
      alert(`¡Solicitud enviada con éxito para "${title}"! El prestador local se comunicará pronto.`);
      modal.classList.add("hidden");
    });
  }
  return modal;
}

function initAlojamientoReservaModal() {
  const btns = document.querySelectorAll("button[data-alojamiento-id]");
  if (btns.length === 0) return;

  const modal = getOrCreateReservaModal();
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("reserva-modal-heading").textContent = "Conocer y Reservar Alojamiento";
      document.getElementById("reserva-modal-sub").textContent = `Reserva directa con ${btn.getAttribute("data-alojamiento-nombre")} (${btn.getAttribute("data-alojamiento-ubicacion")}). Sin intermediarios.`;
      document.getElementById("reserva-item-title").textContent = btn.getAttribute("data-alojamiento-nombre");
      document.getElementById("reserva-item-meta").textContent = `Tarifa desde ${btn.getAttribute("data-alojamiento-precio")} ARS / noche`;
      modal.classList.remove("hidden");
    });
  });
}

function initExperienciaContactModal() {
  const btns = document.querySelectorAll("button[data-experiencia-titulo]");
  if (btns.length === 0) return;

  const modal = getOrCreateReservaModal();
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("reserva-modal-heading").textContent = "Reservar o Consultar Experiencia";
      document.getElementById("reserva-modal-sub").textContent = `Contacto directo con ${btn.getAttribute("data-experiencia-anfitrion")}.`;
      document.getElementById("reserva-item-title").textContent = btn.getAttribute("data-experiencia-titulo");
      document.getElementById("reserva-item-meta").textContent = "Aporte directo a emprendedores locales";
      modal.classList.remove("hidden");
    });
  });
}

// 5. CHAT FLOTANTE RECOMENDADOR IA (CON PRESUPUESTO)
function initFloatingChat() {
  const triggerBtn =
    document.querySelector('button[aria-label="Abrir chat Recomendador IA"]') ||
    document.querySelector(".fixed.bottom-5.right-5 button");
  if (!triggerBtn) return;

  const chatContainer = triggerBtn.closest(".fixed") || triggerBtn.parentElement;

  const catalogoChat = [
    { slug: "cachi", pueblo: "Cachi", anfitrion: "Guías & Anfitriones de Cachi", presupuesto: "economico", precio: "Hostería desde $58.000 · Tour $15.000", titulo: "Casco Histórico, Museo Pío Pablo Díaz & Plaza 9 de Julio", desc: "Iglesia tallada en cardón y arqueología diaguita-incaica." },
    { slug: "cachi", pueblo: "Cachi Adentro & Las Pailas", anfitrion: "Cabañas & Astroturismo Cachi", presupuesto: "intermedio", precio: "Cabañas desde $88.000 · Estrellas $24.000", titulo: "Bodegas de altura, Mirador de las Estrellas y Las Pailas", desc: "Vinos a 2.500 m, poroto pallar y cielos nocturnos diáfanos." },
    { slug: "cachi", pueblo: "Cachi · Fuerte Alto", anfitrion: "Casa de Adobe & Spa", presupuesto: "premium", precio: "Spa & Cava desde $115.000 · Cata $35.000", titulo: "Casa de Adobe Hotel & Spa frente al Nevado", desc: "Suite boutique con vista al Nevado de Cachi (6.380 m)." },
    { slug: "seclantas", pueblo: "Seclantás", anfitrion: "Familia Abán · Casona Rural", presupuesto: "economico", precio: "Aloj. desde $52.000 · Talleres $18.000", titulo: "Telar criollo en El Colte / Seclantás y Acsibi", desc: "Talleres familiares de adobe y cañones rojizos sobre Ruta 40." },
    { slug: "san-carlos", pueblo: "San Carlos", anfitrion: "Maestros Alfareros", presupuesto: "economico", precio: "Aloj. desde $68.000 · Taller $15.000", titulo: "Cerámica calchaquí y Posada La Candelaria", desc: "Alfarería ancestral junto al río y casona histórica del siglo XVIII." },
    { slug: "cafayate", pueblo: "Cafayate", anfitrion: "Bodegas Boutique", presupuesto: "intermedio", precio: "Aloj. desde $82.000 · Cata $30.000", titulo: "Ruta del Torrontés & Cabañas del Valle", desc: "Vinos de altura rodeados de parrales y cerros colorados." },
    { slug: "angastaco", pueblo: "Angastaco", anfitrion: "Finca El Carmen", presupuesto: "intermedio", precio: "Finca desde $95.000 · Trekking $28.000", titulo: "Quebrada de las Flechas & Finca El Carmen", desc: "Senderismo al amanecer en laberinto geológico sobre Ruta 40." },
    { slug: "molinos", pueblo: "Molinos", anfitrion: "Estancia Colomé", presupuesto: "premium", precio: "Estancia desde $190.000 · Cata $45.000", titulo: "Estancia Colomé & Museo James Turrell", desc: "Viñedos extremos a 2.300 msnm y arte lumínico contemporáneo." },
  ];

  let activeBudget = "todos";
  let chatWindow = document.getElementById("kuntur-chat-window");

  if (!chatWindow) {
    chatWindow = document.createElement("div");
    chatWindow.id = "kuntur-chat-window";
    chatWindow.className =
      "hidden mb-3 flex h-[515px] w-[min(395px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#F7F5F0] shadow-2xl";
    chatWindow.innerHTML = `
      <div style="background:linear-gradient(135deg,#3A010A 0%,#520411 100%);" class="flex items-center justify-between px-4 py-3 text-white border-b border-[#D6A43A]/40">
        <div class="flex items-center gap-2.5">
          <span class="size-9 rounded-xl bg-[#F7F5F0] p-1 flex items-center justify-center shrink-0">
            <img src="/assets/kuntur-logo.png" alt="KUNTUR" class="size-full object-contain" />
          </span>
          <div>
            <h3 class="font-display text-sm font-bold leading-none text-white" data-i18n="chat.title">KUNTUR IA</h3>
            <span class="mt-1 flex items-center gap-1.5 text-[11px] text-[#F7F5F0]/80">
              <span class="size-2 rounded-full bg-[#D6A43A] animate-pulse"></span>
              <span data-i18n="chat.online">Guía inteligente en línea</span>
            </span>
          </div>
        </div>
        <button id="close-chat-btn" class="rounded-lg p-1.5 hover:bg-white/15 transition cursor-pointer" title="Minimizar">
          <svg class="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div class="border-b border-[#E5DFD3] bg-white px-3.5 py-2">
        <div class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#777E72] mb-1.5" data-i18n="chat.budgetLabel">
          Presupuesto para ofrecerte:
        </div>
        <div class="flex flex-wrap gap-1.5" id="chat-budget-pills">
          <button type="button" data-chat-budget="todos" class="chat-budget-btn rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#3A010A] text-white border border-[#D6A43A]/50 cursor-pointer" data-i18n="chat.budgetAny">Todos</button>
          <button type="button" data-chat-budget="economico" class="chat-budget-btn rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#F7F5F0] text-[#080B14] border border-[#E5DFD3] cursor-pointer" data-i18n="chat.budgetEco">Accesible</button>
          <button type="button" data-chat-budget="intermedio" class="chat-budget-btn rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#F7F5F0] text-[#080B14] border border-[#E5DFD3] cursor-pointer" data-i18n="chat.budgetMid">Intermedio</button>
          <button type="button" data-chat-budget="premium" class="chat-budget-btn rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#F7F5F0] text-[#080B14] border border-[#E5DFD3] cursor-pointer" data-i18n="chat.budgetLux">Boutique</button>
        </div>
      </div>

      <div id="chat-messages" class="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
        <div class="flex flex-col items-start">
          <div class="max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed bg-white text-[#080B14] border border-[#E5DFD3] rounded-bl-xs shadow-xs">
            ¡Hola! Soy tu Guía IA de KUNTUR. Elegí tu presupuesto arriba o contame qué buscás vivir en los Valles Calchaquíes para ofrecerte opciones reales.
          </div>
        </div>
      </div>

      <div id="chat-chips" class="border-t border-[#E5DFD3] bg-white/70 p-2.5">
        <div class="flex flex-wrap gap-1.5">
          <button class="chip-btn rounded-full border border-[#E5DFD3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#080B14] hover:border-[#3A010A] cursor-pointer">Vinos en Cafayate</button>
          <button class="chip-btn rounded-full border border-[#E5DFD3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#080B14] hover:border-[#3A010A] cursor-pointer">Opción económica Seclantás</button>
          <button class="chip-btn rounded-full border border-[#E5DFD3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#080B14] hover:border-[#3A010A] cursor-pointer">Cachi y Nevado</button>
          <button class="chip-btn rounded-full border border-[#E5DFD3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#080B14] hover:border-[#3A010A] cursor-pointer">Quebrada de las Flechas</button>
        </div>
      </div>

      <form id="chat-form" class="flex items-center gap-2 border-t border-[#E5DFD3] bg-white p-3">
        <input type="text" id="chat-input" placeholder="Ej: Escapada económica a Cachi o bodegas..." class="flex-1 rounded-xl border border-[#DDD6C8] bg-[#F7F5F0]/70 px-3 py-2 text-xs text-[#080B14] placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#D6A43A]" />
        <button type="submit" class="bg-[#3A010A] text-[#D6A43A] flex size-8.5 shrink-0 items-center justify-center rounded-xl shadow hover:bg-[#520411] transition cursor-pointer">➤</button>
      </form>
    `;
    chatContainer.insertBefore(chatWindow, triggerBtn);
    applyTranslations(getCurrentLang());

    const messagesArea = document.getElementById("chat-messages");
    const chatInput = document.getElementById("chat-input");

    function highlightBudgetPill(tier) {
      activeBudget = tier;
      document.querySelectorAll(".chat-budget-btn").forEach((b) => {
        const match = b.getAttribute("data-chat-budget") === tier;
        b.className = match
          ? "chat-budget-btn rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#3A010A] text-white border border-[#D6A43A]/50 cursor-pointer"
          : "chat-budget-btn rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#F7F5F0] text-[#080B14] border border-[#E5DFD3] cursor-pointer";
      });
    }

    function offerRecommendations(text, tierOverride) {
      const q = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const tokens = q.split(/\W+/).filter((t) => t.length > 2);
      let effectiveTier = tierOverride || activeBudget;

      if (q.includes("econom") || q.includes("barat") || q.includes("accesib") || q.includes("budget")) effectiveTier = "economico";
      else if (q.includes("boutique") || q.includes("luj") || q.includes("premium")) effectiveTier = "premium";
      else if (q.includes("intermedi") || q.includes("moderad")) effectiveTier = "intermedio";

      highlightBudgetPill(effectiveTier);

      const pool = effectiveTier === "todos" ? catalogoChat : catalogoChat.filter((e) => e.presupuesto === effectiveTier);
      let matches = pool.filter((e) => {
        const full = (e.pueblo + " " + e.titulo + " " + e.desc).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return tokens.some((tok) => full.includes(tok));
      });
      if (matches.length === 0) matches = pool.slice(0, 2);
      if (matches.length === 0) matches = catalogoChat.slice(0, 2);

      const typing = document.createElement("div");
      typing.className = "flex items-center gap-2 text-xs text-muted-foreground";
      typing.innerHTML = `<span class="size-2 rounded-full bg-[#3A010A] animate-bounce"></span><span class="size-2 rounded-full bg-[#D6A43A] animate-bounce [animation-delay:0.2s]"></span><span class="size-2 rounded-full bg-[#A65B3F] animate-bounce [animation-delay:0.4s]"></span><span class="ml-1 text-[11px]">Buscando opciones según presupuesto...</span>`;
      messagesArea.appendChild(typing);
      messagesArea.scrollTop = messagesArea.scrollHeight;

      setTimeout(() => {
        typing.remove();
        const botReply = document.createElement("div");
        botReply.className = "flex flex-col items-start";
        botReply.innerHTML = `
          <div class="max-w-[90%] rounded-2xl px-3.5 py-2.5 leading-relaxed bg-white text-[#080B14] border border-[#E5DFD3] rounded-bl-xs shadow-xs">
            <p>Opciones recomendadas en los Valles Calchaquíes para tu búsqueda ("${text}"):</p>
            <div class="mt-2.5 space-y-2">
              ${matches
                .slice(0, 2)
                .map(
                  (m) => `
                <a href="/destinos/${m.slug}" class="block rounded-xl border border-[#E5DFD3] bg-[#F7F5F0]/50 p-2.5 transition hover:border-[#D6A43A] hover:shadow-xs">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#3A010A]">${m.pueblo} · ${m.anfitrion}</span>
                  <h4 class="font-display text-xs font-bold text-[#080B14] mt-0.5">${m.titulo}</h4>
                  <p class="text-[11px] font-semibold text-[#A65B3F] mt-1">${m.precio}</p>
                  <span class="mt-1 text-[10px] font-bold text-[#3A010A] underline block">Ver opciones y reservar →</span>
                </a>
              `
                )
                .join("")}
            </div>
          </div>
        `;
        messagesArea.appendChild(botReply);
        messagesArea.scrollTop = messagesArea.scrollHeight;
      }, 650);
    }

    function sendUserQuery(text) {
      if (!text.trim()) return;
      const userBubble = document.createElement("div");
      userBubble.className = "flex flex-col items-end";
      userBubble.innerHTML = `<div class="max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed bg-[#3A010A] text-white rounded-br-xs"><p>${text}</p></div>`;
      messagesArea.appendChild(userBubble);
      chatInput.value = "";
      messagesArea.scrollTop = messagesArea.scrollHeight;
      offerRecommendations(text);
    }

    document.querySelectorAll(".chat-budget-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tier = btn.getAttribute("data-chat-budget");
        highlightBudgetPill(tier);
        offerRecommendations(btn.textContent.trim(), tier);
      });
    });

    document.getElementById("chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      sendUserQuery(chatInput.value);
    });

    document.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => sendUserQuery(btn.textContent.trim()));
    });

    document.getElementById("close-chat-btn").addEventListener("click", () => {
      chatWindow.classList.add("hidden");
    });

    document.getElementById("hero-ai-offer-btn")?.addEventListener("click", () => {
      const budgetVal = document.getElementById("hero-presupuesto")?.value || "todos";
      const destVal = document.getElementById("hero-destino")?.value || "todos";
      chatWindow.classList.remove("hidden");
      offerRecommendations(destVal === "todos" ? "Valles Calchaquíes" : destVal, budgetVal);
    });

    Array.from(document.querySelectorAll("button")).forEach((btn) => {
      if (btn.textContent.includes("Chatear con la Guía IA") || btn.textContent.includes("Chat with AI Guide")) {
        btn.addEventListener("click", () => {
          const budgetVal = document.getElementById("hero-presupuesto")?.value || "todos";
          chatWindow.classList.remove("hidden");
          highlightBudgetPill(budgetVal);
          document.getElementById("chat-input")?.focus();
        });
      }
    });
  }

  triggerBtn.addEventListener("click", () => {
    chatWindow.classList.toggle("hidden");
    if (!chatWindow.classList.contains("hidden")) {
      document.getElementById("chat-input")?.focus();
    }
  });
}

// 6. GOOGLE MAPS INTERACTIVO (CACHI POR DEFECTO)
function initGoogleMapSwitcher() {
  const buttons = document.querySelectorAll("[data-map-query]");
  const iframe = document.getElementById("kuntur-google-map");
  const extLink = document.getElementById("gmaps-external-link");
  if (buttons.length === 0 || !iframe) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.getAttribute("data-map-query");
      iframe.setAttribute(
        "src",
        `https://maps.google.com/maps?q=${q}&t=&z=13&ie=UTF8&iwloc=&output=embed`
      );
      extLink?.setAttribute("href", `https://www.google.com/maps/search/?api=1&query=${q}`);

      buttons.forEach((b) => {
        b.classList.remove("bg-[#3A010A]", "text-white", "border-[#D6A43A]/45", "shadow-sm");
        b.classList.add("bg-white", "text-[#080B14]");
      });
      btn.classList.add("bg-[#3A010A]", "text-white", "border-[#D6A43A]/45", "shadow-sm");
      btn.classList.remove("bg-white", "text-[#080B14]");
    });
  });
}

// 7. FILTRADO DE DESTINOS EN HOME
function initDestinosFilter() {
  const searchInput = document.querySelector('input[aria-label="Buscar destinos"]');
  const regionButtons = Array.from(document.querySelectorAll("#destinos button")).filter((b) => {
    const text = b.textContent.trim();
    return ["Todas", "All", "Valles Calchaquíes", "Puna", "Yungas", "Valle de Lerma", "Chaco Salteño"].includes(text);
  });

  const cards = Array.from(document.querySelectorAll("a[data-destino-region]"));
  if (cards.length === 0) return;

  let currentRegion = "Todas";
  let currentQuery = "";

  function applyFilter() {
    cards.forEach((card) => {
      const cardRegion = card.getAttribute("data-destino-region") || "";
      const cardText = card.innerText.toLowerCase();
      const matchesRegion = currentRegion === "Todas" || currentRegion === "All" || cardRegion === currentRegion;
      const matchesQuery = !currentQuery || cardText.includes(currentQuery);
      card.style.display = matchesRegion && matchesQuery ? "" : "none";
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentQuery = e.target.value.trim().toLowerCase();
      applyFilter();
    });
  }

  regionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentRegion = btn.textContent.trim();
      regionButtons.forEach((b) => {
        b.classList.remove("bg-[#3A010A]", "text-white", "border-[#D6A43A]/40");
        b.classList.add("bg-[#F7F5F0]", "text-[#080B14]");
      });
      btn.classList.add("bg-[#3A010A]", "text-white", "border-[#D6A43A]/40");
      btn.classList.remove("bg-[#F7F5F0]", "text-[#080B14]");
      applyFilter();
    });
  });
}

// 8. PLANIFICADOR INTELIGENTE INLINE
function initRecomendadorInline() {
  const textarea =
    document.querySelector('textarea[aria-label*="Contanos qué querés vivir"]') ||
    document.querySelector("section#ia-trip textarea, section textarea");
  if (!textarea) return;

  const form = textarea.closest("form");
  const btn = form?.querySelector('button[type="submit"]');
  if (!btn) return;

  form.querySelectorAll('button[type="button"]').forEach((exBtn) => {
    exBtn.addEventListener("click", () => {
      textarea.value = exBtn.textContent.trim();
      textarea.focus();
    });
  });

  let resultContainer = document.getElementById("kuntur-recomendaciones");
  if (!resultContainer) {
    resultContainer = document.createElement("div");
    resultContainer.id = "kuntur-recomendaciones";
    resultContainer.className = "mt-6 space-y-4";
    form.parentElement.appendChild(resultContainer);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lugar = document.querySelector('select[aria-label="Lugar de interés"]')?.value || "Valles Calchaquíes";
    const duracion = document.querySelector('select[aria-label="Duración del viaje"]')?.value || "3 días";
    const personas = document.querySelector('select[aria-label="Cantidad de personas"]')?.value || "2 personas";
    const presupuesto = document.querySelector('select[aria-label="Presupuesto estimado"]')?.value || "Intermedio";
    const deseo = textarea.value.trim() || `${lugar} en ${duracion} para ${personas}`;

    btn.disabled = true;
    const orig = btn.innerHTML;
    btn.innerHTML = `Diseñando tu viaje...`;

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = orig;
      resultContainer.innerHTML = `
        <div class="mt-6 border-t border-[#E5DFD3] pt-6">
          <p class="font-serif-quote text-xl italic font-semibold text-[#3A010A]">
            “Propuesta curada para tu viaje (${duracion}, ${personas}, ${presupuesto} en ${lugar}):”
          </p>
          <p class="text-xs text-muted-foreground mt-1 mb-4">Basado en tu consulta: "${deseo}"</p>
          <div class="grid gap-4 lg:grid-cols-3">
            <div class="rounded-2xl border border-[#E5DFD3] bg-[#F7F5F0]/50 p-5 flex flex-col justify-between">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#3A010A]">Cafayate · Vinos y bodegas</span>
                <h4 class="font-display font-bold text-[#080B14] text-base mt-1">Ruta del Torrontés entre viñedos</h4>
                <p class="text-xs text-muted-foreground mt-2 leading-relaxed">Degustación guiada en bodegas boutique rodeadas de montañas rojizas.</p>
              </div>
              <a href="/destinos/cafayate" class="mt-4 text-xs font-bold text-[#3A010A] hover:underline">Ver destino y alojamientos →</a>
            </div>
            <div class="rounded-2xl border border-[#E5DFD3] bg-[#F7F5F0]/50 p-5 flex flex-col justify-between">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#3A010A]">Seclantás · Cultura & Aventura</span>
                <h4 class="font-display font-bold text-[#080B14] text-base mt-1">Telar criollo del poncho y Quebrada del Acsibi</h4>
                <p class="text-xs text-muted-foreground mt-2 leading-relaxed">Encuentro con maestros teleros en el Camino de los Artesanos y cañones de arenisca.</p>
              </div>
              <a href="/destinos/seclantas" class="mt-4 text-xs font-bold text-[#3A010A] hover:underline">Ver destino y alojamientos →</a>
            </div>
            <div class="rounded-2xl border border-[#E5DFD3] bg-[#F7F5F0]/50 p-5 flex flex-col justify-between">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#3A010A]">Cachi · Patrimonio & Gastronomía</span>
                <h4 class="font-display font-bold text-[#080B14] text-base mt-1">Caminata patrimonial y sabores de Cachi Adentro</h4>
                <p class="text-xs text-muted-foreground mt-2 leading-relaxed">Casas coloniales de adobe blanco frente al Nevado y cocina regional.</p>
              </div>
              <a href="/destinos/cachi" class="mt-4 text-xs font-bold text-[#3A010A] hover:underline">Ver destino y alojamientos →</a>
            </div>
          </div>
        </div>
      `;
      resultContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 650);
  });
}

// 9. FILTRADO DE EXPERIENCIAS EN /experiencias
function initExperienciasFilter() {
  const searchInput = document.querySelector('input[aria-label="Buscar experiencias"]');
  const cards = Array.from(document.querySelectorAll("article[data-experiencia-categoria]"));
  if (cards.length === 0) return;

  const catButtons = Array.from(document.querySelectorAll("#catalogo button")).filter(
    (b) => !b.hasAttribute("data-experiencia-titulo")
  );

  let currentCat = "Todas";
  let currentQuery = "";

  const params = new URLSearchParams(window.location.search);
  const paramCat = params.get("categoria");
  if (paramCat) currentCat = paramCat;

  function applyFilter() {
    cards.forEach((card) => {
      const cat = card.getAttribute("data-experiencia-categoria") || "";
      const text = card.innerText.toLowerCase();
      const matchesCat = currentCat === "Todas" || cat === currentCat;
      const matchesQ = !currentQuery || text.includes(currentQuery);
      card.style.display = matchesCat && matchesQ ? "" : "none";
    });
  }

  function highlightActiveCat() {
    catButtons.forEach((b) => {
      const active = b.textContent.trim() === currentCat;
      if (active) {
        b.classList.add("bg-[#3A010A]", "text-white", "border-[#D6A43A]/40");
        b.classList.remove("bg-white", "text-[#080B14]");
      } else {
        b.classList.remove("bg-[#3A010A]", "text-white", "border-[#D6A43A]/40");
        b.classList.add("bg-white", "text-[#080B14]");
      }
    });
  }

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCat = btn.textContent.trim();
      highlightActiveCat();
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentQuery = e.target.value.trim().toLowerCase();
      applyFilter();
    });
  }

  highlightActiveCat();
  applyFilter();
}

// 10. FILTRADO DE EVENTOS EN /eventos
function initEventosFilter() {
  const buttons = document.querySelectorAll("[data-evento-filter]");
  const cards = document.querySelectorAll("[data-evento-card]");
  if (buttons.length === 0 || cards.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.getAttribute("data-evento-filter");
      buttons.forEach((b) => {
        b.classList.remove("bg-[#3A010A]", "text-white", "border-[#D6A43A]/45", "shadow-sm");
        b.classList.add("bg-white", "text-[#080B14]");
      });
      btn.classList.add("bg-[#3A010A]", "text-white", "border-[#D6A43A]/45", "shadow-sm");
      btn.classList.remove("bg-white", "text-[#080B14]");

      cards.forEach((c) => {
        const temp = c.getAttribute("data-evento-temporada");
        const isCachi = c.getAttribute("data-evento-cachi") === "true";
        let show = true;
        if (f === "Cachi") show = isCachi;
        else if (f !== "Todas") show = temp === f;
        c.style.display = show ? "" : "none";
      });
    });
  });
}

// 11. CALCULADORA DE PRESUPUESTO EN /precios
function initPreciosCalculator() {
  const nivelEl = document.getElementById("calc-nivel");
  const nochesEl = document.getElementById("calc-noches");
  const personasEl = document.getElementById("calc-personas");
  const destinoEl = document.getElementById("calc-destino");
  if (!nivelEl || !nochesEl || !personasEl) return;

  function recalc() {
    const nivel = nivelEl.value;
    const noches = Math.max(1, Number(nochesEl.value) || 1);
    const personas = Math.max(1, Number(personasEl.value) || 1);
    const tarifaNoche = nivel === "economico" ? 58000 : nivel === "intermedio" ? 88000 : 145000;
    const actDia = nivel === "economico" ? 18000 : nivel === "intermedio" ? 28000 : 48000;
    const hab = Math.max(1, Math.ceil(personas / 2));
    const totalAloj = tarifaNoche * noches * hab;
    const totalExp = actDia * noches * personas;
    const total = totalAloj + totalExp;

    const fmt = (n) => "$" + n.toLocaleString("es-AR") + " ARS";
    document.getElementById("calc-aloj-ars").textContent = fmt(totalAloj);
    document.getElementById("calc-exp-ars").textContent = fmt(totalExp);
    document.getElementById("calc-total-ars").textContent = fmt(total);
  }

  [nivelEl, nochesEl, personasEl].forEach((el) => el.addEventListener("input", recalc));

  document.getElementById("calc-ai-btn")?.addEventListener("click", () => {
    const trigger = document.querySelector('button[aria-label="Abrir chat Recomendador IA"]');
    trigger?.click();
    const budgetTier = nivelEl.value;
    const destName = destinoEl?.value || "Cachi";
    setTimeout(() => {
      document.querySelector(`.chat-budget-btn[data-chat-budget="${budgetTier}"]`)?.click();
      const input = document.getElementById("chat-input");
      if (input) input.value = `Opciones en ${destName} para ${personasEl.value} personas`;
    }, 100);
  });
}

// 12. MAPA INTELIGENTE & TRAZADOR DE RUTAS EN /mapa-inteligente
function initMapaInteligente() {
  const isMapaPage = window.location.pathname.includes("mapa-inteligente") || document.querySelector(".kuntur-custom-pin") || document.getElementById("kuntur-map-root");
  if (!isMapaPage) return;

  // Cargar Leaflet JS dinámicamente si falta
  function loadLeaflet(callback) {
    if (window.L) {
      callback();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = callback;
    document.head.appendChild(script);
  }

  loadLeaflet(() => {
    // Si ya está inicializado por React, no duplicar
    const container = document.querySelector(".leaflet-container") || document.querySelector("[ref='containerRef']") || document.getElementById("kuntur-leaflet-map");
    // Añadir listener para registrar clics en WhatsApp y reservas
    document.querySelectorAll("a[href*='wa.me']").forEach((a) => {
      a.addEventListener("click", () => {
        try {
          const raw = localStorage.getItem("kuntur_analytics_v1") || "{}";
          const data = JSON.parse(raw);
          if (!data.clicsWhatsApp) data.clicsWhatsApp = [];
          data.clicsWhatsApp.push({
            id: "wa-" + Date.now(),
            fecha: new Date().toLocaleDateString("es-AR"),
            establecimiento: a.getAttribute("data-establecimiento") || "Prestador Cachi",
            tipo: "Clic directo",
          });
          localStorage.setItem("kuntur_analytics_v1", JSON.stringify(data));
        } catch (e) {}
      });
    });
  });
}

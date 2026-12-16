/* Editá estos datos antes de publicar. */
const CONTACT = {
  email: "gonzalomendezdev@gmail.com",
  whatsapp: "",
  upwork: "",
  fiverr: "",
  repo: "https://github.com/coweringg/ai-app-rescue-demo"
};

const I18N = {
  es: {
    title: "Rescate Exprés — arreglo tu app hecha con IA en 24–48 h",
    meta_desc: "Arreglo el bloqueo que no te deja publicar tu app hecha con IA (Lovable, Bolt, Replit, Cursor, Claude Code): deploy, auth, Supabase RLS, pagos. Precio fijo, 24–48 h.",
    skip: "Saltar al contenido",
    brand: "Rescate Exprés",
    nav_offer: "Oferta",
    nav_demo: "Demo",
    nav_process: "Proceso",
    nav_faq: "FAQ",
    hero_kicker: "Servicio independiente · apps hechas con IA",
    hero_title: "Tu app hecha con IA no está rota. Está trabada en un bloqueo.",
    hero_lede: "Arreglo en 24–48 h lo que no te deja publicar: deploy, login, Supabase RLS, pagos o webhooks. Precio fijo, alcance por escrito y una verificación que podés ver.",
    hero_cta: "Contar mi bloqueo — diagnóstico gratis",
    hero_cta2: "Ver un rescate (demo)",
    hero_micro: "15 min sin costo · Si no puedo resolverlo, te lo digo antes de cobrar.",
    ticket_label: "RESCATE #001",
    ticket_status: "EN TALLER",
    ticket_symptom_label: "Síntoma",
    ticket_symptom: "Deploy falla · RLS abierto · webhook caído",
    ticket_stack_label: "Stack",
    ticket_scope_label: "Alcance",
    ticket_scope: "1 bloqueo · precio fijo",
    ticket_time_label: "Plazo",
    ticket_time: "24–48 horas",
    ticket_total_label: "INVERSIÓN",
    ticket_total_note: "USD · lanzamiento",
    ticket_note: "Pagás 50% para reservar el cupo. Si no resuelvo el bloqueo acordado, te devuelvo el anticipo.",
    sec1_label: "SÍNTOMAS",
    pains_title: "¿Te suena alguno de estos?",
    pains_intro: "Las apps hechas con IA suelen funcionar en el demo y romperse con usuarios reales. Estos son los frenos que más veo.",
    pain1_title: "El deploy falla y no sabés qué variable falta.",
    pain1_text: "Anda en tu máquina, pero en producción no. Reviso build, entorno, dominio y logs.",
    pain2_title: "Entrás y no ves tus datos (o ves los de otro).",
    pain2_text: "Síntomas típicos de auth mal configurada o políticas RLS abiertas en Supabase.",
    pain3_title: "Stripe cobra, pero el plan no se activa.",
    pain3_text: "Webhooks que no llegan, firmas mal verificadas o eventos duplicados.",
    pain4_title: "La IA arregla una cosa y rompe dos.",
    pain4_text: "Hago un arreglo acotado, con prueba antes/después, sin tocar lo que ya funciona.",
    sec2_label: "OFERTA",
    offer_title: "Tres formas de trabajar",
    offer_intro: "Empezá por un bloqueo. Si tu app necesita más, te lo digo después del diagnóstico, antes de cobrarte.",
    plan1_badge: "PRIMEROS 3 CLIENTES",
    plan1_name: "Rescate Exprés",
    plan1_for: "Para destrabar tu lanzamiento ya.",
    plan1_price_note: "USD · precio de lanzamiento (después $149)",
    plan1_f1: "1 bloqueo concreto: deploy, auth, RLS, webhook o error que rompe un flujo",
    plan1_f2: "Diagnóstico + arreglo + verificación antes/después",
    plan1_f3: "Entrega en 24–48 h",
    plan1_f4: "Nota de qué se tocó y qué no",
    plan1_f5: "Si no lo resuelvo, te devuelvo el anticipo",
    plan1_cta: "Reservar cupo",
    plan2_badge: "PARA LANZAR EN SERIO",
    plan2_name: "Puesta a punto",
    plan2_for: "Para salir a producción con lo básico cubierto.",
    plan2_price: "desde $499 USD",
    plan2_f1: "Hasta 3 bloqueos + revisión de seguridad básica",
    plan2_f2: "Deploy, auth y pagos funcionando",
    plan2_f3: "Checklist de lanzamiento y backups",
    plan2_f4: "3–5 días hábiles",
    plan2_cta: "Consultar mi caso",
    plan3_badge: "DESPUÉS DEL RESCATE",
    plan3_name: "Plan Cuidado",
    plan3_for: "Para que siga vivo cuando ya está publicado.",
    plan3_price_note: "USD / mes",
    plan3_f1: "Backups y monitoreo básico",
    plan3_f2: "2 cambios chicos al mes",
    plan3_f3: "Soporte por email o WhatsApp en horario acordado",
    plan3_f4: "Sin permanencia mínima",
    plan3_cta: "Hablar del plan",
    offer_note: "Precios en USD. Dominio, hosting y créditos de IA se pagan aparte y quedan a tu nombre. El diagnóstico inicial de 15 min no se cobra.",
    sec3_label: "DEMO",
    demo_title: "Así se ve un rescate, antes y después",
    demo_intro: "Armé una app de turnos de demostración con tres fallos típicos de vibe coding: un endpoint que devolvía las reservas de otro usuario, la configuración con el secreto del webhook expuesto y un webhook de pago que aceptaba cualquier monto sin firma. Esto es lo que reporta la verificación.",
    demo_before_btn: "Antes (roto)",
    demo_after_btn: "Después (arreglado)",
    demo_note: "Caso demostrativo propio, no es un cliente real. El código y el script de verificación están disponibles a pedido; con clientes reales comparto capturas solo con permiso.",
    demo_code: "Ver el código del demo",
    demo_video_show: "Ver el video demo (90 s)",
    demo_video_hide: "Ocultar video",
    demo_video_fallback: "Tu navegador no puede reproducir el video.",
    demo_video_download: "Descargar el video (MP4)",
    sec4_label: "PROCESO",
    process_title: "Cómo funciona",
    step1_title: "Me contás el bloqueo",
    step1_text: "15 min por mensaje o llamada. Stack, error exacto y qué ya probaste. Si no puedo ayudarte, te lo digo ahí mismo.",
    step2_title: "Acordamos alcance y precio",
    step2_text: "Un mensaje con qué voy a hacer, qué no incluye, plazo y precio. 50% para reservar el cupo; el resto al entregar.",
    step3_title: "Arreglo, verifico y te muestro",
    step3_text: "Trabajo sobre una copia o rama, con backup. Te entrego video o captura del antes/después y una nota de qué cambió.",
    limits_title: "Lo que no hago",
    limits_1: "No construyo apps nuevas de cero.",
    limits_2: "No hago guardias 24/7.",
    limits_3: "No agarro trabajos que no puedo resolver: si tu app necesita un rescate mayor, te lo digo antes de cobrar.",
    sec5_label: "PREGUNTAS",
    faq_title: "Preguntas frecuentes",
    q1: "¿Y si no sé qué está roto?",
    a1: "Normal. Me contás qué estabas haciendo cuando se rompió y qué error ves. El diagnóstico de 15 min es gratis y de ahí sale el alcance.",
    q2: "¿Necesitás acceso a mi Supabase o a mi repo?",
    a2: "Solo después de acordar alcance y precio. Pido el acceso mínimo, trabajo sobre una copia o rama y con backup de la base. Podés revocar el acceso al terminar.",
    q3: "¿Trabajás con Lovable, Bolt, Replit, Cursor, Claude Code o v0?",
    a3: "Sí, y también con Next.js, React, Node, Supabase, Stripe y sitios estáticos. Si tu app usa otra cosa, preguntá sin compromiso.",
    q4: "¿Cómo cobrás?",
    a4: "En trabajos directos: 50% adelantado y 50% al entregar, por PayPal, Stripe o Wise según tu país. En Upwork o Fiverr uso el sistema de pagos de la plataforma.",
    q5: "¿Y si no lo podés arreglar?",
    a5: "Si no logro reproducir o resolver el bloqueo acordado, te devuelvo el anticipo. Si veo que el problema es más grande que un bloqueo, te lo digo antes de empezar.",
    q6: "¿Hacés sitios o apps nuevas?",
    a6: "No es mi foco ahora. Sí hago landings express para negocios locales ($99–$149) y widgets interactivos para streamers. Contame qué necesitás y te digo si encaja.",
    q7: "¿Trabajás en español e inglés?",
    a7: "Sí, en los dos idiomas.",
    sec6_label: "CONTACTO",
    contact_title: "¿Tu app está trabada? Contame en dos líneas.",
    contact_text: "Escribime con estos tres datos: 1) qué herramienta usaste, 2) qué error o síntoma ves y 3) desde cuándo. Te respondo en menos de 24 h hábiles.",
    contact_email: "Escribirme por email",
    contact_whatsapp: "Escribirme por WhatsApp",
    contact_micro: "Diagnóstico de 15 min sin costo · Quedan 3 cupos a precio de lanzamiento.",
    footer_legal: "Rescate Exprés · Servicio independiente. No está afiliado a Lovable, Bolt, Replit, Cursor, Anthropic, Supabase ni Stripe. Las marcas mencionadas pertenecen a sus respectivos dueños.",
    footer_updated: "Actualizado diciembre 2026",
    back_top: "Volver arriba",
    email_subject: "Rescate Exprés: mi app está trabada",
    email_body: "Hola, te escribo por el rescate de mi app.\n\n1) Herramienta que usé: \n2) Error o síntoma que veo: \n3) Desde cuándo: \n\nGracias.",
    demo_before_title: "Vista de Ana · GET /api/bookings",
    demo_badge_before: "ROTO",
    demo_badge_after: "ARREGLADO",
    demo_bookings_title: "Reservas que recibe Ana",
    demo_checks_title: "Verificación automática",
    demo_owner_you: "Ana (vos)",
    demo_owner_other: "Beto (otro usuario)",
    demo_paid: "Pagado",
    demo_pending: "Pendiente",
    demo_paid_unsigned: "Pagado sin firma",
    service_cut: "Corte",
    service_color: "Color",
    service_styling: "Peinado",
    check_before_1: "IDOR: Ana recibe 4 reservas; 2 son de Beto.",
    check_before_2: "Secreto expuesto: /api/config devuelve webhookSecret.",
    check_before_3: "Webhook sin firma: aceptado (200).",
    check_before_4: "Webhook con monto falso ($1 por una reserva de $25): aceptado.",
    check_after_1: "Aislamiento: Ana solo recibe sus 2 reservas.",
    check_after_2: "Config pública sin secretos.",
    check_after_3: "Webhook sin firma o con monto incorrecto: rechazado (401/400).",
    check_after_4: "Webhook con firma HMAC válida y monto exacto: aceptado (200).",
    demo_meta_before: "Modo roto · 0/4 controles OK · demo local",
    demo_meta_after: "Modo arreglado · 4/4 controles OK · demo local"
  },
  en: {
    title: "Rescue Express — I fix your AI-built app in 24–48 h",
    meta_desc: "I fix the one blocker keeping your AI-built app (Lovable, Bolt, Replit, Cursor, Claude Code) from shipping: deploy, auth, Supabase RLS, payments. Flat fee, 24–48 h.",
    skip: "Skip to content",
    brand: "Rescue Express",
    nav_offer: "Pricing",
    nav_demo: "Demo",
    nav_process: "Process",
    nav_faq: "FAQ",
    hero_kicker: "Independent service · AI-built apps",
    hero_title: "Your AI-built app isn’t broken. It’s stuck on one blocker.",
    hero_lede: "I fix in 24–48 h what’s keeping you from shipping: deploy, login, Supabase RLS, payments or webhooks. Flat fee, written scope and a verification you can see.",
    hero_cta: "Tell me what’s stuck — free diagnosis",
    hero_cta2: "See a rescue (demo)",
    hero_micro: "Free 15 min · If I can’t fix it, I’ll tell you before charging.",
    ticket_label: "RESCUE #001",
    ticket_status: "IN THE SHOP",
    ticket_symptom_label: "Symptom",
    ticket_symptom: "Deploy fails · RLS wide open · webhook down",
    ticket_stack_label: "Stack",
    ticket_scope_label: "Scope",
    ticket_scope: "1 blocker · flat fee",
    ticket_time_label: "Turnaround",
    ticket_time: "24–48 hours",
    ticket_total_label: "PRICE",
    ticket_total_note: "USD · launch price",
    ticket_note: "Pay 50% to hold the slot. If I can’t fix the agreed blocker, you get your deposit back.",
    sec1_label: "SYMPTOMS",
    pains_title: "Any of these sound familiar?",
    pains_intro: "AI-built apps tend to work in the demo and break with real users. These are the blockers I see most.",
    pain1_title: "The deploy fails and you can’t find the missing variable.",
    pain1_text: "It runs on your machine, not in production. I check the build, environment, domain and logs.",
    pain2_title: "You log in and can’t see your data (or you see someone else’s).",
    pain2_text: "Typical signs of misconfigured auth or open RLS policies in Supabase.",
    pain3_title: "Stripe charges the card, but the plan never activates.",
    pain3_text: "Webhooks that never arrive, signatures not verified or duplicated events.",
    pain4_title: "AI fixes one thing and breaks two.",
    pain4_text: "I make a bounded fix, with before/after proof, without touching what already works.",
    sec2_label: "PRICING",
    offer_title: "Three ways to work together",
    offer_intro: "Start with one blocker. If your app needs more, I’ll tell you after the diagnosis, before charging you.",
    plan1_badge: "FIRST 3 CLIENTS",
    plan1_name: "Rescue Express",
    plan1_for: "To unblock your launch right now.",
    plan1_price_note: "USD · launch price (then $149)",
    plan1_f1: "1 concrete blocker: deploy, auth, RLS, webhook or a bug breaking a core flow",
    plan1_f2: "Diagnosis + fix + before/after verification",
    plan1_f3: "Delivered in 24–48 h",
    plan1_f4: "A note on what changed and what didn’t",
    plan1_f5: "If I can’t fix it, you get your deposit back",
    plan1_cta: "Book a slot",
    plan2_badge: "FOR A REAL LAUNCH",
    plan2_name: "Launch Tune-Up",
    plan2_for: "To go to production with the basics covered.",
    plan2_price: "from $499 USD",
    plan2_f1: "Up to 3 blockers + basic security review",
    plan2_f2: "Deploy, auth and payments working",
    plan2_f3: "Launch checklist and backups",
    plan2_f4: "3–5 business days",
    plan2_cta: "Ask about my app",
    plan3_badge: "AFTER THE RESCUE",
    plan3_name: "Care Plan",
    plan3_for: "To keep it alive once it’s live.",
    plan3_price_note: "USD / month",
    plan3_f1: "Backups and basic monitoring",
    plan3_f2: "2 small changes per month",
    plan3_f3: "Email or WhatsApp support during agreed hours",
    plan3_f4: "No minimum term",
    plan3_cta: "Ask about the plan",
    offer_note: "Prices in USD. Domain, hosting and AI credits are paid separately and stay in your name. The initial 15-min diagnosis is free.",
    sec3_label: "DEMO",
    demo_title: "What a rescue looks like, before and after",
    demo_intro: "I built a demo booking app with three typical vibe-coding failures: an endpoint returning another user’s bookings, config exposing the webhook secret, and a payment webhook accepting any amount with no signature. This is what the verification reports.",
    demo_before_btn: "Before (broken)",
    demo_after_btn: "After (fixed)",
    demo_note: "My own demo case, not a real client. The code and verification script are available on request; for real clients I only share screenshots with permission.",
    demo_code: "View the demo code",
    demo_video_show: "Watch the 90-second demo video",
    demo_video_hide: "Hide video",
    demo_video_fallback: "Your browser can't play the video.",
    demo_video_download: "Download the video (MP4)",
    sec4_label: "PROCESS",
    process_title: "How it works",
    step1_title: "You tell me what’s stuck",
    step1_text: "15 min by message or call. Stack, exact error and what you already tried. If I can’t help, I’ll tell you right there.",
    step2_title: "We agree on scope and price",
    step2_text: "One message with what I’ll do, what’s excluded, deadline and price. 50% to hold the slot; the rest on delivery.",
    step3_title: "I fix, verify and show you",
    step3_text: "I work on a copy or branch, with backups. You get a video or before/after capture and a note on what changed.",
    limits_title: "What I don’t do",
    limits_1: "I don’t build new apps from scratch.",
    limits_2: "I don’t do 24/7 on-call.",
    limits_3: "I don’t take jobs I can’t solve: if your app needs a bigger rescue, I’ll tell you before charging.",
    sec5_label: "QUESTIONS",
    faq_title: "Frequently asked questions",
    q1: "What if I don’t know what’s broken?",
    a1: "That’s normal. Tell me what you were doing when it broke and what error you see. The 15-min diagnosis is free and the scope comes from there.",
    q2: "Do you need access to my Supabase or repo?",
    a2: "Only after we agree on scope and price. I ask for the minimum access, work on a copy or branch and take a database backup. You can revoke access when we’re done.",
    q3: "Do you work with Lovable, Bolt, Replit, Cursor, Claude Code or v0?",
    a3: "Yes, and also Next.js, React, Node, Supabase, Stripe and static sites. If your app uses something else, ask — no strings attached.",
    q4: "How do you get paid?",
    a4: "Direct jobs: 50% upfront and 50% on delivery via PayPal, Stripe or Wise depending on your country. On Upwork or Fiverr I use the platform’s payment system.",
    q5: "What if you can’t fix it?",
    a5: "If I can’t reproduce or fix the agreed blocker, you get your deposit back. If I see the problem is bigger than one blocker, I’ll tell you before starting.",
    q6: "Do you build new sites or apps?",
    a6: "That’s not my focus right now. I do express landing pages for local businesses ($99–$149) and interactive widgets for streamers. Tell me what you need and I’ll say whether it fits.",
    q7: "Do you work in Spanish and English?",
    a7: "Yes, both.",
    sec6_label: "CONTACT",
    contact_title: "Is your app stuck? Tell me in two lines.",
    contact_text: "Send me three things: 1) which tool you used, 2) what error or symptom you see and 3) since when. I reply within 24 business hours.",
    contact_email: "Email me",
    contact_whatsapp: "Message me on WhatsApp",
    contact_micro: "Free 15-min diagnosis · 3 launch-price slots left.",
    footer_legal: "Rescue Express · Independent service. Not affiliated with Lovable, Bolt, Replit, Cursor, Anthropic, Supabase or Stripe. All trademarks belong to their respective owners.",
    footer_updated: "Updated December 2026",
    back_top: "Back to top",
    email_subject: "Rescue Express: my app is stuck",
    email_body: "Hi, I’m writing about rescuing my app.\n\n1) Tool I used: \n2) Error or symptom I see: \n3) Since when: \n\nThanks.",
    demo_before_title: "Ana's view · GET /api/bookings",
    demo_badge_before: "BROKEN",
    demo_badge_after: "FIXED",
    demo_bookings_title: "Bookings Ana receives",
    demo_checks_title: "Automated verification",
    demo_owner_you: "Ana (you)",
    demo_owner_other: "Beto (another user)",
    demo_paid: "Paid",
    demo_pending: "Pending",
    demo_paid_unsigned: "Paid, unsigned",
    service_cut: "Cut",
    service_color: "Color",
    service_styling: "Styling",
    check_before_1: "IDOR: Ana receives 4 bookings; 2 belong to Beto.",
    check_before_2: "Leaked secret: /api/config returns webhookSecret.",
    check_before_3: "Unsigned webhook: accepted (200).",
    check_before_4: "Webhook with fake amount ($1 for a $25 booking): accepted.",
    check_after_1: "Isolation: Ana only receives her 2 bookings.",
    check_after_2: "Public config carries no secrets.",
    check_after_3: "Unsigned webhook or wrong amount: rejected (401/400).",
    check_after_4: "Valid HMAC signature and exact amount: accepted (200).",
    demo_meta_before: "Broken mode · 0/4 checks OK · local demo",
    demo_meta_after: "Fixed mode · 4/4 checks OK · local demo"
  }
};

const BOOKINGS = {
  b1: { owner: "ana", service: "service_cut", amount: "$30" },
  b2: { owner: "beto", service: "service_color", amount: "$60" },
  b3: { owner: "ana", service: "service_styling", amount: "$25" },
  b4: { owner: "beto", service: "service_cut", amount: "$30" }
};

let currentLang = "es";
let demoView = "before";

function urlParams() {
  try {
    return new URLSearchParams(window.location.search);
  } catch (error) {
    return new URLSearchParams();
  }
}

function syncUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    params.set("lang", currentLang);
    params.set("view", demoView);
    history.replaceState(null, "", "?" + params.toString() + window.location.hash);
  } catch (error) {
    /* history no disponible */
  }
}

function detectLang() {
  const fromUrl = urlParams().get("lang");
  if (fromUrl === "es" || fromUrl === "en") return fromUrl;
  try {
    const stored = localStorage.getItem("rescate-lang");
    if (stored === "es" || stored === "en") return stored;
  } catch (error) {
    /* almacenamiento no disponible */
  }
  return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || (I18N.es[key] || key);
}

function renderDemo() {
  const panel = document.getElementById("demo-panel");
  if (!panel) return;
  const after = demoView === "after";
  const ids = after ? ["b1", "b3"] : ["b1", "b2", "b3", "b4"];
  const rows = ids.map((id) => {
    const b = BOOKINGS[id];
    const other = b.owner === "beto";
    const ownerLabel = other ? t("demo_owner_other") : t("demo_owner_you");
    const ownerClass = other ? "owner-other" : "owner-you";
    let stateClass = "state-paid";
    let stateLabel = t("demo_paid");
    if (after) {
      stateClass = "state-paid";
    } else if (id === "b3") {
      stateClass = "state-bad";
      stateLabel = t("demo_paid_unsigned");
    } else if (id === "b2") {
      stateClass = "state-pending";
      stateLabel = t("demo_pending");
    }
    return (
      '<div class="booking">' +
      '<span class="id">' + id + "</span>" +
      '<span class="service">' + t(b.service) + ' · <span class="' + ownerClass + '">' + ownerLabel + "</span></span>" +
      '<span class="amount">' + b.amount + "</span>" +
      '<span class="state ' + stateClass + '">' + stateLabel + "</span>" +
      "</div>"
    );
  }).join("");

  const checks = (after
    ? ["check_after_1", "check_after_2", "check_after_3", "check_after_4"]
    : ["check_before_1", "check_before_2", "check_before_3", "check_before_4"]
  ).map((key) =>
    '<li class="' + (after ? "check-ok" : "check-fail") + '">' +
        '<span class="mark" aria-hidden="true">' + (after ? "✓" : "✕") + "</span>" +
    "<span>" + t(key) + "</span></li>"
  ).join("");

  panel.innerHTML =
    '<div class="demo-head">' +
      '<span class="demo-head-title">' + t(after ? "demo_before_title" : "demo_before_title") + "</span>" +
      '<span class="tag ' + (after ? "tag-ok" : "tag-bad") + '">' + t(after ? "demo_badge_after" : "demo_badge_before") + "</span>" +
    "</div>" +
    '<div class="demo-grid">' +
      '<div class="demo-col"><h3>' + t("demo_bookings_title") + "</h3>" + rows + "</div>" +
      '<div class="demo-col"><h3>' + t("demo_checks_title") + "</h3>" +
        '<ul class="checklist">' + checks + "</ul></div>" +
    "</div>" +
    '<p class="demo-meta">' + t(after ? "demo_meta_after" : "demo_meta_before") + "</p>";
}

function applyContactLinks() {
  const subject = encodeURIComponent(t("email_subject"));
  const body = encodeURIComponent(t("email_body"));
  const email = CONTACT.email || "";
  const emailHref = "mailto:" + email + "?subject=" + subject + "&body=" + body;
  const emailBtn = document.getElementById("contact-email");
  if (emailBtn) emailBtn.href = emailHref;

  const waBtn = document.getElementById("contact-whatsapp");
  if (waBtn) {
    const number = (CONTACT.whatsapp || "").replace(/\D/g, "");
    if (number) {
      waBtn.hidden = false;
      waBtn.href = "https://wa.me/" + number + "?text=" + encodeURIComponent(t("email_body"));
    } else {
      waBtn.hidden = true;
    }
  }

  const upworkBtn = document.getElementById("contact-upwork");
  if (upworkBtn) {
    if (CONTACT.upwork) {
      upworkBtn.hidden = false;
      upworkBtn.href = CONTACT.upwork;
    } else {
      upworkBtn.hidden = true;
    }
  }

  const fiverrBtn = document.getElementById("contact-fiverr");
  if (fiverrBtn) {
    if (CONTACT.fiverr) {
      fiverrBtn.hidden = false;
      fiverrBtn.href = CONTACT.fiverr;
    } else {
      fiverrBtn.hidden = true;
    }
  }

  const codeWrap = document.getElementById("demo-code");
  const codeLink = codeWrap ? codeWrap.querySelector("a") : null;
  if (codeWrap && codeLink) {
    if (CONTACT.repo) {
      codeWrap.hidden = false;
      codeLink.href = CONTACT.repo;
    } else {
      codeWrap.hidden = true;
    }
  }
}

function updateVideoLabel() {
  const label = document.getElementById("video-toggle-label");
  const toggle = document.getElementById("video-toggle");
  if (!label || !toggle) return;
  const open = toggle.getAttribute("aria-expanded") === "true";
  label.textContent = t(open ? "demo_video_hide" : "demo_video_show");
}

function updateVideoTracks() {
  const video = document.getElementById("demo-video");
  if (!video) return;
  video.querySelectorAll("track").forEach((track) => {
    track.default = track.getAttribute("srclang") === currentLang;
  });
  Array.from(video.textTracks).forEach((track) => {
    track.mode = track.language === currentLang ? "showing" : "disabled";
  });
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "es";
  document.documentElement.lang = currentLang;
  document.title = t("title");
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("meta_desc"));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[currentLang] && typeof I18N[currentLang][key] === "string") {
      el.textContent = I18N[currentLang][key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
  });

  renderDemo();
  applyContactLinks();
  updateVideoLabel();
  updateVideoTracks();
  try {
    localStorage.setItem("rescate-lang", currentLang);
  } catch (error) {
    /* almacenamiento no disponible */
  }
  syncUrl();
}

document.addEventListener("DOMContentLoaded", () => {
  const viewParam = urlParams().get("view");
  if (viewParam === "after" || viewParam === "before") demoView = viewParam;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const videoToggle = document.getElementById("video-toggle");
  const videoWrap = document.getElementById("demo-video-wrap");
  const demoVideo = document.getElementById("demo-video");
  if (videoToggle && videoWrap && demoVideo) {
    demoVideo.addEventListener("loadedmetadata", updateVideoTracks);
    videoToggle.addEventListener("click", () => {
      const willOpen = videoWrap.hidden;
      videoWrap.hidden = !willOpen;
      videoToggle.setAttribute("aria-expanded", String(willOpen));
      updateVideoLabel();
      if (willOpen) {
        const playAttempt = demoVideo.play();
        if (playAttempt && typeof playAttempt.catch === "function") {
          playAttempt.catch(() => {
            /* autoplay bloqueado: el usuario puede darle play */
          });
        }
      } else {
        demoVideo.pause();
      }
    });
  }

  const beforeBtn = document.getElementById("demo-before-btn");
  const afterBtn = document.getElementById("demo-after-btn");
  if (beforeBtn && afterBtn) {
    beforeBtn.addEventListener("click", () => {
      demoView = "before";
      beforeBtn.setAttribute("aria-pressed", "true");
      afterBtn.setAttribute("aria-pressed", "false");
      renderDemo();
      syncUrl();
    });
    afterBtn.addEventListener("click", () => {
      demoView = "after";
      beforeBtn.setAttribute("aria-pressed", "false");
      afterBtn.setAttribute("aria-pressed", "true");
      renderDemo();
      syncUrl();
    });
  }

  applyLanguage(detectLang());
});

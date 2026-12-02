/* =========================================================================
   SITE SETTINGS — edit these first
   ========================================================================= */

const SHOP_NAME   = "Pause Barbier";
const BARBER_NAME = "Zakaria";
const AREA        = "[AREA]";                          // e.g. "le Plateau et Rosemont"
const MAP_QUERY   = "Plateau-Mont-Royal, Montréal, QC"; // general area only, never a street address

const BOOKING_URL = "https://squareup.com/appointments/book/PLACEHOLDER";

const CONTACT = {
  phoneDisplay: "514 555-0123",
  phoneLink:    "+15145550123",
  instagram:    "https://www.instagram.com/PLACEHOLDER",
  instagramHandle: "@placeholder",
  whatsapp:     "https://wa.me/15145550123",
  email:        "bonjour@example.com",
};

/* Prices in dollars, durations in minutes.
   `plus: true` marks an add-on: shown as "+15 $", and offered as "At home" in the booking panel. */
const SERVICES = [
  { id: "cut",       price: 35, minutes: 30 },
  { id: "cutBeard",  price: 45, minutes: 45 },
  { id: "beard",     price: 20, minutes: 20 },
  { id: "kids",      price: 25, minutes: 25 },
  { id: "houseCall", price: 15, plus: true },
];

/* Time zone used for "Open today until…" (the shop's, not the visitor's) */
const TIME_ZONE = "America/Toronto";

/* Opening hours, 24 h clock. `null` = closed. Monday first. */
const HOURS = [
  { day: "mon", open: null },
  { day: "tue", open: "10:00", close: "19:00" },
  { day: "wed", open: "10:00", close: "19:00" },
  { day: "thu", open: "10:00", close: "20:00" },
  { day: "fri", open: "10:00", close: "20:00" },
  { day: "sat", open: "09:00", close: "17:00" },
  { day: "sun", open: null },
];

/* =========================================================================
   IMAGES — swap these URLs for the client's real photos
   (Unsplash URLs get resized automatically; any other URL is used as-is)
   ========================================================================= */

const IMAGES = {
  /* The two tall photos at the top of the page (the logo's "pause" bars). Bright photos work best. */
  heroA: {
    src: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5",
    alt: { fr: "Barbier qui termine un dégradé net à la tondeuse",
           en: "Barber finishing a clean fade with clippers" },
    position: "62% center",  // optional: which part of the photo to keep when cropped
  },
  heroB: {
    src: "https://images.unsplash.com/photo-1534297635766-a262cdcb8ee4",
    alt: { fr: "Barbier à lunettes qui coupe à la tondeuse",
           en: "Barber in glasses cutting with clippers" },
    position: "62% center",
  },
  services: {
    src: "https://images.unsplash.com/photo-1654097801176-cb1795fd0c5e",
    alt: { fr: "Dégradé à la tondeuse vu de dos, sous un éclairage annulaire",
           en: "Clipper fade seen from behind, under a ring light" },
  },
  about: {
    src: "https://images.unsplash.com/photo-1581803118522-7b72a50f7e9f",
    alt: { fr: "Portrait du barbier, souriant, cheveux attachés et barbe fournie",
           en: "Portrait of the barber smiling, hair tied back and full beard" },
    position: "35% center",
  },
  gallery: [
    { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486",
      alt: { fr: "Client souriant pendant le séchage de sa coupe",
             en: "Smiling client while his cut is blow-dried" } },
    { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186",
      alt: { fr: "Taille de barbe aux ciseaux, en noir et blanc",
             en: "Beard being trimmed with scissors, in black and white" } },
    { src: "https://images.unsplash.com/photo-1567894340315-735d7c361db0",
      alt: { fr: "Barbier qui façonne une coupe sur cheveux bouclés",
             en: "Barber shaping a cut on curly hair" } },
    { src: "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8",
      alt: { fr: "Jeune client avec un dégradé et une raie tracée",
             en: "Young client with a fade and a hard part" } },
    { src: "https://images.unsplash.com/photo-1532710093739-9470acff878f",
      alt: { fr: "Application de mousse à raser au blaireau sur une barbe",
             en: "Shaving cream being brushed onto a beard" } },
    { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c",
      alt: { fr: "Coupe texturée coiffée à la main, vue de dos",
             en: "Textured cut being styled by hand, seen from behind" } },
    { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a",
      alt: { fr: "Contour au rasoir près de l'oreille",
             en: "Razor lineup near the ear" } },
    { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033",
      alt: { fr: "Tondeuses, ciseaux, peigne et produits de coiffage sur une table",
             en: "Clippers, scissors, comb and styling products laid out on a table" } },
  ],
};

/* =========================================================================
   TRANSLATIONS — every piece of text on the page
   {name}, {area} and {barber} are filled in automatically.
   ========================================================================= */

const translations = {
  fr: {
    "meta.title": "{name} — Barbier à Montréal",
    "meta.description": "{name}, barbier à Montréal. Coupes, dégradés, taille de barbe et service à domicile. Réservez en ligne.",
    "skip": "Aller au contenu",
    "nav.services": "Services",
    "nav.gallery": "Galerie",
    "nav.about": "À propos",
    "nav.hours": "Heures",
    "nav.contact": "Contact",
    "nav.menu": "Ouvrir le menu",
    "nav.close": "Fermer le menu",
    "lang.label": "Choisir la langue",
    "book": "Réserver",
    "bookNow": "Prendre rendez-vous",

    "hero.tagline": "Coupes, dégradés et barbes à Montréal. Au salon ou chez vous, sur rendez-vous.",

    "services.title": "Services",
    "services.intro": "Chaque rendez-vous commence par une consultation. Touchez un service pour le réserver.",
    "services.book": "réserver",
    "services.min": "{n} min",
    "services.cut.name": "Coupe",
    "services.cut.desc": "Consultation, coupe aux ciseaux ou à la tondeuse, lavage et coiffage.",
    "services.cutBeard.name": "Coupe + barbe",
    "services.cutBeard.desc": "La totale : coupe complète et taille de barbe avec serviette chaude.",
    "services.beard.name": "Taille de barbe / contour",
    "services.beard.desc": "Taille, contours nets au rasoir et huile à barbe pour finir.",
    "services.kids.name": "Coupe enfant",
    "services.kids.desc": "12 ans et moins. Patience et bonne humeur incluses.",
    "services.houseCall.name": "Service à domicile",
    "services.houseCall.desc": "Je me déplace chez vous. Frais de déplacement ajoutés au service choisi.",
    "services.houseCall.badge": "À domicile",
    "services.note": "Taxes en sus. Carte, Interac et comptant acceptés.",

    "gallery.title": "Galerie",
    "gallery.intro": "Quelques coupes récentes. Touchez une photo pour l'agrandir.",

    "status.open": "Ouvert aujourd'hui jusqu'à {time}",
    "status.pause": "En pause. De retour {when} à {time}.",
    "status.today": "aujourd'hui",
    "status.tomorrow": "demain",

    "ritual.title": "Le rituel",
    "ritual.intro": "Une visite chez Pause, c'est une demi-heure pour soi. Voici comment ça se passe.",
    "ritual.s1.t": "On jase",
    "ritual.s1.d": "Ce que tu aimes, ce qui te dérange, ton style de vie. La coupe part de là.",
    "ritual.s2.t": "La coupe",
    "ritual.s2.d": "Ciseaux, tondeuse, dégradé : chaque étape prend le temps qu'il faut.",
    "ritual.s3.t": "Les finitions",
    "ritual.s3.d": "Contours au rasoir, serviette chaude et barbe taillée au millimètre.",
    "ritual.s4.t": "Le coiffage",
    "ritual.s4.d": "Le bon produit et deux conseils pour que la coupe tienne jusqu'à la prochaine fois.",

    "faq.title": "Questions fréquentes",
    "faq.q1": "Faut-il prendre rendez-vous?",
    "faq.a1": "Oui, c'est sur rendez-vous seulement. Réserve en ligne en quelques secondes, ou écris-moi sur WhatsApp.",
    "faq.q2": "Comment fonctionne le service à domicile?",
    "faq.a2": "Je me déplace avec tout mon équipement partout dans {area}. Des frais de déplacement de 15 $ s'ajoutent au service. Prévois simplement une chaise et un coin bien éclairé.",
    "faq.q3": "Quels modes de paiement acceptez-vous?",
    "faq.a3": "Carte de crédit, Interac et comptant.",
    "faq.q4": "Et si je dois annuler?",
    "faq.a4": "Pas de souci : avertis-moi au moins 24 heures à l'avance par texto ou WhatsApp, et on trouve un autre moment.",
    "faq.q5": "Coupez-vous les cheveux des enfants?",
    "faq.a5": "Oui, pour les 12 ans et moins. Patience et bonne humeur incluses.",

    "booking.title": "Prendre rendez-vous",
    "booking.service": "Service",
    "booking.where": "Où",
    "booking.salon": "Au salon",
    "booking.home": "À domicile",
    "booking.total": "Total",
    "booking.tax": "Taxes en sus",
    "booking.go": "Choisir une date et une heure",
    "booking.whatsapp": "Réserver par WhatsApp",
    "booking.demo": "Démo : ce bouton ouvrira la page de réservation Square dès que le lien sera prêt.",
    "booking.waText": "Bonjour {barber}! J'aimerais prendre rendez-vous : {service}, {where}. Quelles sont tes disponibilités?",
    "gallery.open": "Agrandir la photo",
    "lightbox.close": "Fermer",
    "lightbox.prev": "Photo précédente",
    "lightbox.next": "Photo suivante",

    "about.title": "Prendre une pause",
    "about.p1": "Moi, c'est {barber}. Je coupe des cheveux par passion, avec le souci du détail et un faible pour les dégradés bien nets et les barbes soignées.",
    "about.p2": "Le nom dit tout : ici, on prend le temps. On jase, je t'écoute, puis je fais une coupe qui te ressemble et qui tient la route jusqu'à ta prochaine visite. Pas de presse.",
    "about.sign": "{barber}, barbier",

    "hours.title": "Heures et secteur",
    "hours.caption": "Heures d'ouverture",
    "hours.closed": "Fermé",
    "hours.today": "Aujourd'hui",
    "hours.appointment": "Sur rendez-vous seulement.",
    "hours.area": "Desservant {area} et les environs.",
    "hours.private": "L'adresse exacte est communiquée lors de la réservation. Service à domicile offert dans tout le secteur.",
    "hours.mapTitle": "Carte du secteur desservi : {area}",
    "day.mon": "Lundi", "day.tue": "Mardi", "day.wed": "Mercredi", "day.thu": "Jeudi",
    "day.fri": "Vendredi", "day.sat": "Samedi", "day.sun": "Dimanche",

    "contact.title": "Une question? Écris-moi.",
    "contact.intro": "Le plus rapide, c'est de réserver en ligne. Pour le reste, je réponds à tout.",
    "contact.phone": "Téléphone",
    "contact.instagram": "Instagram",
    "contact.whatsapp": "WhatsApp",
    "contact.whatsappText": "Envoyer un message",
    "contact.email": "Courriel",

    "footer.rights": "Tous droits réservés.",
    "footer.top": "Retour en haut",
    "footer.tagline": "Barbier à Montréal",
  },

  en: {
    "meta.title": "{name} — Montreal Barber",
    "meta.description": "{name}, a Montreal barber. Haircuts, fades, beard trims and house calls. Book online.",
    "skip": "Skip to content",
    "nav.services": "Services",
    "nav.gallery": "Gallery",
    "nav.about": "About",
    "nav.hours": "Hours",
    "nav.contact": "Contact",
    "nav.menu": "Open menu",
    "nav.close": "Close menu",
    "lang.label": "Choose language",
    "book": "Book",
    "bookNow": "Book an appointment",

    "hero.tagline": "Cuts, fades and beards in Montreal. In the chair or at your place, by appointment.",

    "services.title": "Services",
    "services.intro": "Every appointment starts with a consultation. Tap a service to book it.",
    "services.book": "book",
    "services.min": "{n} min",
    "services.cut.name": "Haircut",
    "services.cut.desc": "Consultation, scissor or clipper cut, wash and style.",
    "services.cutBeard.name": "Haircut + beard",
    "services.cutBeard.desc": "The full package: a complete haircut plus a beard trim with hot towel.",
    "services.beard.name": "Beard trim / lineup",
    "services.beard.desc": "Trim, crisp razor lines and beard oil to finish.",
    "services.kids.name": "Kids cut",
    "services.kids.desc": "12 and under. Patience and good vibes included.",
    "services.houseCall.name": "House call",
    "services.houseCall.desc": "I come to you. Travel fee added to the service you choose.",
    "services.houseCall.badge": "At home",
    "services.note": "Plus tax. Card, Interac and cash accepted.",

    "gallery.title": "Gallery",
    "gallery.intro": "A few recent cuts. Tap a photo to see it larger.",

    "status.open": "Open today until {time}",
    "status.pause": "On pause. Back {when} at {time}.",
    "status.today": "today",
    "status.tomorrow": "tomorrow",

    "ritual.title": "The ritual",
    "ritual.intro": "A visit to Pause is half an hour for yourself. Here's how it goes.",
    "ritual.s1.t": "We talk",
    "ritual.s1.d": "What you like, what bugs you, how you live. The cut starts there.",
    "ritual.s2.t": "The cut",
    "ritual.s2.d": "Scissors, clippers, fade: every step gets the time it needs.",
    "ritual.s3.t": "The details",
    "ritual.s3.d": "Razor lines, a hot towel and a beard trimmed to the millimetre.",
    "ritual.s4.t": "The style",
    "ritual.s4.d": "The right product and two tips so the cut holds until next time.",

    "faq.title": "Questions",
    "faq.q1": "Do I need an appointment?",
    "faq.a1": "Yes, it's by appointment only. Book online in a few seconds, or message me on WhatsApp.",
    "faq.q2": "How do house calls work?",
    "faq.a2": "I bring all my equipment anywhere in {area}. A $15 travel fee is added to the service. Just have a chair and a well-lit spot ready.",
    "faq.q3": "How can I pay?",
    "faq.a3": "Credit card, Interac and cash.",
    "faq.q4": "What if I need to cancel?",
    "faq.a4": "No problem: let me know at least 24 hours ahead by text or WhatsApp, and we'll find another time.",
    "faq.q5": "Do you cut kids' hair?",
    "faq.a5": "Yes, 12 and under. Patience and good vibes included.",

    "booking.title": "Book an appointment",
    "booking.service": "Service",
    "booking.where": "Where",
    "booking.salon": "In the shop",
    "booking.home": "At your place",
    "booking.total": "Total",
    "booking.tax": "Plus tax",
    "booking.go": "Pick a date and time",
    "booking.whatsapp": "Book on WhatsApp",
    "booking.demo": "Demo: this button will open the Square booking page once the link is ready.",
    "booking.waText": "Hi {barber}! I'd like to book: {service}, {where}. When are you available?",
    "gallery.open": "Enlarge photo",
    "lightbox.close": "Close",
    "lightbox.prev": "Previous photo",
    "lightbox.next": "Next photo",

    "about.title": "Take a pause",
    "about.p1": "I'm {barber}. I cut hair out of passion, with an eye for detail and a soft spot for clean fades and well-kept beards.",
    "about.p2": "The name says it all: here, we take our time. We talk, I listen, then I give you a cut that suits you and still looks good by your next visit. No rush.",
    "about.sign": "{barber}, barber",

    "hours.title": "Hours & area",
    "hours.caption": "Opening hours",
    "hours.closed": "Closed",
    "hours.today": "Today",
    "hours.appointment": "By appointment only.",
    "hours.area": "Serving {area} and nearby.",
    "hours.private": "The exact address is shared when you book. House calls available across the area.",
    "hours.mapTitle": "Map of the service area: {area}",
    "day.mon": "Monday", "day.tue": "Tuesday", "day.wed": "Wednesday", "day.thu": "Thursday",
    "day.fri": "Friday", "day.sat": "Saturday", "day.sun": "Sunday",

    "contact.title": "Questions? Get in touch.",
    "contact.intro": "Booking online is fastest. For anything else, I answer every message.",
    "contact.phone": "Phone",
    "contact.instagram": "Instagram",
    "contact.whatsapp": "WhatsApp",
    "contact.whatsappText": "Send a message",
    "contact.email": "Email",

    "footer.rights": "All rights reserved.",
    "footer.top": "Back to top",
    "footer.tagline": "Montreal barber",
  },
};

/* =========================================================================
   You shouldn't need to edit below this line
   ========================================================================= */

const DEFAULT_LANG = "fr";
const STORAGE_KEY = "lang";
let currentLang = DEFAULT_LANG;

function loadLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch (e) { /* storage blocked (private mode etc.) */ }
  return DEFAULT_LANG;
}

function saveLang(lang) {
  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
}

function t(key, vars = {}) {
  const str = (translations[currentLang] && translations[currentLang][key]) ?? translations[DEFAULT_LANG][key] ?? key;
  const all = { name: SHOP_NAME, area: AREA, barber: BARBER_NAME, ...vars };
  return str.replace(/\{(\w+)\}/g, (m, k) => (k in all ? all[k] : m));
}

/* Unsplash helper: request a resized, compressed version */
function imgUrl(src, width) {
  if (!src.includes("images.unsplash.com")) return src;
  return `${src}?auto=format&fit=crop&w=${width}&q=72`;
}
function srcset(src, widths) {
  if (!src.includes("images.unsplash.com")) return "";
  return widths.map(w => `${imgUrl(src, w)} ${w}w`).join(", ");
}

function formatPrice(p, plus) {
  const n = String(p);
  if (currentLang === "fr") return `${plus ? "+" : ""}${n} $`;
  return `${plus ? "+" : ""}$${n}`;
}

function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  if (currentLang === "fr") return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
}

/* Current weekday (0 = Monday) and minutes since midnight, in the shop's time zone */
function shopNow() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
  }).formatToParts(new Date()).map(p => [p.type, p.value]));
  const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(parts.weekday);
  return { day, minutes: (Number(parts.hour) % 24) * 60 + Number(parts.minute) };
}
const toMinutes = hhmm => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };

/* "Open today until 7 PM" or "On pause. Back tomorrow at 10 AM." */
function renderStatus() {
  const el = document.getElementById("open-status");
  if (!el) return;
  const { day, minutes } = shopNow();
  const today = HOURS[day];
  let open = false, text = "";
  if (today.open && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    open = true;
    text = t("status.open", { time: formatTime(today.close) });
  } else {
    for (let k = 0; k < 8; k++) {
      const h = HOURS[(day + k) % 7];
      if (!h.open || (k === 0 && minutes >= toMinutes(h.open))) continue;
      const when = k === 0 ? t("status.today") : k === 1 ? t("status.tomorrow")
        : (currentLang === "fr" ? t(`day.${h.day}`).toLowerCase() : t(`day.${h.day}`));
      text = t("status.pause", { when, time: formatTime(h.open) });
      break;
    }
  }
  el.classList.toggle("is-open", open);
  el.innerHTML = `<span class="${open ? "open-dot" : "pause-mark"}" aria-hidden="true"></span>${text}`;
}

/* ---------- Rendering ---------- */

function renderServices() {
  const list = document.getElementById("service-list");
  list.innerHTML = SERVICES.map(s => `
    <li class="service">
      <h3 class="service__name">
        <button type="button" class="service__btn" data-book-service="${s.id}">${t(`services.${s.id}.name`)}<span class="visually-hidden">, ${t("services.book")}</span></button>
      </h3>
      <span class="service__price">${formatPrice(s.price, s.plus)}</span>
      <p class="service__desc">${t(`services.${s.id}.desc`)}</p>
      ${s.minutes ? `<span class="service__time">${t("services.min", { n: s.minutes })}</span>` : ""}
    </li>`).join("");
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = IMAGES.gallery.map((img, i) => `
    <li class="gallery__item">
      <button type="button" class="gallery__btn" data-index="${i}" aria-label="${t("gallery.open")} ${i + 1}: ${img.alt[currentLang]}">
        <img src="${imgUrl(img.src, 600)}" srcset="${srcset(img.src, [400, 600, 900])}"
             sizes="${i === 0 || i === 7 ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 25vw, 50vw"}" alt="${img.alt[currentLang]}"
             loading="lazy" decoding="async" width="600" height="750">
      </button>
    </li>`).join("");
}

function renderHours() {
  const body = document.getElementById("hours-body");
  const todayIdx = shopNow().day;
  body.innerHTML = HOURS.map((h, i) => {
    const isToday = i === todayIdx;
    const value = h.open ? `${formatTime(h.open)} – ${formatTime(h.close)}` : t("hours.closed");
    return `<tr${isToday ? ' class="is-today"' : ""}>
      <th scope="row">${t(`day.${h.day}`)}${isToday ? ` <span class="today-tag"><span class="pause-mark" aria-hidden="true"></span>${t("hours.today")}</span>` : ""}</th>
      <td${h.open ? "" : ' class="closed"'}>${value}</td>
    </tr>`;
  }).join("");
}

function setImage(el, img, width, widths) {
  el.src = imgUrl(img.src, width);
  el.srcset = srcset(img.src, widths);
  el.alt = img.alt[currentLang];
  if (img.position) el.style.setProperty("--pos", img.position);
}

function applyStaticImages() {
  setImage(document.getElementById("hero-a"), IMAGES.heroA, 900, [500, 900, 1300]);
  setImage(document.getElementById("hero-b"), IMAGES.heroB, 900, [500, 900, 1300]);
  setImage(document.getElementById("services-img"), IMAGES.services, 800, [500, 800, 1100]);
  setImage(document.getElementById("about-img"), IMAGES.about, 800, [500, 800, 1100]);
}

function applyLinks() {
  document.querySelectorAll("[data-book]").forEach(a => { a.href = BOOKING_URL; });
  const set = (id, href, text) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = href;
    if (text !== undefined) el.querySelector(".contact__value").textContent = text;
  };
  set("contact-phone", `tel:${CONTACT.phoneLink}`, CONTACT.phoneDisplay);
  set("contact-instagram", CONTACT.instagram, CONTACT.instagramHandle);
  set("contact-whatsapp", CONTACT.whatsapp);
  set("contact-email", `mailto:${CONTACT.email}`, CONTACT.email);
  document.querySelectorAll("[data-social=instagram]").forEach(a => a.href = CONTACT.instagram);
  document.querySelectorAll("[data-social=whatsapp]").forEach(a => a.href = CONTACT.whatsapp);
  document.querySelectorAll("[data-social=email]").forEach(a => a.href = `mailto:${CONTACT.email}`);

  const map = document.getElementById("map");
  map.src = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=13&output=embed`;
}

function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : DEFAULT_LANG;
  document.documentElement.lang = currentLang === "fr" ? "fr-CA" : "en-CA";

  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.setAttribute("title", t(el.dataset.i18nTitle)); });
  document.querySelectorAll("[data-shop-name]").forEach(el => { el.textContent = SHOP_NAME; });
  document.querySelectorAll("[data-shop-alt]").forEach(el => { el.alt = SHOP_NAME; });

  document.title = t("meta.title");
  document.querySelector('meta[name="description"]').setAttribute("content", t("meta.description"));

  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang));
  });

  const menuBtn = document.querySelector(".menu-toggle");
  if (menuBtn) menuBtn.setAttribute("aria-label", t(menuBtn.getAttribute("aria-expanded") === "true" ? "nav.close" : "nav.menu"));

  applyStaticImages();
  renderServices();
  renderGallery();
  renderHours();
  renderStatus();
  renderBooking();
}

/* ---------- Header, menu, sticky book bar ---------- */

function setupHeader() {
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Small header logo appears once the big hero logo has scrolled under the header
  const heroLogo = document.querySelector(".hero__logo");
  if ("IntersectionObserver" in window && heroLogo) {
    new IntersectionObserver(([e]) => header.classList.toggle("show-logo", !e.isIntersecting),
      { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` }).observe(heroLogo);
  } else {
    header.classList.add("show-logo");
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  const setOpen = open => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.menu"));
    document.body.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setOpen(false); toggle.focus(); } });
  window.matchMedia("(min-width: 900px)").addEventListener("change", () => setOpen(false));

  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.addEventListener("click", () => { saveLang(b.dataset.lang); applyLanguage(b.dataset.lang); });
  });

  // Mobile sticky "Book now" bar: show once the hero button has scrolled away
  const bar = document.querySelector(".book-bar");
  const heroCta = document.querySelector(".hero__cta");
  if ("IntersectionObserver" in window && heroCta) {
    new IntersectionObserver(([e]) => bar.classList.toggle("is-visible", !e.isIntersecting))
      .observe(heroCta);
  } else {
    bar.classList.add("is-visible");
  }
}

/* ---------- Lightbox ---------- */

function setupLightbox() {
  const dialog = document.getElementById("lightbox");
  const img = dialog.querySelector(".lightbox__img");
  const caption = dialog.querySelector(".lightbox__caption");
  const counter = dialog.querySelector(".lightbox__count");
  let index = 0;
  let lastFocus = null;

  const show = i => {
    index = (i + IMAGES.gallery.length) % IMAGES.gallery.length;
    const item = IMAGES.gallery[index];
    img.src = imgUrl(item.src, 1600);
    img.srcset = srcset(item.src, [900, 1400, 2000]);
    img.alt = item.alt[currentLang];
    caption.textContent = item.alt[currentLang];
    counter.textContent = `${index + 1} / ${IMAGES.gallery.length}`;
  };

  const open = i => {
    lastFocus = document.activeElement;
    show(i);
    if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
    document.body.classList.add("lightbox-open");
  };
  const close = () => { if (dialog.open) dialog.close(); };

  dialog.addEventListener("close", () => {
    document.body.classList.remove("lightbox-open");
    if (lastFocus) lastFocus.focus();
  });

  document.getElementById("gallery-grid").addEventListener("click", e => {
    const btn = e.target.closest(".gallery__btn");
    if (btn) open(Number(btn.dataset.index));
  });
  dialog.querySelector(".lightbox__close").addEventListener("click", close);
  dialog.querySelector(".lightbox__prev").addEventListener("click", () => show(index - 1));
  dialog.querySelector(".lightbox__next").addEventListener("click", () => show(index + 1));
  dialog.addEventListener("click", e => { if (e.target === dialog || e.target.classList.contains("lightbox__stage")) close(); });
  dialog.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  // Swipe on touch screens
  let startX = null;
  dialog.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
}

/* ---------- Booking panel ---------- */

const booking = { service: "cut", home: false };
const BOOKABLE = SERVICES.filter(s => !s.plus);
const HOME_FEE = (SERVICES.find(s => s.plus) || { price: 0 }).price;

function renderBooking() {
  const list = document.getElementById("booking-services");
  if (!list) return;
  list.innerHTML = BOOKABLE.map(s => `
    <label class="option">
      <input type="radio" name="service" value="${s.id}"${s.id === booking.service ? " checked" : ""}>
      <span class="option__name">${t(`services.${s.id}.name`)}</span>
      <span class="option__meta">${s.minutes ? t("services.min", { n: s.minutes }) : ""}</span>
      <span class="option__price">${formatPrice(s.price)}</span>
    </label>`).join("");
  document.getElementById("booking-where").innerHTML = `
    <label class="option">
      <input type="radio" name="where" value="salon"${booking.home ? "" : " checked"}>
      <span class="option__name">${t("booking.salon")}</span>
    </label>
    <label class="option">
      <input type="radio" name="where" value="home"${booking.home ? " checked" : ""}>
      <span class="option__name">${t("booking.home")}</span>
      <span class="option__price">${formatPrice(HOME_FEE, true)}</span>
    </label>`;
  updateBooking();
}

function updateBooking() {
  const svc = BOOKABLE.find(s => s.id === booking.service) || BOOKABLE[0];
  document.getElementById("booking-total").textContent = formatPrice(svc.price + (booking.home ? HOME_FEE : 0));
  const msg = t("booking.waText", {
    service: t(`services.${svc.id}.name`).toLowerCase(),
    where: (booking.home ? t("booking.home") : t("booking.salon")).toLowerCase(),
  });
  document.getElementById("booking-wa").href = `${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
}

function setupBooking() {
  const dialog = document.getElementById("booking");
  const go = document.getElementById("booking-go");
  const demoNote = document.getElementById("booking-demo");
  const isPlaceholder = BOOKING_URL.includes("PLACEHOLDER");
  go.href = BOOKING_URL;
  let lastFocus = null;

  const open = (serviceId) => {
    if (serviceId === "houseCall") booking.home = true;
    else if (serviceId) booking.service = serviceId;
    renderBooking();
    demoNote.hidden = true;
    lastFocus = document.activeElement;
    dialog.showModal();
    document.body.classList.add("lightbox-open");
  };
  dialog.addEventListener("close", () => {
    document.body.classList.remove("lightbox-open");
    if (lastFocus) lastFocus.focus();
  });

  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-book], [data-book-service]");
    if (!trigger || typeof dialog.showModal !== "function") return; // no <dialog> support: links go straight to BOOKING_URL
    e.preventDefault();
    open(trigger.dataset.bookService);
  });
  dialog.addEventListener("change", e => {
    if (e.target.name === "service") booking.service = e.target.value;
    if (e.target.name === "where") booking.home = e.target.value === "home";
    updateBooking();
  });
  dialog.querySelector(".sheet__close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  go.addEventListener("click", e => {
    if (isPlaceholder) { e.preventDefault(); demoNote.hidden = false; }
  });
}

/* ---------- Google business info (schema.org) ---------- */

function injectSchema() {
  const days = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  const data = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: SHOP_NAME,
    url: location.href.split("#")[0],
    image: new URL("images/og.png", location.href).href,
    logo: new URL("images/logo.png", location.href).href,
    telephone: CONTACT.phoneLink,
    email: CONTACT.email,
    priceRange: "$$",
    areaServed: AREA,
    address: { "@type": "PostalAddress", addressLocality: "Montréal", addressRegion: "QC", addressCountry: "CA" },
    sameAs: [CONTACT.instagram],
    openingHoursSpecification: HOURS.filter(h => h.open).map(h => ({
      "@type": "OpeningHoursSpecification", dayOfWeek: days[h.day], opens: h.open, closes: h.close,
    })),
  };
  const el = document.createElement("script");
  el.type = "application/ld+json";
  el.textContent = JSON.stringify(data);
  document.head.appendChild(el);
}

/* ---------- Init ---------- */

document.getElementById("year").textContent = new Date().getFullYear();
applyLinks();
applyLanguage(loadLang());
setupHeader();
setupLightbox();
setupBooking();
injectSchema();
setInterval(renderStatus, 60 * 1000);

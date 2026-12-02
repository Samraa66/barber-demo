/* =========================================================================
   SITE SETTINGS — edit these first
   ========================================================================= */

const SHOP_NAME   = "Pause Barbier";
const BARBER_NAME = "Zakaria";
const AREA        = "Montréal";                          // e.g. "le Plateau et Rosemont"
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
  /* The two tall bars at the top of the page (the logo's "pause" bars).
     Each plays a short muted clip in a loop; the photo is shown instead when the visitor has
     turned off animations or is saving data, and while the clip loads.
     Clips: Mixkit (free licence). Before launch, download them into the project and point to the local files. */
  heroA: {
    video: { small: "https://assets.mixkit.co/videos/40128/40128-360.mp4",   // phones
             large: "https://assets.mixkit.co/videos/40128/40128-720.mp4",   // computers
             poster: "https://assets.mixkit.co/videos/40128/40128-thumb-720-0.jpg" },
    src: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5",
    alt: { fr: "Barbier qui termine un dégradé net à la tondeuse",
           en: "Barber finishing a clean fade with clippers" },
    position: "62% center",  // optional: which part of the photo to keep when cropped
  },
  heroB: {
    video: { small: "https://assets.mixkit.co/videos/43242/43242-360.mp4",
             large: "https://assets.mixkit.co/videos/43242/43242-720.mp4",
             poster: "https://assets.mixkit.co/videos/43242/43242-thumb-720-0.jpg" },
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
  /* One photo per service: the services photo switches to it when a service is pointed at (desktop).
     A service without a photo here keeps the main services photo. */
  serviceShots: {
    cutBeard: { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186",
                alt: { fr: "Taille de barbe aux ciseaux", en: "Beard being trimmed with scissors" } },
    beard:    { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a",
                alt: { fr: "Contour au rasoir près de l'oreille", en: "Razor lineup near the ear" } },
    kids:     { src: "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8",
                alt: { fr: "Jeune client avec un dégradé et une raie tracée", en: "Young client with a fade and a hard part" } },
    houseCall:{ src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033",
                alt: { fr: "Tondeuses, ciseaux et peigne prêts à partir", en: "Clippers, scissors and comb ready to go" } },
  },
  /* Full-width photo between the about section and the questions.
     It opens out of the logo's two pause bars as the visitor scrolls. */
  band: {
    src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70",
    alt: { fr: "Intérieur d'un salon de barbier, chaises alignées devant les miroirs",
           en: "Barbershop interior, chairs lined up in front of the mirrors" },
    position: "center 60%",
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
    "meta.description": "{name}, barbier à Montréal. Coupes, dégradés, taille de barbe et service à domicile. Réservation en ligne.",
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

    "hero.tagline": "Coupes, dégradés et barbes à Montréal. Au salon ou chez toi, sur rendez-vous.",
    "hero.pause": "Mettre les vidéos en pause",
    "hero.menu": "Services et prix",
    "hero.play": "Relancer les vidéos",

    "services.title": "Services",
    "services.intro": "Touche un service pour le réserver.",
    "services.book": "réserver",
    "services.min": "{n} min",
    "services.cut.name": "Coupe",
    "services.cut.desc": "Consultation, coupe aux ciseaux ou à la tondeuse, lavage et coiffage.",
    "services.cutBeard.name": "Coupe + barbe",
    "services.cutBeard.desc": "Coupe complète et taille de barbe à la serviette chaude.",
    "services.beard.name": "Taille de barbe / contour",
    "services.beard.desc": "Taille, contours au rasoir et huile à barbe.",
    "services.kids.name": "Coupe enfant",
    "services.kids.desc": "12 ans et moins.",
    "services.houseCall.name": "Service à domicile",
    "services.houseCall.desc": "Je me déplace chez toi avec tout l'équipement. S'ajoute au service choisi.",
    "services.note": "Taxes en sus. Carte, Interac ou comptant.",

    "gallery.title": "Galerie",

    "status.open": "Ouvert aujourd'hui jusqu'à {time}",
    "status.pause": "En pause. De retour {when} à {time}.",
    "status.today": "aujourd'hui",
    "status.tomorrow": "demain",


    "faq.title": "Questions",
    "faq.q1": "Faut-il prendre rendez-vous?",
    "faq.a1": "Oui, seulement sur rendez-vous. Réserve en ligne ou écris-moi sur WhatsApp.",
    "faq.q2": "Comment marche le service à domicile?",
    "faq.a2": "Je me déplace partout dans {area} avec tout l'équipement. 15 $ de déplacement s'ajoutent au service. Il me faut juste une chaise et un coin bien éclairé.",
    "faq.q3": "Comment je paie?",
    "faq.a3": "Carte, Interac ou comptant.",
    "faq.q4": "Et si je dois annuler?",
    "faq.a4": "Avertis-moi au moins 24 h d'avance, par texto ou WhatsApp.",
    "faq.q5": "Tu coupes les enfants?",
    "faq.a5": "Oui, 12 ans et moins, 25 $.",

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

    "about.title": "{barber}",
    "about.p1": "Moi, c'est {barber}. Je fais surtout des dégradés, des contours et des barbes.",
    "about.p2": "Pause, c'est l'idée que ta coupe est une demi-heure où tu n'as rien d'autre à faire. Je prends le temps de bien la faire.",

    "hours.title": "Heures",
    "hours.caption": "Heures d'ouverture",
    "hours.closed": "Fermé",
    "hours.today": "Aujourd'hui",
    "hours.appointment": "Sur rendez-vous seulement.",
    "hours.area": "Desservant {area} et les environs.",
    "hours.private": "L'adresse exacte t'est envoyée à la réservation. Service à domicile partout dans le secteur.",
    "hours.mapTitle": "Carte du secteur desservi : {area}",
    "day.mon": "Lundi", "day.tue": "Mardi", "day.wed": "Mercredi", "day.thu": "Jeudi",
    "day.fri": "Vendredi", "day.sat": "Samedi", "day.sun": "Dimanche",

    "contact.title": "Contact",
    "contact.reach": "Me joindre",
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

    "hero.tagline": "Cuts, fades and beards in Montreal. In the shop or at your place, by appointment.",
    "hero.pause": "Pause the videos",
    "hero.menu": "Services and prices",
    "hero.play": "Play the videos",

    "services.title": "Services",
    "services.intro": "Tap a service to book it.",
    "services.book": "book",
    "services.min": "{n} min",
    "services.cut.name": "Haircut",
    "services.cut.desc": "Consultation, scissor or clipper cut, wash and style.",
    "services.cutBeard.name": "Haircut + beard",
    "services.cutBeard.desc": "A full haircut and a beard trim with a hot towel.",
    "services.beard.name": "Beard trim / lineup",
    "services.beard.desc": "Trim, razor lineup and beard oil.",
    "services.kids.name": "Kids cut",
    "services.kids.desc": "12 and under.",
    "services.houseCall.name": "House call",
    "services.houseCall.desc": "I come to you with all my gear. Added to the service you choose.",
    "services.note": "Plus tax. Card, Interac or cash.",

    "gallery.title": "Gallery",

    "status.open": "Open today until {time}",
    "status.pause": "On pause. Back {when} at {time}.",
    "status.today": "today",
    "status.tomorrow": "tomorrow",


    "faq.title": "Questions",
    "faq.q1": "Do I need an appointment?",
    "faq.a1": "Yes, by appointment only. Book online or message me on WhatsApp.",
    "faq.q2": "How do house calls work?",
    "faq.a2": "I come anywhere in {area} with all my gear. A $15 travel fee is added to the service. I just need a chair and a well-lit spot.",
    "faq.q3": "How do I pay?",
    "faq.a3": "Card, Interac or cash.",
    "faq.q4": "What if I need to cancel?",
    "faq.a4": "Let me know at least 24 hours ahead, by text or WhatsApp.",
    "faq.q5": "Do you cut kids' hair?",
    "faq.a5": "Yes, 12 and under, $25.",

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

    "about.title": "{barber}",
    "about.p1": "I'm {barber}. Mostly fades, lineups and beards.",
    "about.p2": "Pause is the idea that your cut is half an hour where you have nothing else to do. I take the time to get it right.",

    "hours.title": "Hours",
    "hours.caption": "Opening hours",
    "hours.closed": "Closed",
    "hours.today": "Today",
    "hours.appointment": "By appointment only.",
    "hours.area": "Serving {area} and nearby.",
    "hours.private": "The exact address is shared when you book. House calls available across the area.",
    "hours.mapTitle": "Map of the service area: {area}",
    "day.mon": "Monday", "day.tue": "Tuesday", "day.wed": "Wednesday", "day.thu": "Thursday",
    "day.fri": "Friday", "day.sat": "Saturday", "day.sun": "Sunday",

    "contact.title": "Contact",
    "contact.reach": "Reach me",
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
  // Three main services and their prices at the top of the page (computers); each one opens booking
  const heroMenu = document.getElementById("hero-menu");
  if (heroMenu) heroMenu.innerHTML = SERVICES.filter(s => !s.plus).slice(0, 3).map(s => `
    <li><button type="button" class="hero__item" data-book-service="${s.id}">
      <span class="hero__item-name">${t(`services.${s.id}.name`)}</span>
      <span class="hero__item-price">${formatPrice(s.price)}</span>
    </button></li>`).join("");

  const list = document.getElementById("service-list");
  list.innerHTML = SERVICES.map(s => `
    <li class="service" data-service="${s.id}">
      <h3 class="service__name">
        <button type="button" class="service__btn" data-book-service="${s.id}">${t(`services.${s.id}.name`)}<span class="visually-hidden">, ${t("services.book")}</span></button>
      </h3>
      <span class="service__price">${formatPrice(s.price, s.plus)}</span>
      <p class="service__desc">${t(`services.${s.id}.desc`)}</p>
      ${s.minutes ? `<span class="service__time"><span class="service__line" style="--m:${s.minutes}" aria-hidden="true"></span>${t("services.min", { n: s.minutes })}</span>` : ""}
    </li>`).join("");
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = IMAGES.gallery.map((img, i) => `
    <li class="gallery__item">
      <button type="button" class="gallery__btn" data-index="${i}" aria-label="${t("gallery.open")} ${i + 1}: ${img.alt[currentLang]}">
        <img src="${imgUrl(img.src, 600)}" srcset="${srcset(img.src, [400, 600, 900])}"
             sizes="${i === 0 || i === 7 ? "(min-width: 900px) 36vw, 100vw" : "(min-width: 900px) 36vw, 50vw"}" alt="${img.alt[currentLang]}"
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
  setImage(document.getElementById("band-img"), IMAGES.band, 1600, [800, 1600, 2400]);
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
  document.dispatchEvent(new Event("langchange"));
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

/* ---------- Hero clips, with a pause button drawn like the logo's II ---------- */

let heroPaused = false;
function setupHeroVideos() {
  const btn = document.querySelector(".hero__pause");
  if (!btn || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;
  const size = innerWidth < 900 ? "small" : "large";
  const videos = [["hero-a", IMAGES.heroA], ["hero-b", IMAGES.heroB]].filter(([, img]) => img.video).map(([id, img]) => {
    const v = document.createElement("video");
    v.className = "hero__video";
    v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.preload = "auto";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    v.poster = img.video.poster;
    v.src = img.video[size];
    document.getElementById(id).after(v);
    return v;
  });
  if (!videos.length) return;
  btn.hidden = false;
  const label = () => btn.setAttribute("aria-label", t(heroPaused ? "hero.play" : "hero.pause"));
  const play = () => videos.forEach(v => v.play().catch(() => {}));
  btn.addEventListener("click", () => {
    heroPaused = !heroPaused;
    btn.dataset.state = heroPaused ? "paused" : "playing";
    heroPaused ? videos.forEach(v => v.pause()) : play();
    label();
  });
  label();
  document.addEventListener("langchange", label);
  // Only play while the top of the page is on screen
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) videos.forEach(v => v.pause()); else if (!heroPaused) play(); })
    .observe(document.querySelector(".hero__bars"));
}

/* ---------- Services photo follows the service being pointed at ---------- */

function setupServicePhotos() {
  const fig = document.querySelector(".services__photo");
  const list = document.getElementById("service-list");
  if (!fig || !list || !matchMedia("(hover: hover) and (min-width: 900px)").matches) return;
  const layer = document.createElement("img");
  layer.className = "services__layer";
  layer.alt = "";
  layer.setAttribute("aria-hidden", "true");
  fig.appendChild(layer);
  let current = null;
  const show = id => {
    if (id === current) return;
    current = id;
    const shot = id && IMAGES.serviceShots[id];
    if (!shot) { fig.classList.remove("is-swapped"); return; }
    layer.onload = () => { if (current === id) fig.classList.add("is-swapped"); };
    fig.classList.remove("is-swapped");
    layer.src = imgUrl(shot.src, 800);
    if (layer.complete) layer.onload();
  };
  list.addEventListener("mouseover", e => show(e.target.closest(".service")?.dataset.service));
  list.addEventListener("focusin", e => show(e.target.closest(".service")?.dataset.service));
  list.addEventListener("mouseleave", () => show(null));
  list.addEventListener("focusout", e => { if (!list.contains(e.relatedTarget)) show(null); });
  // warm the cache so the first swap is instant
  Object.values(IMAGES.serviceShots).forEach(shot => { new Image().src = imgUrl(shot.src, 800); });
}

/* ---------- The photo band opens out of the logo's two pause bars ---------- */

function setupBand() {
  const stage = document.querySelector(".band-stage");
  if (!stage || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stage.classList.add("is-live");
  const band = stage.querySelector(".band");
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = stage.getBoundingClientRect();
    const travel = r.height - band.offsetHeight;
    const stickyTop = parseFloat(getComputedStyle(band).top) || 0;
    const raw = travel > 0 ? (stickyTop - r.top) / travel : 1;
    const x = Math.min(1, Math.max(0, raw));
    stage.style.setProperty("--p", (x * x * (3 - 2 * x)).toFixed(4)); // smoothstep
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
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
setupServicePhotos();
setupHeroVideos();
setupBand();
setupLightbox();
setupBooking();
injectSchema();
setInterval(renderStatus, 60 * 1000);

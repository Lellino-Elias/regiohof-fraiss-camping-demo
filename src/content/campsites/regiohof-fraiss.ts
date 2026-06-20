import type { CampsiteConfig } from "../types";

const IMG = "/campsites/regiohof-fraiss";

const regiohofFraiss: CampsiteConfig = {
  name: "Wohnmobilstellplatz Regiohof Fraiss",
  shortName: "Regiohof",
  slug: "regiohof-fraiss",
  ort: "Mitterbach am Erlaufsee",
  region: "Niederösterreich",
  brandKind: "Stellplatz am Bio-Hof",
  regionLong: "Mitterbach am Erlaufsee · Am Fuße des Josefsberges · Niederösterreich",

  heroVariant: "center",

  claim: "Dein Stellplatz mitten im Bio-Hof am Josefsberg",
  claimEmphasis: "im Bio-Hof",
  emailDetail: "euer Stellplatz mitten zwischen Freilandhühnern, Schafen und Gänsen",
  intro:
    "Mitten im Bio-Hof Sepplbauer am Fuße des Josefsberges stellst du dein Wohnmobil ins Grüne — Freilandhühner, Schafe und Weidegänse beleben die Wiesen, und sechs frische Bio-Eier liegen schon für dich bereit.",

  statement: {
    text: "Hier wachst du zwischen Weiden und Hügeln auf — und dein Frühstücksei kommt vom Hof nebenan.",
    emphasis: "vom Hof nebenan",
  },

  pillars: [
    { title: "Stellplatz im Grünen", text: "Dein Platz liegt im Zentrum des Sepplbauer-Hofes, eingebettet in Wiesen am Fuße des Josefsberges.", image: { src: `${IMG}/gallery-fb81c6a87f.webp`, alt: "Luftaufnahme des Regiohof Fraiss in den Wiesen am Josefsberg" } },
    { title: "Tiere rundherum", text: "Freilandhühner, Schafe und rund 200 Weidegänse beleben die Wiesen direkt rund um deinen Stellplatz.", image: { src: `${IMG}/gallery-97bb18343e.webp`, alt: "Schafherde auf der Weide am Regiohof Fraiss" } },
    { title: "Bio-Eier inklusive", text: "Zu jedem Stellplatz gehören sechs originale Regiohof-Fraiss Eier aus Freilandhaltung — frisch vom Hof.", image: { src: `${IMG}/gallery-e66766cc2b.webp`, alt: "Freilandhühner im Gras des Regiohof Fraiss — Quelle der Bio-Wiesen-Eier" } },
  ],

  usps: ["Stellplatz im Grünen", "Stromanschluss möglich", "6 Bio-Eier inklusive", "Trinkwasser am Hof", "Hofladen in Mitterbach"],

  trust: {
    heading: "Womit der Sepplbauer-Hof überrascht",
    headingEmphasis: "überrascht",
    intro: "Kein anonymer Parkplatz, sondern ein lebendiger Bio-Bauernhof: Du übernachtest zwischen Tieren und Wiesen, holst Eier und Wurst direkt ab Hof und startest von hier in die Bergwelt rund um Mitterbach.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/gallery-5cf8c337e7.webp`, alt: "Wiesen und Hof des Regiohof Fraiss mit Bergblick" },
  },

  camping: {
    heading: "Übernachten am Bio-Hof",
    intro: "Stell dein Wohnmobil ins Grüne und lass dich vom Hofleben wecken — Tiere, frische Eier und Produkte ab Hof gehören einfach dazu.",
    features: [
      { title: "Freilandhühner ums Eck", text: "Hunderte Hühner und Hähne scharren in Freilandhaltung auf der Wiese gleich neben deinem Stellplatz.", image: { src: `${IMG}/gallery-91023f1367.webp`, alt: "Freilaufender Hahn auf der Wiese am Regiohof Fraiss" } },
      { title: "Weidegänse am Bach", text: "Rund 200 Weidegänse genießen den Bach, der mitten durch das Grundstück des Hofes fließt.", image: { src: `${IMG}/gallery-074da033b5.webp`, alt: "Weidegänse auf der Wiese am Regiohof Fraiss" } },
      { title: "Hofladen in Mitterbach", text: "Im Hofladen in Mitterbach bekommst du frische Bio-Eier, Wurst und weitere Hofprodukte.", image: { src: `${IMG}/gallery-238f5994ba.webp`, alt: "Innenraum der Eierhütte mit Hofprodukten am Regiohof Fraiss" } },
    ],
  },

  anreise: {
    heading: "Dein Weg nach Mitterbach",
    modes: [
      { title: "Mit dem Auto", text: "Über die Mariazeller Straße (B20) bis Mitterbach am Erlaufsee, dann der Beschilderung zum Sepplbauer-Hof folgen." },
      { title: "Mit der Bahn", text: "Mit der Mariazellerbahn bis Mitterbach — der Hof liegt nur wenige Minuten vom Bahnhof entfernt." },
      { title: "Lage", text: "Am Fuße des Josefsberges, nur wenige Kilometer von Mariazell und dem Erlaufsee entfernt." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Sepplbauer-Hof",
    headingEmphasis: "Sepplbauer-Hof",
    intro: "Wiesen, Tiere und der Hof am Fuße des Josefsberges — ein paar Bilder von dem Platz, der auf dich wartet.",
    tag: "Bio-Hof · Mitterbach am Erlaufsee",
    images: [
      { src: `${IMG}/gallery-4d59736261.webp`, alt: "Schafe und Lämmer beim Grasen am Regiohof Fraiss" },
      { src: `${IMG}/gallery-eab8b01511.webp`, alt: "Familie Fraiß mit ihren Hühnern am Hof" },
      { src: `${IMG}/gallery-f242849fa9.webp`, alt: "Historische Luftaufnahme des Sepplbauer-Hofes" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Grünen",
    headingEmphasis: "im Grünen",
    intro: "Sag uns Zeitraum und Personenzahl — Familie Fraiß meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote: "Preis pro Nacht und Wohnmobil · inkl. 6 Bio-Eier · Trinkwasser am Hof, Abwasser auf Anfrage",
    highlight: { title: "Bio-Eier inklusive", text: "Zu jeder Übernachtung gehören sechs originale Regiohof-Fraiss Eier." },
    categories: [
      { id: "stellplatz-strom", label: "Wohnmobil mit Strom", perNight: 18 },
      { id: "stellplatz", label: "Wohnmobil ohne Strom", perNight: 15 },
    ],
  },

  kontakt: {
    tel: "+43 660 26 70 100",
    telHref: "tel:+436602670100",
    mail: "regionalhof.fraiss@gmail.com",
    facebook: "https://www.facebook.com/BIO-HOF-Sepplbauer-725473347575945",
    adresse: "Bergstraße 11 · 3224 Josefsrotte · Mitterbach am Erlaufsee",
    coords: { lat: 47.834323, lng: 15.306484 },
  },

  languages: ["DE"],

  nav: [
    { label: "Der Hof", href: "#camping" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default regiohofFraiss;

// الهيكل الثابت: المعرّفات والصور والأرقام. الكلام في ar.js و en.js بنفس المفاتيح.
const BASE = import.meta.env.BASE_URL;
export const img = (name) => `${BASE}img/${name}.jpg`;

export const HERO_PANELS = [
  { id: "a", src: img("hero-a"), shift: 120 },
  { id: "b", src: img("hero-b"), shift: 200 },
  { id: "c", src: img("hero-c"), shift: 150 },
];

export const PROGRAMS = [
  { id: "strength", photo: img("plates"), days: 3, minutes: 60 },
  { id: "hypertrophy", photo: img("cable"), days: 4, minutes: 55 },
  { id: "conditioning", photo: img("rowing"), days: 2, minutes: 30 },
  { id: "mobility", photo: img("stretch"), days: 2, minutes: 25 },
  { id: "one-to-one", photo: img("hero-b"), days: 1, minutes: 60 },
  { id: "groups", photo: img("plyo"), days: 6, minutes: 45 },
];

export const COACHES = [
  { id: "karim", photo: img("coach-1"), programs: ["strength", "one-to-one"] },
  { id: "mariam", photo: img("coach-2"), programs: ["hypertrophy", "mobility"] },
  { id: "salma", photo: img("coach-3"), programs: ["conditioning", "groups"] },
];

export const PLANS = [
  { id: "start", price: "1,200", popular: false },
  { id: "coach", price: "2,400", popular: true },
  { id: "private", price: "4,800", popular: false },
];

// الجدول: 3 فترات في اليوم، وكل خلية برنامج أو فراغ.
export const SLOTS = ["morning", "noon", "evening"];
export const DAYS = ["sat", "sun", "mon", "tue", "wed", "thu", "fri"];

export const TIMETABLE = {
  sat: { morning: "strength", noon: null, evening: "groups" },
  sun: { morning: "conditioning", noon: "mobility", evening: "hypertrophy" },
  mon: { morning: "strength", noon: null, evening: "groups" },
  tue: { morning: "conditioning", noon: "mobility", evening: "hypertrophy" },
  wed: { morning: "strength", noon: null, evening: "groups" },
  thu: { morning: "hypertrophy", noon: "mobility", evening: "conditioning" },
  fri: { morning: null, noon: "groups", evening: null },
};

export const MEMBERS = [
  { id: "nour", result: "−14", since: "2023" },
  { id: "ahmed", result: "80 → 160", since: "2022" },
  { id: "salma", result: "5", since: "2024" },
];

export const MOSAIC = [
  { id: "floor", src: img("floor"), shift: 140, ratio: "wide" },
  { id: "chalk", src: img("chalk"), shift: 70, ratio: "tall" },
  { id: "rowing", src: img("rowing"), shift: 110, ratio: "square" },
  { id: "barbell", src: img("barbell"), shift: 60, ratio: "wide" },
];

// Placeholder contact block. A buyer changes these five lines and the whole site follows.
export const SITE = {
  phone: "+20 100 000 0000",
  phoneHref: "tel:+201000000000",
  whatsapp: "https://wa.me/201000000000",
  order: "https://wa.me/201000000000?text=",
  email: "hello@example.com",
  map: "https://maps.google.com/?q=Smouha,+Alexandria,+Egypt",
};

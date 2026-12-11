// محرّك السكرول: قراءة واحدة لكل إطار، وكل العناصر اللي بتتحرك بتتسجل
// هنا. مفيش listener لكل كومبوننت، ولا state بيتعمل كل فريم.
const readers = new Set();
let frame = 0;

function tick() {
  frame = 0;
  readers.forEach((read) => read());
  if (readers.size) frame = requestAnimationFrame(tick);
}

export function onFrame(read) {
  readers.add(read);
  if (!frame) frame = requestAnimationFrame(tick);
  return () => {
    readers.delete(read);
    if (!readers.size && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smooth = (v) => v * v * (3 - 2 * v);

export const prefersReduced = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// نسبة التقدّم داخل سكشن مثبّت: صفر لما يبدأ يثبت، وواحد لما الشاشة
// تخلص المسافة اللي تحت السكشن.
export function stageProgress(el) {
  const rect = el.getBoundingClientRect();
  const span = rect.height - window.innerHeight;
  if (span <= 0) return 1;
  return clamp01(-rect.top / span);
}

// نسبة عبور العنصر في الشاشة: صفر وهو لسه تحت، وواحد وهو طلع فوق.
export function viewProgress(el) {
  const rect = el.getBoundingClientRect();
  const span = window.innerHeight + rect.height;
  if (span <= 0) return 0;
  return clamp01((window.innerHeight - rect.top) / span);
}

// بيكتب القيمة في CSS variable على العنصر، وبس لو اتغيرت.
export function paint(el, name, value) {
  const next = value.toFixed(3);
  if (el.dataset[name] === next) return;
  el.dataset[name] = next;
  el.style.setProperty(`--${name}`, next);
}

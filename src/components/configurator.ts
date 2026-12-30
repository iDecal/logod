// Chọn đèn LED, độ dày hông và cập nhật hình mô phỏng.
const preview = document.querySelector<HTMLElement>('[data-preview]')!;
const summary = document.querySelector<HTMLElement>('[data-summary]')!;
const custom = document.querySelector<HTMLInputElement>('[data-custom]')!;
const leds = [...document.querySelectorAll<HTMLButtonElement>('[data-led]')];
const depths = [...document.querySelectorAll<HTMLButtonElement>('[data-depth]')];

let led = leds[0].dataset.led!;
let depth = Number(depths[0].dataset.depth);

function render() {
  const own = Number(custom.value) > 0 ? Number(custom.value) : null;
  const thick = own ?? depth;
  const px = Math.min(24, Math.max(2, Math.round(thick * 1.6)));
  const side = led === 'Sáng hông' ? '#38d6ff' : preview.dataset.side!;
  const shadow = Array.from({ length: px }, (_, i) => `${i + 1}px ${i + 1}px 0 ${side}`);
  if (led === 'Sáng mặt') shadow.unshift('0 0 10px #ffffff', '0 0 30px #ffd27a');
  if (led === 'Sáng chân') shadow.push('0 0 24px #38d6ff', '0 0 48px #38d6ff');
  if (led === 'Sáng hông') shadow.push('0 0 24px #38d6ff');
  preview.style.textShadow = shadow.join(',');
  if (preview.dataset.swap === '1') preview.style.color = led === 'Sáng mặt' ? '#ffffff' : preview.dataset.face!;
  summary.textContent = `${led}, hông ${thick} cm`;
  leds.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.led === led)));
  depths.forEach((b) => b.setAttribute('aria-pressed', String(!own && Number(b.dataset.depth) === depth)));
}

leds.forEach((b) => b.addEventListener('click', () => { led = b.dataset.led!; render(); }));
depths.forEach((b) => b.addEventListener('click', () => { depth = Number(b.dataset.depth); custom.value = ''; render(); }));
custom.addEventListener('input', render);
render();

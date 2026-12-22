// Copy buttons on code, and the contents list in the margin
document.querySelectorAll('pre').forEach(pre => {
  const box = document.createElement('div'), b = document.createElement('button');
  box.className = 'code'; b.className = 'copy'; b.type = 'button'; b.textContent = 'Copy';
  pre.replaceWith(box); box.append(pre, b);
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(pre.innerText); b.textContent = 'Copied'; }
    catch { getSelection().selectAllChildren(pre); }
    setTimeout(() => b.textContent = 'Copy', 1500);
  };
});
const side = document.createElement('nav');
side.className = 'side'; side.setAttribute('aria-label', 'Contents');
const marks = [...document.querySelectorAll('.part-header, h2')].map((h, i) => {
  if (!h.id) h.id = 's' + i;
  const a = document.createElement('a');
  a.href = '#' + h.id; a.textContent = h.textContent;
  if (h.className) a.className = 'part';
  side.append(a);
  return [h, a];
});
document.body.append(side);
let due = false;
function mark() {
  due = false;
  let now = null;
  for (const [h, a] of marks) if (h.getBoundingClientRect().top < 140) now = a;
  for (const [, a] of marks) a.classList.toggle('now', a === now);
  side.classList.toggle('on', scrollY > 260);
}
addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(mark); } }, { passive: true });
mark();

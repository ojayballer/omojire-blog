// Copy buttons on code, and the contents list in the margin
const word = /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|\b(def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|with|lambda|raise|assert|pass)\b|\b(\d+(?:\.\d+)?(?:e-?\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/g;
function colour(code) { // for code that has no colours in the page yet
  const text = code.textContent, out = document.createDocumentFragment();
  let at = 0;
  for (const m of text.matchAll(word)) {
    const s = document.createElement('span');
    s.className = m[1] ? 'cm' : m[2] ? 'st' : m[3] ? 'kw' : m[4] ? 'nb' : 'fn';
    s.textContent = m[0];
    out.append(text.slice(at, m.index), s);
    at = m.index + m[0].length;
  }
  out.append(text.slice(at));
  code.replaceChildren(out);
}
document.querySelectorAll('pre').forEach(pre => {
  const code = pre.querySelector('code');
  if (code && !code.children.length) colour(code);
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
  a.href = '#' + h.id; a.textContent = h.textContent.replace(/\s+/g, ' ').trim();
  if (h.className) a.className = 'part';
  side.append(a);
  return [h, a];
});
document.body.append(side);
const list = document.querySelector('.toc, details');
let due = false;
function mark() {
  due = false;
  let now = null;
  for (const [h, a] of marks) if (h.getBoundingClientRect().top < 140) now = a;
  for (const [, a] of marks) a.classList.toggle('now', a === now);
  side.classList.toggle('on', list ? list.getBoundingClientRect().bottom < 60 : scrollY > 260);
}
addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(mark); } }, { passive: true });
mark();

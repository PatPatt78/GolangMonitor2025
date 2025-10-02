// ====== ELEMENTS ======
const term = document.getElementById('terminal');
const form = document.getElementById('cliForm');
const cli  = document.getElementById('cli');

const win      = document.getElementById('window');
const winTitle = document.getElementById('winTitle');
const winDots  = document.getElementById('winDots');
const winBody  = document.getElementById('winBody');
const winFooter= document.getElementById('winFooter');
const btnBack  = document.getElementById('btnBack');
const btnNext  = document.getElementById('btnNext');
const btnClose = document.getElementById('winClose');

// ====== UTIL ======
function print(text, cls=''){
  const line = document.createElement('div');
  line.className = cls ? `out ${cls}` : 'out';
  term.insertBefore(line, form);

  let i = 0;
  function type(){
    if (i < text.length){
      line.textContent += text.charAt(i);
      i++;
      term.scrollTop = term.scrollHeight;
      setTimeout(type, 15); // speed ketik
    }
  }
  type();
}

function openWindow(title){
  winTitle.textContent = title || '';
  win.removeAttribute('data-kind');
  win.setAttribute('aria-hidden','false');
}
function closeWindow(){
  win.setAttribute('aria-hidden','true');
  winDots.innerHTML = '';
  winDots.setAttribute('aria-hidden','true');
  winBody.innerHTML = '';
  winFooter.setAttribute('aria-hidden','true');
}
btnClose.addEventListener('click', closeWindow);
document.addEventListener('keydown', (e)=>{
  if (e.key === 'Escape' && win.getAttribute('aria-hidden')==='false') closeWindow();
});

// ====== CLI ======
const GO = [
  "Type one of these commands:",
  "  monitor         What's Monitor 2025? ",
  "  intro           Golang History",
  "  member          Our Members",
  "  subject         Check out the summary here",
  "",
  "Alias materi:",
  "  stadgen   -> stadium-general",
  "  expect    -> ekspektasi",
  "  wmi       -> wahyu-memandu-ilmu",
  "  penglog   -> pengantar-logika",
  "  keif      -> keinformatikaan",
].join('\n');

const HELP = [
  "Command available:",
  "  GO                   Start Everything",
  "  monitor              What's Monitor 2025? ",
  "  intro                Golang History",
  "  member               Our Members",
  "  subject              Check out the summary here",
  "",
  "Alias materi:",
  "  stadgen   -> stadium-general",
  "  expect    -> ekspektasi",
  "  wmi       -> wahyu-memandu-ilmu",
  "  penglog   -> pengantar-logika",
  "  keif      -> keinformatikaan",
  "",
  "Lainnya:",
  "  help                 Show help",
  "  clear                Clear ur screen",
].join('\n');

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const raw = cli.value.trim();
  if (!raw) return;
  print('> ' + raw, 'cmd');
  cli.value = '';
  handleCommand(raw.toLowerCase());
});

function handleCommand(cmd){
  // === ALUR UTAMA ===
  if (cmd === 'go')      return renderStart();
  if (cmd === 'help')    return print(HELP);
  if (cmd === 'clear')   return clearTerminal();

  if (cmd === 'monitor' || cmd === 'monitor-2025')
    return renderMateri('monitor-2025');

  if (cmd === 'intro' || cmd === 'pendahuluan')
    return renderIntroSlideshow();

  if (cmd === 'member' || cmd === 'members')
    return renderMembersIndex();

  if (cmd === 'subject') return printSubjects();

  // === ALIAS MATERI ===
  if (cmd === 'stadgen') return renderMateri('stadium-general');
  if (cmd === 'expect')  return renderMateri('ekspektasi');
  if (cmd === 'wmi')     return renderMateri('wahyu-memandu-ilmu');
  if (cmd === 'penglog') return renderMateri('pengantar-logika');
  if (cmd === 'keif')    return renderMateri('keinformatikaan');

  // === NAMA MATERI PENUH ===
  const materiFull = new Set(['stadium-general','ekspektasi','wahyu-memandu-ilmu','pengantar-logika','keinformatikaan']);
  if (materiFull.has(cmd)) return renderMateri(cmd);

  // === MEMBERS langsung (tanpa Back) ===
  if (cmd === 'mentor') return renderMemberDetail('MENTOR'); // direct
  if (cmd === 'ketua')  return renderMemberDetail('A11');    // direct -> A11
  if (/^a(10|11|[1-9])$/.test(cmd)) return renderMemberDetail(cmd.toUpperCase()); // direct

  // fallback
  print(`Unknown command: ${cmd}\nKetik 'GO' atau 'help' untuk mulai.`, 'error');
}

function clearTerminal(){
  const kids = [...term.children];
  for (const n of kids){ if (n.id !== 'cliForm') n.remove(); }
  print("Terminal cleared.");
}

function renderStart(){
  print([
    "== START ==",
    "Ketik salah satu perintah ini:",
    "  monitor    : about Monitor 2025 ",
    "  intro      : Golang's History",
    "  member     : check out our members",
    "  subject    : to look to our summary",
    "",
    "Tip: ketik 'help' untuk semua perintah."
  ].join('\n'));
}

function printSubjects(){
  print([
    "=== SUBJECTS ===",
    "",
    "=== PEMBUKAAN ===",
    "  Stadium General",
    "  Ekspektasi",
    "",
    "=== MABIM 1 ===",
    "  Wahyu Memandu Ilmu",
    "  Pengantar Logika",
    "  Keinformatikaan",
    ""
  ].join('\n'));
}

// ====== Pendahuluan: Slideshow ======
const INTRO_SLIDES = [
  { text: "Golang dibuat di Google (2007) oleh Robert Griesemer, Rob Pike, dan Ken Thompson.", img: "img/intro/founder.jpg" },
  { text: "Rilis resmi sebagai open-source pada tahun 2009.", img: "img/intro/golanglogo.jpg" },
  { text: "Nama resmi: “Go”, populer disebut “Golang” (golang.org).", img: "img/intro/golangurl.jpg" },
  { text: "Maskot resmi: Gopher.", img: "img/intro/gopherwide.jpg" },
  { text: "Dipakai di proyek besar: Docker, Kubernetes, Terraform.", img: "img/intro/ecosystem.jpg" },
  { text: "Keunggulan: kompilasi cepat, sederhana, concurrency via goroutines.", img: "img/intro/gofast.jpg" },
  { text: "Komunitas solid dan terus berkembang global.", img: "img/intro/community.jpg" },
];

function renderIntroSlideshow(){
  openWindow("Pendahuluan — Sejarah Singkat Golang");

  winFooter.setAttribute('aria-hidden','false');
  winDots.setAttribute('aria-hidden','false');
  btnNext.classList.remove('hidden');
  btnBack.classList.remove('hidden');

  buildDots(INTRO_SLIDES.length);
  slideIndex = 0;
  drawSlide();

  btnBack.onclick = ()=>{ if (slideIndex > 0){ slideIndex--; drawSlide(); } };
  btnNext.onclick = ()=>{ if (slideIndex < INTRO_SLIDES.length - 1){ slideIndex++; drawSlide(); } else { closeWindow(); } };
}
function buildDots(n){
  winDots.innerHTML='';
  for(let i=0;i<n;i++){
    const d=document.createElement('span');
    d.className='win-dot';
    winDots.appendChild(d);
  }
}
function updateDots(pos){
  [...winDots.children].forEach((el,i)=> el.classList.toggle('active', i===pos));
}
function drawSlide(){
  const s = INTRO_SLIDES[slideIndex];
  winBody.innerHTML = `
    <img class="hero" alt="" src="${s.img}" />
    <p>${s.text}</p>
  `;
  updateDots(slideIndex);
  btnBack.classList.toggle('hidden', slideIndex===0);
  btnNext.textContent = (slideIndex===INTRO_SLIDES.length-1) ? 'Finish ✕' : 'Next ❯';
}

// ====== MEMBERS ======
function renderMembersIndex(){
  openWindow('Anggota Kelompok');
  win.setAttribute('data-kind','members');
  winFooter.setAttribute('aria-hidden','true');
  winDots.setAttribute('aria-hidden','true');

  const body = document.createElement('div');
  body.style.display = 'flex';
  body.style.flexDirection = 'column';
  body.style.gap = '14px';
  body.style.height = '100%';

  const heading = document.createElement('h3');
  heading.className = 'members-title';
  heading.textContent = 'Anggota Kelompok';

  const leadRow = document.createElement('div');
  leadRow.style.display = 'grid';
  leadRow.style.gridTemplateColumns = '1fr 1fr';
  leadRow.style.gap = '10px';

  const btnMentor = mkBtn('Mentor', () => renderMemberDetail('MENTOR', { fromIndex:true }));
  const btnKetua  = mkBtn('Ketua',  () => renderMemberDetail('A11',    { fromIndex:true }));
  leadRow.append(btnMentor, btnKetua);

  const sub = document.createElement('h4');
  sub.className = 'members-subtitle';
  sub.textContent = 'Anggota';

  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(5, 1fr)'; // 5 kolom
  grid.style.gap = '10px';

  ['A1','A2','A3','A4','A5','A6','A7','A8','A9','A10'].forEach(code=>{
    const b = mkBtn(code, () => renderMemberDetail(code, { fromIndex:true }));
    b.style.width = '100%';
    grid.appendChild(b);
  });

  const tip = document.createElement('p');
  tip.className = 'tip-text';
  tip.textContent = "Tip: bisa juga ketik langsung 'MENTOR', 'KETUA', atau 'A3' di terminal.";

  const box = document.createElement('div');
  box.className = 'member-detail';

  winBody.innerHTML = '';
  body.append(heading, leadRow, sub, grid, tip);
  winBody.appendChild(body);

  function mkBtn(label, onClick){
    const el = document.createElement('button');
    el.className = 'btn';
    el.textContent = label;
    el.onclick = onClick;
    return el;
  }
}

async function renderMemberDetail(code, opts = {}){
  const fromIndex = !!opts.fromIndex;

  try{
    const fname = (code === 'MENTOR') ? 'MENTOR' : code;
    const res = await fetch(`data/members/${fname}.json`, { cache:'no-store' });
    if(!res.ok) throw new Error(`Data ${code} tidak ditemukan`);

    const m = await res.json();

    let roleLabel = m.role || 'Anggota';
    if (code === 'MENTOR') roleLabel = 'Mentor';
    else if (code === 'A11') roleLabel = 'Ketua';

    openWindow(`${m.name || code}`);
    win.setAttribute('data-kind','member-detail');
    winDots.setAttribute('aria-hidden','true');

    if (fromIndex) {
      winFooter.setAttribute('aria-hidden','false');
      btnBack.classList.remove('hidden');
      btnBack.textContent = '❮ Back';
      btnBack.onclick = () => renderMembersIndex();
      btnNext.classList.add('hidden');
      btnNext.onclick = null;
    } else {
      winFooter.setAttribute('aria-hidden','true');
      btnBack.classList.remove('hidden');
      btnNext.classList.remove('hidden');
    }

    // layout: foto kiri, detail kanan
    const box = document.createElement('div');
    box.style.display = 'grid';
    box.style.gridTemplateColumns = '120px 1fr';
    box.style.gap = '12px 16px';
    box.style.alignItems = 'start';

    const av = document.createElement('img');
    av.className = 'hero';
    av.style.maxHeight = '120px';
    av.style.objectFit = 'cover';
    av.style.filter = 'grayscale(100%) contrast(1.05)';
    av.src = m.photo || '';
    av.alt = `${m.name || code}`;
    box.appendChild(av);

    const det = document.createElement('div');
    det.innerHTML = `
      <p class="dim" style="margin:0 0 6px">${roleLabel} · ${code}</p>
      <p style="margin:0 0 6px"><strong>${m.name || '-'}</strong></p>
      <p style="margin:0 0 6px">Instagram: ${m.ig ? `<a href="https://instagram.com/${m.ig}" target="_blank">@${m.ig}</a>` : '—'}</p>
      <p>${m.bio || '—'}</p>
    `;
    box.appendChild(det);

    winBody.innerHTML = '';
    winBody.appendChild(box);
  }catch(err){
    winBody.innerHTML = `<p class="error">${err.message}</p>`;
    if (!fromIndex) winFooter.setAttribute('aria-hidden','true');
  }
}

// ====== MATERI ======
async function renderMateri(cmd){
  try{
    openWindow(titleCase(cmd.replace(/-/g,' ')));
    // BUKAN slideshow => sembunyikan nav & dots
    winFooter.setAttribute('aria-hidden','true');
    winDots.setAttribute('aria-hidden','true');

    const url = `./data/materi/${cmd}.json`;
    let res;
    try {
      res = await fetch(url, { cache: 'no-store' });
    } catch (e) {
      throw new Error(`Gagal fetch (network): ${url}\nDetail: ${e.message}`);
    }
    if (!res.ok) {
      throw new Error(`Gagal fetch (HTTP ${res.status}): ${url}`);
    }
    const data = await res.json();

    const frag = document.createDocumentFragment();

    // Hero image (khusus di atas, full)
    if (data.heroImage){
      const img = document.createElement('img');
      img.className = 'hero';
      img.alt = '';
      img.src = data.heroImage;
      frag.appendChild(img);
    }

    // Header info (Pemateri & Moderator) — opsional
    if (data.pemateri || data.moderator){
      const meta = document.createElement('div');
      meta.style.display = 'grid';
      meta.style.gridTemplateColumns = '120px 1fr';
      meta.style.gap = '4px 10px';
      meta.style.margin = '6px 0 10px';

      const k1 = document.createElement('div'); k1.className='dim'; k1.textContent='Pemateri';
      const v1 = document.createElement('div'); v1.textContent = data.pemateri || '—';
      meta.appendChild(k1); meta.appendChild(v1);

      const k2 = document.createElement('div'); k2.className='dim'; k2.textContent='Moderator';
      const v2 = document.createElement('div'); v2.textContent = data.moderator || '—';
      meta.appendChild(k2); meta.appendChild(v2);

      frag.appendChild(meta);
    }

    // Content blocks
    if (Array.isArray(data.content)){
      for (const block of data.content){
        if (block.type === 'subheading'){
          const h = document.createElement('h3'); h.textContent = block.text || ''; frag.appendChild(h);
        } else if (block.type === 'paragraph'){
          const p = document.createElement('p'); p.textContent = block.text || ''; frag.appendChild(p);
        } else if (block.type === 'list' && Array.isArray(block.items)){
          const ul = document.createElement('ul');
          block.items.forEach(it=>{ const li=document.createElement('li'); li.textContent=it; ul.appendChild(li); });
          frag.appendChild(ul);
        } else if (block.type === 'image' && block.src){
          const im = document.createElement('img');
          im.src = block.src;
          im.alt = block.caption || '';

          // mode gambar → pilih class
          if (block.mode === 'portrait') {
            im.className = 'img-portrait';
          } else if (block.mode === 'landscape') {
            im.className = 'img-landscape';
          } else if (block.mode === 'square') {
            im.className = 'img-square';
          } else if (block.mode === 'materi') {
            im.className = 'img-materi';
          } else {
            im.className = 'img-materi'; // default bingkai kecil
          }

          frag.appendChild(im);

          if (block.caption){
            const cap = document.createElement('p');
            cap.className = 'dim';
            cap.style.textAlign = 'center';
            cap.textContent = block.caption;
            frag.appendChild(cap);
          }
        }
      }
    }

    winBody.innerHTML = '';
    winBody.appendChild(frag);
  }catch(err){
    winBody.innerHTML = `<p class="error">${String(err.message || err)}</p>`;
    console.error(err);
  }
}


function titleCase(s){ return s.replace(/\w\S*/g, t=> t[0].toUpperCase()+t.slice(1)); }


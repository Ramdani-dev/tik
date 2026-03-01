import './style.css'
import * as THREE from 'three'

// ============================================================
//  DATA
// ============================================================

interface StepTag { icon: string; label: string }
interface SubStep { text: string }
interface Tool { icon: string; name: string; type: string }
interface Step {
  num: number; icon: string; title: string; color: string
  desc: string; tags: StepTag[]; subSteps: SubStep[]; tools: Tool[]
}

const steps: Step[] = [
  {
    num: 1, icon: '🔑', color: 'indigo',
    title: 'Klasifikasi & Identifikasi Dokumen',
    desc: 'Langkah pertama adalah mengidentifikasi dan mengklasifikasikan seluruh dokumen rahasia berdasarkan tingkat sensitivitasnya: <strong>"Sangat Rahasia"</strong>, <strong>"Rahasia"</strong>, dan <strong>"Terbatas"</strong>. Klasifikasi yang jelas memungkinkan Andi menentukan tingkat perlindungan yang tepat untuk setiap kategori dokumen sehingga sumber daya keamanan dialokasikan secara efisien.',
    tags: [{ icon: '📂', label: 'Kategorisasi' }, { icon: '🏷️', label: 'Label Keamanan' }, { icon: '📊', label: 'Sensitivitas' }],
    subSteps: [
      { text: 'Buat inventaris lengkap semua dokumen yang dimiliki.' },
      { text: 'Tentukan kriteria klasifikasi: Sangat Rahasia, Rahasia, Terbatas, dan Umum.' },
      { text: 'Beri label/tag pada setiap dokumen sesuai klasifikasinya.' },
      { text: 'Tentukan siapa saja yang boleh mengakses setiap level klasifikasi.' },
      { text: 'Review dan perbarui klasifikasi secara berkala (minimal 6 bulan sekali).' }
    ],
    tools: [
      { icon: '📁', name: 'Microsoft Purview', type: 'Data Classification' },
      { icon: '🏷️', name: 'Titus Classification', type: 'Document Labeling' },
      { icon: '📊', name: 'Varonis', type: 'Data Discovery' }
    ]
  },
  {
    num: 2, icon: '🔐', color: 'cyan',
    title: 'Enkripsi Dokumen (Encryption)',
    desc: 'Andi harus mengenkripsi semua dokumen rahasia menggunakan algoritma enkripsi yang kuat seperti <strong>AES-256</strong>. Enkripsi mengubah isi dokumen menjadi kode yang tidak bisa dibaca tanpa kunci dekripsi. Meskipun dokumen berhasil dicuri, isinya tetap aman dan tidak bisa diakses oleh pihak yang tidak memiliki kunci yang sah.',
    tags: [{ icon: '🔒', label: 'AES-256' }, { icon: '🗝️', label: 'Kunci Dekripsi' }, { icon: '🛡️', label: 'End-to-End' }],
    subSteps: [
      { text: 'Pilih algoritma enkripsi yang kuat (AES-256 untuk simetris, RSA-2048 untuk asimetris).' },
      { text: 'Enkripsi dokumen saat disimpan (at rest) dan saat dikirim (in transit).' },
      { text: 'Kelola kunci enkripsi dengan aman menggunakan Key Management System (KMS).' },
      { text: 'Terapkan enkripsi pada semua media penyimpanan termasuk USB dan hard drive.' },
      { text: 'Gunakan protokol HTTPS/TLS untuk transfer dokumen melalui jaringan.' }
    ],
    tools: [
      { icon: '🔐', name: 'VeraCrypt', type: 'Disk Encryption' },
      { icon: '🔒', name: 'BitLocker', type: 'Full Disk Encryption' },
      { icon: '📧', name: 'GPG/PGP', type: 'File Encryption' },
      { icon: '☁️', name: 'AWS KMS', type: 'Key Management' }
    ]
  },
  {
    num: 3, icon: '👥', color: 'emerald',
    title: 'Kontrol Akses (Access Control)',
    desc: 'Terapkan sistem kontrol akses ketat di mana hanya pengguna yang telah diotorisasi yang boleh mengakses dokumen tertentu. Gunakan <strong>Role-Based Access Control (RBAC)</strong> agar setiap user mendapat hak akses sesuai perannya, serta prinsip <strong>least privilege</strong> — memberikan hak akses seminimal mungkin yang dibutuhkan untuk menjalankan tugasnya.',
    tags: [{ icon: '🎭', label: 'RBAC' }, { icon: '⚖️', label: 'Least Privilege' }, { icon: '✅', label: 'Otorisasi' }],
    subSteps: [
      { text: 'Identifikasi peran (role) yang ada dalam organisasi: Admin, Manager, Staff, dll.' },
      { text: 'Tentukan hak akses spesifik untuk setiap role (read, write, delete, share).' },
      { text: 'Terapkan prinsip Need-to-Know — akses hanya diberikan jika diperlukan.' },
      { text: 'Buat prosedur persetujuan (approval) untuk permintaan akses baru.' },
      { text: 'Lakukan review hak akses berkala dan cabut akses yang tidak lagi diperlukan.' }
    ],
    tools: [
      { icon: '🏢', name: 'Active Directory', type: 'Identity Management' },
      { icon: '🔑', name: 'Okta', type: 'IAM Platform' },
      { icon: '👤', name: 'Azure AD', type: 'Cloud IAM' }
    ]
  },
  {
    num: 4, icon: '📱', color: 'amber',
    title: 'Autentikasi Multi-Faktor (MFA)',
    desc: 'Selain password, terapkan verifikasi tambahan melalui <strong>kode OTP</strong> via SMS/email, aplikasi authenticator, atau <strong>biometrik</strong> (sidik jari/pengenalan wajah). MFA membuat akses ilegal sangat sulit karena penyerang harus melewati lebih dari satu lapisan verifikasi, bahkan jika password berhasil diketahui.',
    tags: [{ icon: '📱', label: 'OTP' }, { icon: '👆', label: 'Biometrik' }, { icon: '🔐', label: '2FA/MFA' }],
    subSteps: [
      { text: 'Aktifkan MFA untuk semua akun yang mengakses dokumen rahasia.' },
      { text: 'Gunakan kombinasi: sesuatu yang diketahui (password) + dimiliki (OTP) + identitas (biometrik).' },
      { text: 'Pilih aplikasi authenticator (Google Authenticator, Microsoft Authenticator) daripada SMS OTP.' },
      { text: 'Siapkan metode recovery (backup codes) untuk situasi darurat.' },
      { text: 'Terapkan kebijakan password kuat: minimal 12 karakter, kombinasi huruf/angka/simbol.' }
    ],
    tools: [
      { icon: '📱', name: 'Google Authenticator', type: 'TOTP App' },
      { icon: '🔑', name: 'YubiKey', type: 'Hardware Key' },
      { icon: '🛡️', name: 'Duo Security', type: 'MFA Platform' }
    ]
  },
  {
    num: 5, icon: '📋', color: 'rose',
    title: 'Audit Trail & Monitoring',
    desc: 'Aktifkan sistem pencatatan log <strong>(audit trail)</strong> yang mencatat setiap aktivitas: siapa yang mengakses, kapan, dan apa yang dilakukan (membaca, mengedit, mengunduh, menghapus). <strong>Monitoring real-time</strong> penting untuk mendeteksi aktivitas mencurigakan dan merespons ancaman keamanan secara cepat dan efektif.',
    tags: [{ icon: '📝', label: 'Logging' }, { icon: '👁️', label: 'Real-time' }, { icon: '🚨', label: 'Alert System' }],
    subSteps: [
      { text: 'Aktifkan logging untuk semua akses, modifikasi, dan penghapusan dokumen.' },
      { text: 'Catat metadata: user ID, timestamp, IP address, jenis aksi, dan nama dokumen.' },
      { text: 'Implementasi SIEM (Security Information and Event Management) untuk analisis log.' },
      { text: 'Buat alert otomatis untuk aktivitas mencurigakan (akses di luar jam kerja, download massal).' },
      { text: 'Simpan log minimal 1 tahun dan lindungi dari modifikasi (write-once storage).' }
    ],
    tools: [
      { icon: '📊', name: 'Splunk', type: 'SIEM Platform' },
      { icon: '🔍', name: 'ELK Stack', type: 'Log Analysis' },
      { icon: '🛡️', name: 'Microsoft Sentinel', type: 'Cloud SIEM' }
    ]
  },
  {
    num: 6, icon: '💾', color: 'violet',
    title: 'Backup & Disaster Recovery',
    desc: 'Buat <strong>backup rutin</strong> yang terenkripsi dan simpan salinannya di lokasi berbeda <strong>(off-site backup)</strong>. Siapkan <strong>disaster recovery plan</strong> yang jelas agar dokumen dapat dipulihkan jika terjadi kerusakan hardware, bencana alam, atau serangan ransomware yang mengunci semua data.',
    tags: [{ icon: '☁️', label: 'Cloud Backup' }, { icon: '🔄', label: 'Recovery' }, { icon: '📦', label: 'Off-site' }],
    subSteps: [
      { text: 'Terapkan strategi backup 3-2-1: 3 salinan, 2 media berbeda, 1 off-site.' },
      { text: 'Jadwalkan backup otomatis (harian untuk data kritis, mingguan untuk data umum).' },
      { text: 'Enkripsi semua salinan backup dengan kunci yang berbeda dari data utama.' },
      { text: 'Uji prosedur recovery secara berkala (minimal setiap 3 bulan).' },
      { text: 'Dokumentasikan RTO (Recovery Time Objective) dan RPO (Recovery Point Objective).' }
    ],
    tools: [
      { icon: '☁️', name: 'Veeam Backup', type: 'Backup Solution' },
      { icon: '💾', name: 'Acronis', type: 'Cyber Protection' },
      { icon: '🌐', name: 'Google Cloud Storage', type: 'Cloud Backup' }
    ]
  },
  {
    num: 7, icon: '📚', color: 'blue',
    title: 'Edukasi & Kebijakan Keamanan',
    desc: 'Buat <strong>kebijakan keamanan informasi</strong> secara tertulis dan sosialisasikan ke semua pihak. Adakan <strong>pelatihan keamanan siber rutin</strong> agar semua orang memahami pentingnya menjaga kerahasiaan, mengenali ancaman <strong>phishing</strong>, dan mengetahui cara melaporkan dan menangani insiden keamanan.',
    tags: [{ icon: '📖', label: 'Policy' }, { icon: '🎓', label: 'Training' }, { icon: '🤝', label: 'Sosialisasi' }],
    subSteps: [
      { text: 'Buat dokumen kebijakan keamanan informasi (Information Security Policy).' },
      { text: 'Adakan training keamanan siber wajib untuk semua karyawan (minimal 2x setahun).' },
      { text: 'Lakukan simulasi phishing untuk menguji kewaspadaan karyawan.' },
      { text: 'Buat prosedur pelaporan insiden yang jelas dan mudah diakses.' },
      { text: 'Tunjuk tim Incident Response yang bertanggung jawab menangani insiden keamanan.' }
    ],
    tools: [
      { icon: '🎓', name: 'KnowBe4', type: 'Security Training' },
      { icon: '🐟', name: 'GoPhish', type: 'Phishing Simulation' },
      { icon: '📋', name: 'ISO 27001', type: 'Security Standard' }
    ]
  }
]

interface Threat { icon: string; title: string; desc: string; severity: string; sevClass: string; type: string }
const threats: Threat[] = [
  { icon: '🦠', title: 'Malware & Virus', desc: 'Software berbahaya yang menyusup ke sistem untuk mencuri, merusak, atau mengenkripsi data tanpa izin pengguna.', severity: 'CRITICAL', sevClass: 'critical', type: 'malware' },
  { icon: '🎣', title: 'Phishing Attack', desc: 'Serangan rekayasa sosial melalui email/pesan palsu yang mengelabui korban agar menyerahkan kredensial atau data sensitif.', severity: 'HIGH', sevClass: 'high', type: 'phishing' },
  { icon: '👤', title: 'Insider Threat', desc: 'Ancaman dari orang dalam (karyawan, kontraktor) yang menyalahgunakan akses mereka untuk mencuri atau membocorkan data.', severity: 'HIGH', sevClass: 'high', type: 'insider' },
  { icon: '💰', title: 'Ransomware', desc: 'Malware yang mengenkripsi seluruh data korban dan meminta tebusan untuk mengembalikan akses ke dokumen.', severity: 'CRITICAL', sevClass: 'critical', type: 'ransom' }
]

interface AltStep { icon: string; title: string; desc: string }
const altSteps: AltStep[] = [
  { icon: '🌐', title: 'Virtual Private Network (VPN)', desc: 'Gunakan VPN saat mengakses dokumen dari jarak jauh untuk mengenkripsi seluruh lalu lintas jaringan dan mencegah penyadapan data oleh pihak ketiga.' },
  { icon: '💧', title: 'Digital Watermarking', desc: 'Tambahkan watermark digital pada setiap dokumen yang berisi identitas pengakses, sehingga jika terjadi kebocoran, sumber kebocoran dapat dilacak.' },
  { icon: '🔥', title: 'Firewall & IDS/IPS', desc: 'Pasang firewall dan sistem deteksi/pencegahan intrusi (IDS/IPS) untuk memantau dan memblokir lalu lintas jaringan yang mencurigakan secara otomatis.' },
  { icon: '📝', title: 'Digital Rights Management (DRM)', desc: 'Terapkan DRM untuk mengontrol apa yang bisa dilakukan pengguna terhadap dokumen: apakah boleh mencetak, menyalin, atau meneruskan ke orang lain.' },
  { icon: '🗑️', title: 'Secure Document Disposal', desc: 'Terapkan prosedur penghancuran dokumen yang aman — gunakan secure delete untuk file digital dan shredder untuk dokumen fisik agar tidak bisa dipulihkan.' },
  { icon: '⏰', title: 'Expiry & Auto-Delete', desc: 'Tetapkan tanggal kedaluwarsa pada dokumen sensitif yang secara otomatis menghapus atau mengunci akses setelah periode tertentu berakhir.' }
]

const checklistItems = [
  'Semua dokumen sudah diklasifikasikan dan diberi label',
  'Enkripsi AES-256 diterapkan pada semua dokumen rahasia',
  'Sistem RBAC dan hak akses sudah dikonfigurasi',
  'Multi-Factor Authentication (MFA) aktif untuk semua user',
  'Audit log dan monitoring real-time berjalan',
  'Backup otomatis terjadwal dan terenkripsi',
  'Prosedur disaster recovery sudah didokumentasikan',
  'Kebijakan keamanan tertulis dan disosialisasikan',
  'Training keamanan siber dilakukan rutin',
  'Simulasi phishing sudah dijalankan'
]

// ============================================================
//  THREE.JS 3D
// ============================================================
function init3D(): void {
  const c = document.getElementById('three-canvas') as HTMLCanvasElement
  if (!c) return
  const scene = new THREE.Scene()
  const cam = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000)
  const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true })
  r.setSize(innerWidth, innerHeight); r.setPixelRatio(Math.min(devicePixelRatio, 2))

  const g = new THREE.Group(); scene.add(g)
  const wm = (clr: number, o: number) => new THREE.MeshBasicMaterial({ color: clr, wireframe: true, transparent: true, opacity: o })

  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(2.8, 1), wm(0x818cf8, 0.07)); g.add(ico)
  const dod = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 0), wm(0xa78bfa, 0.09)); g.add(dod)
  const tk = new THREE.Mesh(new THREE.TorusKnotGeometry(3.2, 0.08, 100, 8, 2, 3), wm(0x22d3ee, 0.05)); g.add(tk)
  const sm = (clr: number, o: number) => new THREE.MeshBasicMaterial({ color: clr, transparent: true, opacity: o })
  const t1 = new THREE.Mesh(new THREE.TorusGeometry(4, 0.02, 16, 100), sm(0x818cf8, 0.07)); t1.rotation.x = Math.PI / 3; g.add(t1)
  const t2 = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.015, 16, 100), sm(0xa78bfa, 0.04)); t2.rotation.x = -Math.PI / 4; t2.rotation.z = Math.PI / 6; g.add(t2)

  const pC = 500, pG = new THREE.BufferGeometry(), pos = new Float32Array(pC * 3), col = new Float32Array(pC * 3)
  const pal = [new THREE.Color(0x818cf8), new THREE.Color(0xa78bfa), new THREE.Color(0x22d3ee), new THREE.Color(0x34d399), new THREE.Color(0x60a5fa)]
  for (let i = 0; i < pC; i++) { pos[i * 3] = (Math.random() - .5) * 35; pos[i * 3 + 1] = (Math.random() - .5) * 35; pos[i * 3 + 2] = (Math.random() - .5) * 35; const cc = pal[Math.floor(Math.random() * pal.length)]; col[i * 3] = cc.r; col[i * 3 + 1] = cc.g; col[i * 3 + 2] = cc.b }
  pG.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pG.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const pts = new THREE.Points(pG, new THREE.PointsMaterial({ size: .035, vertexColors: true, transparent: true, opacity: .45, sizeAttenuation: true })); scene.add(pts)

  const shapes: THREE.Mesh[] = []; const gs = [() => new THREE.TetrahedronGeometry(.15), () => new THREE.OctahedronGeometry(.12), () => new THREE.BoxGeometry(.1, .1, .1)]
  for (let i = 0; i < 18; i++) { const mm = new THREE.Mesh(gs[i % 3](), wm(pal[Math.floor(Math.random() * pal.length)].getHex(), .16)); mm.position.set((Math.random() - .5) * 18, (Math.random() - .5) * 18, (Math.random() - .5) * 12); mm.userData = { rs: Math.random() * .015 + .003, fs: Math.random() * .002 + .001, fo: Math.random() * Math.PI * 2 }; scene.add(mm); shapes.push(mm) }
  cam.position.z = 9
  let mx = 0, my = 0, sy = 0
  document.addEventListener('mousemove', e => { mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2 })
  addEventListener('scroll', () => { sy = scrollY })
    ; (function anim() { requestAnimationFrame(anim); const t = Date.now() * .001; ico.rotation.x += .0015; ico.rotation.y += .002; dod.rotation.x -= .003; dod.rotation.y += .004; tk.rotation.x += .001; tk.rotation.y -= .0015; tk.rotation.z += .0005; t1.rotation.z += .002; t2.rotation.z -= .0015; t2.rotation.y += .0008; pts.rotation.y += .00025; pts.rotation.x += .0001; g.rotation.x += (my * .08 - g.rotation.x) * .015; g.rotation.y += (mx * .08 - g.rotation.y) * .015; g.position.y = sy * .0015; shapes.forEach(s => { s.rotation.x += s.userData.rs; s.rotation.y += s.userData.rs * .7; s.position.y += Math.sin(t + s.userData.fo) * s.userData.fs }); r.render(scene, cam) })()
  addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); r.setSize(innerWidth, innerHeight) })
}

// ============================================================
//  2D PARTICLES
// ============================================================
function initParticles(): void {
  const c = document.getElementById('particle-canvas') as HTMLCanvasElement
  if (!c) return; const x = c.getContext('2d')!; c.width = innerWidth; c.height = innerHeight
  interface P { x: number; y: number; s: number; vx: number; vy: number; o: number; c: string; p: number; ps: number }
  const ps: P[] = []; const cs = ['rgba(129,140,248,', 'rgba(167,139,250,', 'rgba(34,211,238,', 'rgba(96,165,250,']
  for (let i = 0; i < 45; i++) { ps.push({ x: Math.random() * c.width, y: Math.random() * c.height, s: Math.random() * 1.6 + .5, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22, o: Math.random() * .35 + .1, c: cs[Math.floor(Math.random() * cs.length)], p: 0, ps: Math.random() * .012 + .006 }) }
  ; (function d() {
    x.clearRect(0, 0, c.width, c.height); for (let i = 0; i < ps.length; i++)for (let j = i + 1; j < ps.length; j++) { const dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y, dd = Math.sqrt(dx * dx + dy * dy); if (dd < 130) { x.strokeStyle = `rgba(129,140,248,${(1 - dd / 130) * .05})`; x.lineWidth = .4; x.beginPath(); x.moveTo(ps[i].x, ps[i].y); x.lineTo(ps[j].x, ps[j].y); x.stroke() } }
    ps.forEach(p => { p.p += p.ps; const co = p.o + Math.sin(p.p) * .1; x.beginPath(); x.arc(p.x, p.y, p.s, 0, Math.PI * 2); x.fillStyle = p.c + co + ')'; x.fill(); x.beginPath(); x.arc(p.x, p.y, p.s * 3, 0, Math.PI * 2); x.fillStyle = p.c + (co * .08) + ')'; x.fill(); p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > c.width) p.vx *= -1; if (p.y < 0 || p.y > c.height) p.vy *= -1 }); requestAnimationFrame(d)
  })()
  addEventListener('resize', () => { c.width = innerWidth; c.height = innerHeight })
}

// ============================================================
//  CURSOR + PROGRESS
// ============================================================
function initCursor(): void {
  if (innerWidth < 768) return
  const dot = document.querySelector('.cursor-dot') as HTMLElement, ring = document.querySelector('.cursor-ring') as HTMLElement, glow = document.querySelector('.cursor-glow') as HTMLElement
  if (!dot || !ring || !glow) return
  let cx = 0, cy = 0, rx = 0, ry = 0
  document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; dot.style.left = cx - 4 + 'px'; dot.style.top = cy - 4 + 'px'; glow.style.left = cx - 250 + 'px'; glow.style.top = cy - 250 + 'px' })
    ; (function a() { rx += (cx - rx) * .12; ry += (cy - ry) * .12; ring.style.left = rx - 20 + 'px'; ring.style.top = ry - 20 + 'px'; requestAnimationFrame(a) })()
  document.querySelectorAll('a,button,.step-card,.gallery-item,.pillar,.tag,.btn,.stag,.tool-chip,.threat-card,.alt-card,.checklist li,.step-tab').forEach(el => { el.addEventListener('mouseenter', () => ring.classList.add('hovering')); el.addEventListener('mouseleave', () => ring.classList.remove('hovering')) })
}

function initProgress(): void {
  const bar = document.querySelector('.progress-bar') as HTMLElement
  if (!bar) return
  addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (scrollY / h) * 100 + '%' })
}

// ============================================================
//  RENDER APP
// ============================================================
function createApp(): void {
  const app = document.getElementById('app')!
  const mq = ['KEAMANAN DATA', 'ENKRIPSI AES-256', 'KONTROL AKSES', 'MFA', 'AUDIT TRAIL', 'BACKUP', 'KEBIJAKAN', 'FIREWALL', 'VPN', 'DRM']
  const mqHTML = mq.map(t => `<span><span class="m-dot"></span>${t}</span>`).join('')

  app.innerHTML = `
<canvas id="three-canvas"></canvas>
<canvas id="particle-canvas"></canvas>
<div class="cursor-dot"></div>
<div class="cursor-ring"></div>
<div class="cursor-glow"></div>
<div class="progress-bar" style="width:0%"></div>

<div class="app">

<!-- NAV -->
<nav class="nav" id="navbar"><div class="nav-inner">
  <a href="#" class="nav-logo"><span class="logo-icon">🔐</span>SecureDoc</a>
  <ul class="nav-links" id="navLinks">
    <li><a href="#home" class="active">Beranda</a></li>
    <li><a href="#context">Konteks</a></li>
    <li><a href="#steps">Langkah</a></li>
    <li><a href="#threats">Ancaman</a></li>
    <li><a href="#alt">Alternatif</a></li>
    <li><a href="#summary">Ringkasan</a></li>
  </ul>
  <button class="nav-ham" id="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
</div></nav>

<!-- HERO -->
<section class="hero" id="home"><div class="hero-grid">
  <div class="hero-left">
    <div class="hero-tag"><span class="tag-dot"></span>Tugas TIK — Keamanan Informasi</div>
    <h1><span class="rw" style="animation-delay:.2s">Mengamankan</span><br><span class="rw grad" style="animation-delay:.4s">Dokumen</span> <span class="rw grad" style="animation-delay:.52s">Rahasia</span></h1>
    <p class="hero-p">Panduan lengkap & komprehensif langkah-langkah strategis untuk memastikan dokumen rahasia aman dari akses pihak yang tidak berhak.</p>
    <div class="hero-btns">
      <a href="#steps" class="btn btn-glow">📖 Lihat Langkah</a>
      <a href="#threats" class="btn btn-glass">⚠️ Lihat Ancaman</a>
    </div>
    <div class="hero-chips">
      <div class="chip"><span class="chip-num"><span class="counter" data-target="7">0</span></span><span class="chip-label">Langkah Utama</span></div>
      <div class="chip"><span class="chip-num"><span class="counter" data-target="6">0</span></span><span class="chip-label">Langkah Alternatif</span></div>
      <div class="chip"><span class="chip-num"><span class="counter" data-target="100">0</span>%</span><span class="chip-label">Proteksi</span></div>
    </div>
  </div>
  <div class="hero-right"><div class="hero-img-wrap">
    <div class="hero-img-ring"></div><div class="hero-img-ring"></div>
    <img src="/hero-shield.png" alt="Cyber Shield" />
    <div class="float-badge">🔒 Encrypted</div>
    <div class="float-badge">🛡️ Protected</div>
    <div class="float-badge">⚡ Real-time</div>
  </div></div>
</div>
<div class="scroll-hint"><div class="arrow"></div><span>Scroll</span></div>
</section>

<!-- MARQUEE -->
<div class="marquee-strip"><div class="marquee-inner">${mqHTML}${mqHTML}</div></div>

<!-- CONTEXT -->
<section class="ctx" id="context"><div class="wrap">
  <div class="anim-border reveal"><div class="ctx-inner">
    <div class="ctx-visual"><div class="ctx-img-wrap"><img src="/encrypted-vault.png" alt="Vault" /></div></div>
    <div class="ctx-text">
      <h3>📌 Soal / Pertanyaan</h3>
      <div class="q-block">Andi memiliki kumpulan dokumen yang bersifat rahasia dan hanya pihak tertentu saja yang bisa mengaksesnya. Jelaskan langkah-langkah yang harus dilakukan oleh Andi untuk memastikan bahwa semua dokumen yang dimaksud benar-benar aman dari akses orang yang tidak berhak.</div>
      <div class="tags">
        <span class="tag">🔒 Keamanan Data</span><span class="tag">📄 Manajemen Dokumen</span>
        <span class="tag">🛡️ Proteksi Akses</span><span class="tag">🔐 Kriptografi</span>
      </div>
    </div>
  </div></div>
</div></section>

<!-- STEPS -->
<section class="section" id="steps"><div class="wrap">
  <div class="sec-head">
    <div class="sec-badge">✨ JAWABAN UTAMA</div>
    <h2 class="sec-title">7 Langkah Pengamanan Dokumen</h2>
    <p class="sec-sub">Setiap langkah dilengkapi dengan penjelasan detail, sub-langkah implementasi, dan rekomendasi tools.</p>
  </div>
  <div class="steps-list">
    ${steps.map(s => `
    <div class="step-card" data-c="${s.color}" data-step="${s.num}">
      <div class="step-card-head">
        <div class="step-icon-box">${s.icon}</div>
        <h3><span class="step-label">${s.num}</span> ${s.title}</h3>
      </div>
      <div class="step-tabs">
        <button class="step-tab active" data-tab="explain" data-card="${s.num}">📝 Penjelasan</button>
        <button class="step-tab" data-tab="substeps" data-card="${s.num}">📋 Sub-Langkah</button>
        <button class="step-tab" data-tab="tools" data-card="${s.num}">🛠️ Tools</button>
      </div>
      <div class="step-tab-content">
        <div class="step-tab-pane active" data-pane="explain" data-card="${s.num}">
          <p class="step-desc">${s.desc}</p>
          <div class="step-tags">${s.tags.map(t => `<span class="stag"><span>${t.icon}</span> ${t.label}</span>`).join('')}</div>
        </div>
        <div class="step-tab-pane" data-pane="substeps" data-card="${s.num}">
          <ul class="sub-steps">${s.subSteps.map((ss, i) => `<li><span class="ss-num">${i + 1}</span><span>${ss.text}</span></li>`).join('')}</ul>
        </div>
        <div class="step-tab-pane" data-pane="tools" data-card="${s.num}">
          <div class="tools-grid">${s.tools.map(t => `<div class="tool-chip"><span class="tc-icon">${t.icon}</span><div><div class="tc-name">${t.name}</div><div class="tc-type">${t.type}</div></div></div>`).join('')}</div>
        </div>
      </div>
    </div>`).join('')}
  </div>
</div></section>

<!-- THREATS -->
<section class="threat-section" id="threats"><div class="wrap">
  <div class="sec-head">
    <div class="sec-badge">⚠️ ANCAMAN</div>
    <h2 class="sec-title">Jenis Ancaman Keamanan</h2>
    <p class="sec-sub">Kenali ancaman yang mengintai dokumen rahasia agar dapat mengambil langkah pencegahan yang tepat.</p>
  </div>
  <div class="threat-visual reveal"><img src="/threat-landscape.png" alt="Threat Dashboard" /></div>
  <div class="threat-grid">
    ${threats.map(t => `
    <div class="threat-card reveal" data-t="${t.type}">
      <div class="threat-icon">${t.icon}</div>
      <div>
        <h4>${t.title}</h4>
        <p>${t.desc}</p>
        <span class="severity ${t.sevClass}">${t.severity}</span>
      </div>
    </div>`).join('')}
  </div>
</div></section>

<!-- ALTERNATIVE STEPS -->
<section class="alt-section" id="alt"><div class="wrap">
  <div class="sec-head">
    <div class="sec-badge">💡 ALTERNATIF</div>
    <h2 class="sec-title">Langkah-langkah Alternatif</h2>
    <p class="sec-sub">Selain 7 langkah utama, berikut adalah langkah tambahan yang dapat memperkuat keamanan dokumen.</p>
  </div>
  <div class="alt-grid">
    ${altSteps.map((a, i) => `
    <div class="alt-card reveal">
      <div class="alt-card-inner">
        <div class="alt-num">ALTERNATIF ${i + 1}</div>
        <h4>${a.icon} ${a.title}</h4>
        <p>${a.desc}</p>
      </div>
    </div>`).join('')}
  </div>
</div></section>

<!-- CHECKLIST -->
<section class="checklist-section" id="checklist"><div class="wrap">
  <div class="sec-head">
    <div class="sec-badge">✅ CHECKLIST</div>
    <h2 class="sec-title">Security Checklist</h2>
    <p class="sec-sub">Gunakan checklist interaktif ini untuk memastikan semua langkah keamanan sudah diterapkan.</p>
  </div>
  <div class="checklist-wrap">
    <div class="checklist-img"><img src="/security-checklist.png" alt="Checklist" /></div>
    <div>
      <ul class="checklist" id="checklist-list">
        ${checklistItems.map((c, i) => `<li data-idx="${i}"><span class="ck-box"></span><span>${c}</span></li>`).join('')}
      </ul>
      <div class="check-score">
        <div class="score-num" id="scoreNum">0%</div>
        <div class="score-label">Tingkat Kesiapan Keamanan</div>
        <div class="check-bar"><div class="check-bar-fill" id="scoreBar" style="width:0%"></div></div>
      </div>
    </div>
  </div>
</div></section>

<!-- GALLERY -->
<section class="gallery" id="gallery"><div class="wrap">
  <div class="sec-head">
    <div class="sec-badge">🎨 VISUAL</div>
    <h2 class="sec-title">Visualisasi Keamanan</h2>
  </div>
  <div class="gallery-grid">
    <div class="gallery-item"><img src="/hero-shield.png" alt="Shield" /><div class="gallery-overlay"><h4>🛡️ Cyber Shield</h4><p>Pertahanan berlapis data sensitif</p></div></div>
    <div class="gallery-item"><img src="/encrypted-vault.png" alt="Vault" /><div class="gallery-overlay"><h4>🔐 Encrypted Vault</h4><p>Penyimpanan dokumen terenkripsi</p></div></div>
    <div class="gallery-item"><img src="/biometric-auth.png" alt="Biometric" /><div class="gallery-overlay"><h4>👆 Biometric Auth</h4><p>Verifikasi sidik jari & wajah</p></div></div>
  </div>
</div></section>

<!-- PILLARS + CONCLUSION -->
<section class="pillars" id="summary"><div class="wrap">
  <div class="sec-head">
    <div class="sec-badge">📊 RINGKASAN</div>
    <h2 class="sec-title">Tiga Pilar Keamanan</h2>
    <p class="sec-sub">Semua langkah berlandaskan pada <strong>CIA Triad</strong>.</p>
  </div>
  <div class="pillar-grid">
    <div class="pillar reveal"><div class="pillar-inner"><span class="pillar-icon">🔒</span><h4>Confidentiality</h4><p>Informasi hanya dapat diakses oleh pihak berwenang melalui enkripsi dan kontrol akses ketat.</p></div></div>
    <div class="pillar reveal"><div class="pillar-inner"><span class="pillar-icon">✅</span><h4>Integrity</h4><p>Dokumen tidak diubah, dirusak, atau dimanipulasi oleh pihak tidak bertanggung jawab.</p></div></div>
    <div class="pillar reveal"><div class="pillar-inner"><span class="pillar-icon">⚡</span><h4>Availability</h4><p>Dokumen selalu tersedia dan dapat diakses kapan saja oleh pihak berhak melalui backup.</p></div></div>
  </div>
  <div class="anim-border reveal"><div class="conclusion-inner">
    <span class="conclusion-icon">💡</span>
    <h3>Kesimpulan</h3>
    <p>Dengan menjalankan ketujuh langkah utama secara konsisten — klasifikasi, enkripsi, kontrol akses, MFA, audit trail, backup & recovery, edukasi keamanan — ditambah langkah-langkah alternatif seperti VPN, watermarking, firewall, DRM, secure disposal, dan auto-expiry, Andi dapat memastikan dokumen rahasianya benar-benar terlindungi. Pendekatan <strong>defense in depth</strong> (pertahanan berlapis) menciptakan sistem yang kuat, komprehensif, dan tangguh menghadapi berbagai jenis ancaman siber.</p>
  </div></div>
</div></section>

<!-- FOOTER -->
<footer class="footer"><div class="wrap"><p>Dibuat untuk Tugas TIK — Keamanan Dokumen Rahasia <span class="heart">❤️</span></p></div></footer>

</div>`

  initInteractions()
  init3D()
  initParticles()
  initCursor()
  initProgress()
}

// ============================================================
//  INTERACTIONS
// ============================================================
function initInteractions(): void {
  const navbar = document.getElementById('navbar')!
  addEventListener('scroll', () => navbar.classList.toggle('scrolled', scrollY > 80))

  const ham = document.getElementById('hamburger')!
  const nl = document.getElementById('navLinks')!
  ham.addEventListener('click', () => nl.classList.toggle('open'))
  nl.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nl.classList.remove('open')))

  // Active nav
  const secs = document.querySelectorAll('[id]')
  const anchors = nl.querySelectorAll('a')
  addEventListener('scroll', () => {
    let cur = ''
    secs.forEach(s => { const el = s as HTMLElement; if (el.offsetTop && scrollY >= el.offsetTop - 250) cur = el.id })
    anchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`))
  })

  // Counters
  const cObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { animCount(e.target as HTMLElement, parseInt((e.target as HTMLElement).dataset.target || '0')); cObs.unobserve(e.target) }
  }), { threshold: 0.5 })
  document.querySelectorAll('.counter').forEach(c => cObs.observe(c))

  // Step cards reveal
  const sObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const el = e.target as HTMLElement; setTimeout(() => el.classList.add('visible'), (parseInt(el.dataset.step || '1') - 1) * 100); sObs.unobserve(el) }
  }), { threshold: 0.05 })
  document.querySelectorAll('.step-card').forEach(c => sObs.observe(c))

  // General reveal
  const rObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { (e.target as HTMLElement).classList.add('visible'); rObs.unobserve(e.target) }
  }), { threshold: 0.08 })
  document.querySelectorAll('.reveal').forEach(r => rObs.observe(r))

  // ===== TABS =====
  document.querySelectorAll('.step-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const cardNum = (tab as HTMLElement).dataset.card!
      const tabName = (tab as HTMLElement).dataset.tab!

      // Deactivate all tabs in this card
      document.querySelectorAll(`.step-tab[data-card="${cardNum}"]`).forEach(t => t.classList.remove('active'))
      document.querySelectorAll(`.step-tab-pane[data-card="${cardNum}"]`).forEach(p => p.classList.remove('active'))

      // Activate clicked tab
      tab.classList.add('active')
      document.querySelector(`.step-tab-pane[data-pane="${tabName}"][data-card="${cardNum}"]`)?.classList.add('active')
    })
  })

  // ===== CHECKLIST =====
  const checklistEl = document.getElementById('checklist-list')!
  const scoreNum = document.getElementById('scoreNum')!
  const scoreBar = document.getElementById('scoreBar')!
  const total = checklistEl.querySelectorAll('li').length
  let checked = 0

  checklistEl.querySelectorAll('li').forEach(li => {
    li.addEventListener('click', () => {
      li.classList.toggle('checked')
      checked = checklistEl.querySelectorAll('li.checked').length
      const pct = Math.round((checked / total) * 100)
      scoreNum.textContent = pct + '%'
      scoreBar.style.width = pct + '%'
    })
  })

  // 3D tilt on cards
  const addTilt = (sel: string, strength: number) => {
    document.querySelectorAll(sel).forEach(card => {
      const el = card as HTMLElement
      el.addEventListener('mousemove', (e: MouseEvent) => {
        const r = el.getBoundingClientRect()
        const x = ((e.clientX - r.left) / r.width - 0.5) * strength
        const y = ((e.clientY - r.top) / r.height - 0.5) * strength
        el.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-4px)`
      })
      el.addEventListener('mouseleave', () => { el.style.transform = '' })
    })
  }
  addTilt('.gallery-item', 10)
  addTilt('.pillar', 8)
  addTilt('.threat-card', 6)
  addTilt('.alt-card', 6)

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (this: HTMLAnchorElement, e) {
      e.preventDefault()
      const t = document.querySelector(this.getAttribute('href')!)
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  })
}

function animCount(el: HTMLElement, target: number): void {
  let c = 0; const inc = target / 45
    ; (function t() { c += inc; if (c >= target) { el.textContent = target.toString(); return }; el.textContent = Math.floor(c).toString(); requestAnimationFrame(t) })()
}

// GO
createApp()

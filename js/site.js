/* Tama Andrea Studio — shared frontend controller */
const CONFIG=Object.freeze({
  wa:'6281274852534',
  apps:'/api/public',
  consult:'https://konsultasidesignbytamaandrea.vercel.app/',
  portfolio:'https://muhammadandreatama.vercel.app/',
  review:'https://g.page/r/Cem_1B9sdErlEBM/review'
});
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
function iconSvg(name,className){
 const safe=/^(sun|moon|menu|x|arrow-up-right|arrow-right|palette|image|layout-template|search|copy|accessibility|send|check|clock|star|credit-card|landmark|file-text|refresh-cw|layers-2|message-circle)$/.test(String(name))?name:'arrow-right';
 return '<svg class="'+(className||'ui-icon')+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="/assets/icons/lucide-sprite.svg#'+safe+'"></use></svg>';
}
const ICONS={sun:iconSvg('sun'),moon:iconSvg('moon'),menu:iconSvg('menu'),close:iconSvg('x')};
function decorateIcons(root){
 (root||document).querySelectorAll('button,a.btn,[data-icon]').forEach(function(el){
  if(el.querySelector('.ui-icon'))return;
  const label=(el.textContent||'').trim().toLocaleLowerCase('id');
  const inferred=/layanan/.test(label)?'palette':
   /(pesan|pesanan|order|mulai)/.test(label)?'arrow-up-right':
   /(kontak|masukan|hubungi)/.test(label)?'message-circle':
   /(karya|portofolio|gambar)/.test(label)?'image':
   /(cari|cek status)/.test(label)?'search':
   /(kirim)/.test(label)?'send':
   /(salin|copy)/.test(label)?'copy':
   /(tutup|batal)/.test(label)?'x':
   /(simpan|perbarui)/.test(label)?'check':'arrow-right';
  const name=el.dataset.icon||inferred;
  const markup=iconSvg(name,'ui-icon');
  if(el.dataset.iconPosition==='after')el.insertAdjacentHTML('beforeend',markup);
  else el.insertAdjacentHTML('afterbegin',markup);
 });
}

function theme(){const root=document.documentElement,saved=localStorage.getItem('ta-theme');if(saved==='light'||saved==='dark')root.dataset.theme=saved;const b=$('#theme');if(!b)return;const paint=()=>{const light=root.dataset.theme!=='dark';b.innerHTML=light?ICONS.sun:ICONS.moon;b.setAttribute('aria-label',light?'Gunakan tema gelap':'Gunakan tema terang')};paint();b.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';localStorage.setItem('ta-theme',root.dataset.theme);paint()})}
function nav(){
 const btn=$('#menu'),panel=$('#mobileMenu');
 const items=[
  ['Layanan desain','/layanan.html','palette'],
  ['Karya & ulasan','/karya.html','image'],
  ['Prestasi','/prestasi.html','star'],
  ['Berita studio','/berita.html','file-text'],
  ['Tentang studio','/tentang.html','file-text'],
  ['Bantuan','/bantuan.html','accessibility'],
  ['Pesan','/pesan.html','arrow-up-right',false,true]
 ];
 const current=location.pathname.split('/').pop()||'index.html';
 const isNewsArticle=location.pathname.indexOf('/berita/')===0;const mark=href=>href.endsWith(current)||(isNewsArticle&&href==='/berita.html');
 const render=root=>{
  if(!root)return;
  root.innerHTML=items.map(([label,href,icon,external,primary])=>
   '<a'+(primary?' class="btn btn-primary"':'')+' href="'+href+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+(mark(href)?' aria-current="page"':'')+'>'+iconSvg(icon,'nav-icon')+'<span>'+label+'</span></a>'
  ).join('');
 };
 render($('.nav-links'));render(panel);
 if(!btn||!panel)return;
 const set=open=>{
  panel.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);
  btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Tutup menu':'Buka menu');
  btn.innerHTML=open?ICONS.close:ICONS.menu;
 };
 set(false);btn.addEventListener('click',()=>set(!panel.classList.contains('open')));
 panel.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
 window.addEventListener('resize',()=>{if(innerWidth>980)set(false)});
}
function reveal(){const els=$$('.reveal');if(!els.length)return;if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('visible'));return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});els.forEach(e=>io.observe(e))}
function wa(){$$('[data-wa]').forEach(b=>b.addEventListener('click',()=>{const base='https://wa.me/'+String(CONFIG.wa||'').replace(/[^0-9]/g,'');const text=b.dataset.wa||'Halo Tama Andrea Studio, saya ingin menghubungi Anda.';window.open(`${base}?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer')}))}
function lightbox(){const box=$('#lightbox'),img=$('#lightboxImage');if(!box||!img)return;const close=()=>{box.classList.remove('open');box.hidden=true;img.removeAttribute('src')};$$('[data-lightbox]').forEach(el=>el.addEventListener('click',()=>{img.src=el.dataset.lightbox;img.alt=el.alt||'Preview karya';box.hidden=false;box.classList.add('open')}));$('#lightboxClose')?.addEventListener('click',close);box.addEventListener('click',e=>{if(e.target===box)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
function assets(){const map={'/logo-tamaandreastudio.jpg':'/assets/images/brand/logo-tamaandreastudio.jpg','/partner-logo1.png':'/assets/images/partners/partner-logo1.png','/figma-logo.png':'/assets/images/tools/figma-logo.png','/illustrator-logo.png':'/assets/images/tools/illustrator-logo.png','/photoshop-logo.png':'/assets/images/tools/photoshop-logo.png','/Canva.jpg':'/assets/images/payments/Canva.jpg','/Gopay.jpg':'/assets/images/payments/Gopay.jpg','/Iblispaint.jpg':'/assets/images/payments/Iblispaint.jpg','/Money.jpg':'/assets/images/payments/Money.jpg','/dana.jpg':'/assets/images/payments/dana.jpg'};for(let i=1;i<=7;i++)map[`/Karya${i}.png`]=`/assets/images/portfolio/Karya${i}.png`;$$('img').forEach(img=>{const src=img.getAttribute('src');if(src&&map[src])img.src=map[src]})}
function parseApiError(data,fallback){const err=new Error(data?.message||fallback||'Server tidak dapat memproses permintaan.');err.code=data?.code||'UNKNOWN_ERROR';err.retryAfter=Number(data?.retryAfterSeconds||data?.retryAfter||0);return err}
async function apiGet(params){const qs=new URLSearchParams(params);const r=await fetch(`${CONFIG.apps}?${qs.toString()}`,{headers:{Accept:'application/json'}});let data={};try{data=await r.json()}catch(_){throw new Error('Respons database tidak valid.')}if(!r.ok||data.status==='error')throw parseApiError(data,'Server tidak dapat memproses permintaan.');return data}
async function apiPost(body){const r=await fetch(CONFIG.apps,{method:'POST',headers:{'Content-Type':'application/json;charset=utf-8',Accept:'application/json'},body:JSON.stringify(body)});let data={};try{data=await r.json()}catch(_){throw new Error('Respons database tidak valid.')}if(!r.ok||data.status==='error')throw parseApiError(data,'Server tidak dapat memproses permintaan.');return data}
function stats(){if(!$('#stats'))return;apiGet({action:'stats'}).then(raw=>{const d=raw.data||raw;if($('#statKarya'))$('#statKarya').textContent=d.totalPesanan??'0';if($('#statKlien'))$('#statKlien').textContent=d.selesai??'0'}).catch(()=>{})}
function captcha(){const q=$('#captchaQ'),input=$('#captcha');if(!q||!input)return()=>true;const a=Math.floor(Math.random()*7)+2,b=Math.floor(Math.random()*7)+1;q.textContent=`${a} + ${b}`;input.dataset.answer=String(a+b);return()=>input.value.trim()===input.dataset.answer}
function formDataObject(form){const data={};for(const [key,value] of new FormData(form).entries()){if(key==='address'||key==='_gotcha')continue;if(Object.prototype.hasOwnProperty.call(data,key))data[key]=`${data[key]}, ${value}`;else data[key]=value}return data}

/* Conservative input quality / privacy / abuse heuristics. Never stores field values. */
const INPUT_SECURITY={minHumanSeconds:3,maxRepeatedSubmit:4,cooldownSeconds:60};
const SENSITIVE_PATTERNS=[/\bpassword\b/i,/\bpasscode\b/i,/\bkata sandi\b/i,/\botp\b/i,/\brecovery\s*code\b/i,/\bverification\s*code\b/i,/\bkode\s*(verifikasi|otp|pemulihan)\b/i,/\bapi[_ -]?key\b/i,/\bsecret\s*key\b/i,/\baccess[_ -]?token\b/i,/BEGIN\s+(RSA|OPENSSH|EC|DSA|PRIVATE)\s+KEY/i];
function inputSignals(value){const text=String(value||'').trim(),signals=[];if(SENSITIVE_PATTERNS.some(re=>re.test(text)))signals.push('sensitive');if(/(.)\1{7,}/.test(text))signals.push('repeat-chars');if(text.length>40&&!/[aeiou]/i.test(text))signals.push('low-readable');if(/[!?.,]{6,}/.test(text)||/([!?])\1{3,}/.test(text))signals.push('punctuation');return{text,signals}}
function humanInputCheck(form){if(!form)return{ok:true};const started=Number(form.dataset.startedAt||Date.now()),elapsed=(Date.now()-started)/1000;const honeypots=$$('input[name="address"],input[name="_gotcha"],input[data-honeypot="true"]',form).filter(x=>String(x.value||'').trim());if(honeypots.length)return{ok:false,code:'BOT_SUSPECTED',message:'Permintaan tidak dapat diproses. Silakan coba lagi secara normal.'};if(elapsed<INPUT_SECURITY.minHumanSeconds)return{ok:false,code:'TOO_FAST',message:'Formulir dikirim terlalu cepat. Periksa kembali isian sebelum mencoba lagi.'};const webdriver=navigator.webdriver===true;const samples=$$('input:not([type="hidden"]),textarea,select',form).map(x=>x.value).join(' '),check=inputSignals(samples);if(webdriver)return{ok:false,code:'AUTOMATION_SUSPECTED',message:'Permintaan otomatis tidak dapat diproses.'};if(check.signals.includes('sensitive'))return{ok:false,code:'SENSITIVE_INPUT',message:'Jangan masukkan password, OTP, recovery code, token, atau private key ke dalam formulir.'};return{ok:true,signals:check.signals}}
function typoNotice(form){if(!form)return;$$('textarea,input[type="text"]',form).forEach(el=>el.addEventListener('blur',()=>{const text=String(el.value||'').trim();if(text.length<12)return;const s=inputSignals(text).signals.filter(x=>['repeat-chars','low-readable','punctuation'].includes(x));if(s.length){el.setCustomValidity('Teks tampaknya perlu diperiksa kembali agar lebih jelas.');el.dataset.inputWarning='1'}else{el.setCustomValidity('');delete el.dataset.inputWarning}}))}
function cooldownRemaining(key){const until=Number(sessionStorage.getItem(`ta-cooldown:${key}`)||0);return Math.max(0,Math.ceil((until-Date.now())/1000))}
function setCooldown(key,seconds){sessionStorage.setItem(`ta-cooldown:${key}`,String(Date.now()+Math.max(1,seconds)*1000))}
function runCooldownUI(element,key,seconds,message){if(!element)return;setCooldown(key,seconds);let remaining=Math.ceil(seconds);element.textContent=`${message||'Coba lagi nanti.'} Tunggu ${remaining} detik.`;const timer=setInterval(()=>{remaining--;if(remaining<=0){clearInterval(timer);sessionStorage.removeItem(`ta-cooldown:${key}`);element.textContent='Silakan coba lagi sekarang.'}else element.textContent=`${message||'Coba lagi nanti.'} Tunggu ${remaining} detik.`},1000)}
function failureGuard(key,element){const n=Number(sessionStorage.getItem(`ta-fails:${key}`)||0)+1;sessionStorage.setItem(`ta-fails:${key}`,String(n));if(n>=INPUT_SECURITY.maxRepeatedSubmit){sessionStorage.setItem(`ta-fails:${key}`,'0');runCooldownUI(element,key,INPUT_SECURITY.cooldownSeconds,'Terlalu banyak percobaan yang gagal.');return true}return false}
function clearFailureGuard(key){sessionStorage.removeItem(`ta-fails:${key}`);sessionStorage.removeItem(`ta-cooldown:${key}`)}

function orderForm(){
 const form=$('#orderForm');if(!form)return;
 form.dataset.startedAt=String(Date.now());typoNotice(form);let validCaptcha=captcha();
 form.addEventListener('reset',()=>setTimeout(()=>{form.dataset.startedAt=String(Date.now());validCaptcha=captcha()},0));
 form.addEventListener('submit',async e=>{
  e.preventDefault();const status=$('#formStatus'),btn=$('#submitBtn');status.textContent='';
  const cooldown=cooldownRemaining('order');if(cooldown){runCooldownUI(status,'order',cooldown,'Terlalu banyak percobaan.');return}
  const human=humanInputCheck(form);if(!human.ok){status.textContent=human.message;failureGuard('order',status);return}
  if(!validCaptcha()){status.textContent='Jawaban verifikasi belum benar.';failureGuard('order',status);validCaptcha=captcha();return}
  if(!form.reportValidity())return;
  const serviceSelect=form.querySelector('select[name="Layanan Dipilih"]');
  const selected=$$('input[name="Layanan Dipilih"]:checked',form);
  if(!(serviceSelect&&serviceSelect.value.trim())&&!selected.length){status.textContent='Pilih layanan desain yang dibutuhkan.';return}
  btn.disabled=true;status.textContent='Mengirim pesanan…';
  const data=formDataObject(form);
  data.clientRequestId=globalThis.crypto?.randomUUID?crypto.randomUUID():'web-'+Date.now()+'-'+Math.random().toString(16).slice(2);
  try{
   const out=await apiPost({action:'newOrder',data,clientRequestId:data.clientRequestId});
   const id=out.orderId||out.id;
   if(id){clearFailureGuard('order');status.textContent='Pesanan berhasil. Kode order: '+id;showSuccess(id,out);form.reset()}
   else status.textContent='Pesanan diterima, tetapi kode order belum tersedia.';
  }catch(err){status.textContent=err.message||'Database tidak dapat dihubungi. Silakan coba lagi.';if(err.retryAfter)runCooldownUI(status,'order',err.retryAfter,'Server meminta jeda.');else failureGuard('order',status)}
  finally{btn.disabled=false}
 });
}
function showSuccess(id,meta){const modal=$('#success');if(!modal)return;$('#successId').textContent=id;const r=$('#successReceipt');if(r)r.textContent=meta&&meta.receiptId?meta.receiptId:'Dibuat';modal.hidden=false;const copy=$('#successCopy');if(copy&&!copy.dataset.bound){copy.dataset.bound='1';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#successId').textContent)}catch(_){}})}$('#successClose')?.addEventListener('click',()=>modal.hidden=true,{once:true})}
function normalizeOrderId(value){const raw=String(value||'').trim().toUpperCase().replace(/^ORD[-\s]?/,'');return raw?`ORD-${raw.padStart(4,'0')}`:''}
function normalizeName(value){return String(value||'').trim().replace(/\s+/g,' ')}
function normalizeEmail(value){return String(value||'').trim().toLowerCase()}
function tracker(){
  const form=$('#trackerForm');
  if(!form)return;
  form.dataset.startedAt=String(Date.now());
  const result=$('#trackResult'),verify=$('#verifyPanel'),full=$('#verifiedResult');
  let currentOrderId='';
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const id=normalizeOrderId($('#trackInput').value);
    if(!/^ORD-[A-Z0-9-]{4,24}$/.test(id)){
      result.textContent='Masukkan nomor order yang valid.';
      return;
    }
    currentOrderId=id;
    result.textContent='Menyiapkan verifikasi pesanan…';
    if(verify)verify.hidden=true;
    if(full)full.textContent='';
    try{
      const d=await apiGet({action:'track',id});
      const order=d.order;
      if(!order){
        result.textContent='Tidak dapat memulai verifikasi. Periksa kode order dan coba lagi.';
        return;
      }
      currentOrderId=normalizeOrderId(order.id);
      result.innerHTML='<p class="muted">Untuk melindungi data pelanggan, nama, layanan, dan status tidak ditampilkan sebelum verifikasi. Masukkan nama serta email yang digunakan saat memesan.</p>';
      if(verify)verify.hidden=false;
    }catch(err){
      result.textContent=err.message||'Tidak dapat memulai verifikasi pesanan saat ini.';
    }
  });
  verify?.querySelector('form')?.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!currentOrderId){full.textContent='Cari kode order terlebih dahulu.';return}
    const cooldown=cooldownRemaining('verify');
    if(cooldown){runCooldownUI(full,'verify',cooldown,'Terlalu banyak percobaan.');return}
    const name=normalizeName($('#verifyName').value),email=normalizeEmail($('#verifyEmail').value);
    if(!name||!email){full.textContent='Nama dan email wajib diisi.';failureGuard('verify',full);return}
    const input=inputSignals(`${name} ${email}`);
    if(input.signals.includes('sensitive')){full.textContent='Jangan masukkan password, OTP, token, atau kode pemulihan.';failureGuard('verify',full);return}
    full.textContent='Memverifikasi…';
    try{
      const d=await apiPost({action:'verifyOrder',id:currentOrderId,name,email});
      const order=d.order||d.data?.order;
      if(!order){full.textContent='Verifikasi gagal. Periksa kode order, nama, dan email.';failureGuard('verify',full);return}
      clearFailureGuard('verify');
      renderVerifiedOrder(order);
    }catch(err){
      full.textContent=err.message||'Verifikasi tidak dapat diproses.';
      if(err.retryAfter)runCooldownUI(full,'verify',err.retryAfter,'Server meminta jeda.');
      else failureGuard('verify',full);
    }
  });
}
function safeMapUrl(value){
  try{
    const url=new URL(String(value||''),window.location.origin);
    const host=url.hostname.toLowerCase();
    if(url.protocol!=='https:')return '';
    if(host!=='maps.app.goo.gl'&&host!=='google.com'&&!host.endsWith('.google.com'))return '';
    if(host==='google.com'&&!url.pathname.startsWith('/maps/'))return '';
    if(host.endsWith('.google.com')&&!url.pathname.startsWith('/maps/'))return '';
    return url.href;
  }catch(_){return ''}
}
function renderVerifiedOrder(o){const box=$('#verifiedResult');if(!box)return;const appointment=[o.appointmentDate,o.appointmentTime].filter(Boolean).join(' · ')||'Belum dijadwalkan';const safeLocationUrl=safeMapUrl(o.locationLink);const locationLink=safeLocationUrl?'<a href="'+escapeHtml(safeLocationUrl)+'" target="_blank" rel="noopener noreferrer">Buka lokasi layanan ↗</a>':'Belum dibagikan';box.innerHTML=`<div class="verified-card"><div class="result-grid"><div class="result-item"><small>Nama lengkap</small><b>${escapeHtml(o.nama||'—')}</b></div><div class="result-item"><small>Email</small><b>${escapeHtml(o.email||'—')}</b></div><div class="result-item"><small>Layanan</small><b>${escapeHtml(o.layanan||'—')}</b></div><div class="result-item"><small>Status</small><b>${escapeHtml(o.status||'—')}</b></div><div class="result-item"><small>No. nota</small><b>${escapeHtml(o.receiptId||'—')}</b></div><div class="result-item"><small>Metode</small><b>${escapeHtml(o.method||'—')}</b></div><div class="result-item"><small>Jadwal</small><b>${escapeHtml(appointment)}</b></div><div class="result-item"><small>Lokasi layanan</small><b>${locationLink}</b></div><div class="result-item"><small>Estimasi</small><b>${money(o.estimasi)}</b></div><div class="result-item"><small>Pembayaran</small><b>${escapeHtml(o.payment||'—')}</b></div></div><div class="actions" style="margin-top:14px"><button class="btn btn-primary" type="button" id="invoicePrint">Cetak / Simpan PDF</button><button class="btn btn-secondary" type="button" id="invoiceImage">Unduh nota gambar</button></div></div>`;$('#invoicePrint').onclick=()=>printInvoice(o);$('#invoiceImage').onclick=()=>downloadInvoiceSvg(o)}
function money(v){const n=Number(String(v??'').replace(/[^\d.-]/g,''));return n?new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n):'Belum ditetapkan'}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}
function xml(v){return escapeHtml(v)}
function invoiceHtml(o){return`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Nota ${escapeHtml(o.id)}</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#111}h1{margin-bottom:4px}table{width:100%;border-collapse:collapse;margin-top:30px}td{padding:12px;border-bottom:1px solid #ddd}.total{font-size:22px;font-weight:700;margin-top:25px}</style></head><body><h1>Tama Andrea Studio</h1><div>Nota / Ringkasan Pesanan</div><table><tr><td>No. Order</td><td>${escapeHtml(o.id)}</td></tr><tr><td>No. Nota</td><td>${escapeHtml(o.receiptId||'—')}</td></tr><tr><td>Metode</td><td>${escapeHtml(o.method||'—')}</td></tr><tr><td>Jadwal</td><td>${escapeHtml([o.appointmentDate,o.appointmentTime].filter(Boolean).join(' · ')||'Belum dijadwalkan')}</td></tr><tr><td>Lokasi</td><td>${escapeHtml(o.locationLink||'Belum dibagikan')}</td></tr><tr><td>Tanggal</td><td>${escapeHtml(o.tanggal||'—')}</td></tr><tr><td>Pelanggan</td><td>${escapeHtml(o.nama||'—')}</td></tr><tr><td>Email</td><td>${escapeHtml(o.email||'—')}</td></tr><tr><td>Layanan</td><td>${escapeHtml(o.layanan||'—')}</td></tr><tr><td>Status</td><td>${escapeHtml(o.status||'—')}</td></tr><tr><td>Pembayaran</td><td>${escapeHtml(o.payment||'—')}</td></tr></table><div class="total">Total/Estimasi: ${money(o.estimasi)}</div><p>Dokumen dibuat setelah verifikasi kepemilikan pesanan.</p></body></html>`}
function printInvoice(o){const w=window.open('','_blank','noopener');if(!w)return;w.document.write(invoiceHtml(o));w.document.close();w.focus();setTimeout(()=>w.print(),200)}
function downloadInvoiceSvg(o){const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700"><rect width="100%" height="100%" fill="#fff"/><text x="60" y="70" font-size="30" font-family="Arial" font-weight="700">TAMA ANDREA STUDIO</text><text x="60" y="115" font-size="22" font-family="Arial">NOTA / RINGKASAN PESANAN</text><text x="60" y="175" font-size="20" font-family="Arial">No. ${xml(o.id)}</text><text x="60" y="235" font-size="20" font-family="Arial">Nota: ${xml(o.receiptId||'—')}</text><text x="60" y="215" font-size="20" font-family="Arial">Tanggal: ${xml(o.tanggal||'—')}</text><text x="60" y="255" font-size="20" font-family="Arial">Pelanggan: ${xml(o.nama||'—')}</text><text x="60" y="295" font-size="20" font-family="Arial">Email: ${xml(o.email||'—')}</text><text x="60" y="335" font-size="20" font-family="Arial">Layanan: ${xml(o.layanan||'—')}</text><text x="60" y="375" font-size="20" font-family="Arial">Status: ${xml(o.status||'—')}</text><text x="60" y="415" font-size="20" font-family="Arial">Pembayaran: ${xml(o.payment||'—')}</text><text x="60" y="485" font-size="26" font-family="Arial" font-weight="700">Estimasi: ${xml(money(o.estimasi))}</text><text x="60" y="545" font-size="15" font-family="Arial">Dokumen dibuat setelah verifikasi kepemilikan pesanan.</text></svg>`;const blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`nota-${String(o.id||'order').replace(/[^A-Za-z0-9-]/g,'')}.svg`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function year(){$$('#year').forEach(e=>e.textContent=new Date().getFullYear())}

/* 2026 service/SEO/ordering upgrade layer. Keeps legacy markup working. */
const UPGRADE={telegramShare:'https://t.me/share/url',site:'https://tamaandrea.vercel.app/'};
function injectUpgradeStyles(){if($('#ta-upgrade-style'))return;const s=document.createElement('style');s.id='ta-upgrade-style';s.textContent=`
.ta-badge-img{position:absolute;top:14px;right:14px;width:42px;height:42px;object-fit:contain;border-radius:10px;background:var(--surface);border:1px solid var(--line);padding:6px}.service-card,.price-card,.service-media-card{position:relative}.ta-service-note{margin-top:8px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface-2);color:var(--muted);font-size:12px;line-height:1.6}.ta-device-proof{margin-top:14px;padding:15px;border:1px solid var(--line);border-radius:14px;background:var(--surface-2)}.ta-device-proof strong{display:block;margin-bottom:5px;color:var(--text)}.ta-telegram{display:inline-flex!important;align-items:center;gap:8px}.ta-telegram::before{content:'↗';font-weight:900}.ta-division-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:22px 0}.ta-division-nav a{padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:var(--surface-2);font-weight:800;color:var(--text)}.ta-division-nav a:hover{border-color:var(--line-strong);transform:translateY(-1px)}@media(max-width:640px){.ta-division-nav{grid-template-columns:1fr}.ta-badge-img{width:38px;height:38px}}
\nhtml[data-perf='low'] .site-header{backdrop-filter:none;-webkit-backdrop-filter:none;background:var(--bg)}html[data-perf='low'] .hero-panel,html[data-perf='low'] .division,html[data-perf='low'] .feature-copy,html[data-perf='low'] .feature-visual,html[data-perf='low'] .cta,html[data-perf='low'] .contact-panel{box-shadow:none}html[data-perf='low'] .reveal{opacity:1;transform:none;transition:none}html[data-perf='low'] .work img{transition:none}html[data-motion='reduced'] *{scroll-behavior:auto!important;animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}html[data-motion='reduced'] .reveal{opacity:1;transform:none}html[data-perf='balanced'] .site-header{backdrop-filter:none;-webkit-backdrop-filter:none}html[data-perf='balanced'] .reveal{transition-duration:.2s}`;document.head.appendChild(s)}
function setMeta(name,content){let el=document.querySelector(`meta[name="${name}"]`);if(!el){el=document.createElement('meta');el.name=name;document.head.appendChild(el)}el.content=content}
function setCanonical(url){let el=document.querySelector('link[rel="canonical"]');if(!el){el=document.createElement('link');el.rel='canonical';document.head.appendChild(el)}el.href=url}
function seoUpgrade(){const path=location.pathname.split('/').pop()||'index.html';const map={
'index.html':['Tama Andrea Studio — Desain Grafis','Studio desain grafis independen untuk kebutuhan personal, sekolah, komunitas, kreator, dan UMKM di Kalianda, Lampung Selatan.','/'],
'layanan.html':['Layanan Desain Grafis | Tama Andrea Studio','Pilih layanan desain grafis untuk poster, banner, konten media sosial, logo, presentasi, dan kebutuhan visual lainnya.','/layanan.html'],
'pesan.html':['Pemesanan Desain Grafis | Tama Andrea Studio','Kirim brief untuk pemesanan desain grafis. Ruang lingkup, harga, dan waktu pengerjaan dikonfirmasi sebelum produksi.','/pesan.html'],
'karya.html':['Portofolio Desain Grafis | Tama Andrea Studio','Lihat pilihan karya desain grafis dan ulasan pelanggan Tama Andrea Studio.','/karya.html'],
'prestasi.html':['Prestasi & Sertifikat | Tama Andrea Studio','Dokumentasi prestasi dan sertifikat Tama Andrea Studio.','/prestasi.html'],
'berita.html':['Berita Studio | Tama Andrea Studio','Kegiatan, pembaruan, dan dokumentasi Tama Andrea Studio.','/berita.html'],
'tentang.html':['Tentang Tama Andrea Studio | Studio Desain Grafis','Mengenal Tama Andrea Studio, prinsip kerja, proses desain, dan layanan visual untuk personal, komunitas, dan usaha.','/tentang.html'],
'bantuan.html':['Pusat Bantuan | Tama Andrea Studio','Informasi pemesanan, brief, pembayaran, revisi, penyerahan file, dan dukungan website Tama Andrea Studio.','/bantuan.html'],
'info.html':['Informasi Studio | Tama Andrea Studio','Informasi area layanan, jam respons, dan kontak Tama Andrea Studio.','/info.html'],
'keluhan.html':['Kontak & Masukan | Tama Andrea Studio','Laporkan kendala website, tautan rusak, masalah formulir, atau sampaikan masukan kepada Tama Andrea Studio.','/keluhan.html'],
};const m=map[path];if(!m)return;document.title=m[0];setMeta('description',m[1]);setMeta('robots','index,follow,max-image-preview:large');setCanonical(UPGRADE.site+m[2]);const ld={'@context':'https://schema.org','@type':'WebSite','name':'Tama Andrea','alternateName':'Tama Andrea Studio','url':UPGRADE.site,'inLanguage':'id-ID'};const old=$('#ta-website-schema');if(old)old.remove();const script=document.createElement('script');script.id='ta-website-schema';script.type='application/ld+json';script.textContent=JSON.stringify(ld);document.head.appendChild(script)}
function addDivisionLinks(){}
function addTelegramButtons(){const make=(text)=>{const url=UPGRADE.telegramShare+'?url='+encodeURIComponent(UPGRADE.site)+'&text='+encodeURIComponent(text);const a=document.createElement('a');a.className='btn btn-secondary ta-telegram';a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Kirim lewat Telegram';return a};$$('#formStatus').forEach(status=>{if(status.dataset.telegramBound)return;status.dataset.telegramBound='1';const obs=new MutationObserver(()=>{if(status.textContent.includes('Kode order:')&&!status.parentElement.querySelector('.ta-telegram')){const id=status.textContent.match(/ORD-\w+/)?.[0]||'';const row=document.createElement('div');row.className='actions';row.style.marginTop='10px';row.appendChild(make(`Saya baru mengirim pesanan ke Tama Andrea Studio. Kode order: ${id}`));status.parentElement.appendChild(row)}});obs.observe(status,{childList:true,subtree:true,characterData:true})});$$('[data-wa]').forEach(b=>{if(b.dataset.telegramUpgrade)return;b.dataset.telegramUpgrade='1';const parent=b.parentElement;if(!parent||parent.querySelector('.ta-telegram'))return;parent.appendChild(make('Halo Tama Andrea Studio, saya ingin konsultasi/pesan layanan.'))})}
function replaceOsBadges(){if(location.pathname.split('/').pop()!=='servis.html')return;const base='/assets/images/it/';const badges=[['Windows 10 Enterprise LTSC','WinIoTLTSC_logo.png'],['Windows 11 Enterprise LTSC','WinIoTLTSC_logo.png'],['Windows 10','Windows-New-Logo.png'],['Windows 11','Windows-New-Logo.png'],['Office','Microsoft-Office-2019-Logo.png'],['Linux','linux%20%281%29.png']];$$('#os .os-card, #os .service-card, #os .service-media-card').forEach(card=>{if(card.querySelector('.os-icon')||card.querySelector('.ta-badge-img'))return;const text=card.textContent||'';const match=badges.find(([label])=>text.includes(label));if(!match)return;const img=document.createElement('img');img.className='ta-badge-img';img.src=base+match[1];img.alt=match[0]+' logo';img.width=42;img.height=42;card.appendChild(img)});$$('#diagnosis .order-media-slot').forEach(slot=>slot.remove())}
function upgradeServices(){}
function upgradeOrderForm(){}
function serviceConfigFallback(){return{version:'local',studioName:'Tama Andrea Studio',locationLabel:'Kalianda · Lampung Selatan',mapUrl:'https://www.google.com/maps/search/?api=1&query=Kalianda%2C%20Lampung%20Selatan',visitFeeMin:20000,benefits:['Instal OS yang kompatibel','Driver dasar','Update sistem dasar','Konfigurasi awal','Testing fungsi dasar','Hingga 5 software dasar pilihan pelanggan (bukan Microsoft Office)'],basicSoftwareNote:'Hingga 5 software dasar pilihan pelanggan. Microsoft Office tidak termasuk; aplikasi berbayar perlu dikonsultasikan terlebih dahulu.',prices:{WINDOWS_10_BASIC:80000,WINDOWS_11_BASIC:100000,WINDOWS_10_LTSC_2021:90000,WINDOWS_11_LTSC_2024:150000,LINUX:100000,OFFICE_2024_HOME:80000,OS_OFFICE:165000,OS_BACKUP:130000,OS_OFFICE_BACKUP:210000,DIAGNOSIS:30000,SSD_CHECK:35000,BACKUP:40000,BIOS_LAPTOP:50000,PART_LIGHT:50000,PART_HEAVY:100000,QUICK_FLASH_ANDROID:80000,QUICK_FLASH_IPHONE:85000,FIND_DEVICE:35000}}}
async function loadPublicServiceConfig(){if(document.documentElement.dataset.staticPage==='true')return;let cfg=serviceConfigFallback();try{const out=await apiGet({action:'serviceConfig'});if(out&&out.config)cfg={...cfg,...out.config,prices:{...cfg.prices,...(out.config.prices||{})}}}catch(_){ }window.TA_SERVICE_CONFIG=cfg;syncPublicServiceConfig(cfg)}
function idr(n){return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(n)||0)}
function syncPublicServiceConfig(cfg){if(!cfg)return;const map=cfg.mapUrl||'https://www.google.com/maps/search/?api=1&query=Kalianda%2C%20Lampung%20Selatan';document.querySelectorAll('[data-ta-map-link]').forEach(a=>{a.href=map});const p=cfg.prices||{};if(location.pathname.split('/').pop()!=='servis.html')return;document.querySelectorAll('#os .os-card').forEach(card=>{const h=(card.querySelector('h3')?.textContent||'').toLowerCase();const meta=card.querySelector('.service-meta');if(!meta)return;if(h.includes('windows 10 enterprise ltsc 2021'))meta.textContent=idr(p.WINDOWS_10_LTSC_2021)+' · lisensi terpisah';else if(h.includes('windows 11 enterprise ltsc 2024'))meta.textContent=idr(p.WINDOWS_11_LTSC_2024)+' · lisensi terpisah';else if(h.includes('windows 10 basic'))meta.textContent=idr(p.WINDOWS_10_BASIC);else if(h.includes('windows 11 basic'))meta.textContent=idr(p.WINDOWS_11_BASIC);else if(h==='linux')meta.textContent=idr(p.LINUX);else if(h.includes('office'))meta.textContent=idr(p.OFFICE_2024_HOME)+' untuk jasa instalasi · lisensi terpisah'})}
function setupServiceVisitForm(){const visit=$('#visit'),location=$('#serviceLocation'),link=$('#locationLink'),lat=$('#locationLat'),lng=$('#locationLng'),status=$('#locationStatus'),share=$('#shareLocationBtn');if(!visit)return;
  const studioMap=()=>window.TA_SERVICE_CONFIG&&TA_SERVICE_CONFIG.mapUrl?TA_SERVICE_CONFIG.mapUrl:'https://www.google.com/maps/search/?api=1&query=Kalianda%2C%20Lampung%20Selatan';
  const sync=()=>{const isVisit=visit.value==='Teknisi datang ke lokasi',field=$('#serviceLocationField');if(field)field.hidden=!isVisit;
    if(isVisit&&location){
      location.required=true;
      location.placeholder='Alamat singkat atau patokan lokasi kunjungan';
      if(location.value==='Tama Andrea Studio — lokasi studio')location.value='';
      if(link&&link.value===studioMap())link.value='';
      if(lat)lat.value='';
      if(lng)lng.value='';
    }else if(location){
      location.required=false;
      location.value='Tama Andrea Studio — lokasi studio';
      if(link)link.value=studioMap();
      if(lat)lat.value='';
      if(lng)lng.value='';
    }
  };
  visit.addEventListener('change',sync);
  share?.addEventListener('click',()=>{if(!navigator.geolocation){if(status)status.textContent='Browser ini tidak menyediakan GPS. Tulis alamat atau patokan secara manual.';return}
    if(location&&visit.value!=='Teknisi datang ke lokasi'){visit.value='Teknisi datang ke lokasi';sync();}
    share.disabled=true;share.setAttribute('aria-busy','true');if(status)status.textContent='Meminta izin lokasi perangkat…';
    const fail=(err)=>{share.disabled=false;share.removeAttribute('aria-busy');const code=Number(err&&err.code||0);const msg=code===1?'Izin lokasi ditolak. Aktifkan izin lokasi untuk situs ini lalu tekan tombol lagi.':code===2?'Lokasi perangkat belum tersedia. Pastikan GPS/lokasi aktif dan coba lagi.':code===3?'Pengambilan lokasi terlalu lama. Coba lagi atau tulis alamat manual.':'Lokasi tidak dapat diambil. Tulis alamat atau patokan secara manual.';if(status)status.textContent=msg;};
    const success=(pos)=>{share.disabled=false;share.removeAttribute('aria-busy');const la=Number(pos.coords.latitude.toFixed(6)),lo=Number(pos.coords.longitude.toFixed(6));const url='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(la+','+lo);if(lat)lat.value=String(la);if(lng)lng.value=String(lo);if(link)link.value=url;if(location)location.value='Lokasi pelanggan dibagikan dari perangkat';if(status)status.textContent='Lokasi berhasil dibagikan. Tautan Google Maps akan ikut masuk ke pesanan.';};
    navigator.geolocation.getCurrentPosition(success,fail,{enableHighAccuracy:false,timeout:15000,maximumAge:0});
  });
  sync()
}
function loadServiceAvailability(){const box=$('#serviceAvailabilityText');if(!box)return;apiGet({action:'availability'}).then(out=>{const d=out||{},open=(d.openDays||[]).slice(0,4),closed=(d.closedDays||[]).slice(0,4),parts=[];if(open.length){parts.push('Terbuka berikutnya: '+open.map(x=>{const dt=new Date(x.date+'T12:00:00');const label=dt.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'});return label+' '+(x.hours||'')}).join(' · '))}else parts.push('Belum ada jadwal buka yang tersedia.');if(closed.length)parts.push('Tanggal tutup terdekat: '+closed.map(x=>{const dt=new Date(x.date+'T12:00:00');return dt.toLocaleDateString('id-ID',{day:'numeric',month:'long'})}).join(', '));box.textContent=parts.join(' ');}).catch(()=>{box.textContent='Sabtu 13.00–16.00 · Minggu 10.00–15.00. Jadwal dapat berubah saat ada libur atau penutupan khusus.'})}
function setupAccessibilityStyles(){if($('#ta-a11y-style'))return;const s=document.createElement('style');s.id='ta-a11y-style';s.textContent=".ta-a11y-launcher{position:fixed;right:14px;bottom:14px;z-index:90;border:1px solid var(--line);background:var(--surface-2);color:var(--text);box-shadow:var(--shadow);border-radius:999px;padding:10px 13px;font-weight:900;cursor:pointer}.ta-a11y-panel{position:fixed;right:14px;bottom:64px;z-index:91;width:min(310px,calc(100vw - 28px));padding:16px;border:1px solid var(--line);border-radius:16px;background:var(--surface-2);box-shadow:var(--shadow)}.ta-a11y-panel[hidden]{display:none}.ta-a11y-panel h2{font-size:15px;margin:0 0 10px}.ta-a11y-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ta-a11y-panel button{padding:10px 11px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--text);font-weight:800}.ta-a11y-status{margin-top:10px;font-size:12px;color:var(--muted)}.location-action-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:9px}.location-action-row .btn{flex:1 1 180px;justify-content:center}html[data-contrast='high']{--bg:#000;--surface:#0b0b0b;--surface-2:#000;--surface-3:#111;--text:#fff;--muted:#fff;--line:#fff;--line-strong:#fff;--accent:#00e5ff;--accent-2:#00ff9c;--success:#00ff75}html[data-font='large'] body{font-size:17px}html[data-font='xlarge'] body{font-size:19px}html[data-contrast='high'] img{filter:contrast(1.08)}@media(max-width:640px){.ta-a11y-launcher{right:10px;bottom:10px}.ta-a11y-panel{right:10px;bottom:60px}}";document.head.appendChild(s)}
function setupAccessibility(){setupAccessibilityStyles();const id='ta-a11y-launcher';if($('#'+id))return;const launcher=document.createElement('button');launcher.id=id;launcher.className='ta-a11y-launcher';launcher.type='button';launcher.setAttribute('aria-expanded','false');launcher.setAttribute('aria-controls','ta-a11y-panel');launcher.innerHTML=iconSvg('accessibility','ui-icon')+'<span>Aksesibilitas</span>';const panel=document.createElement('section');panel.id='ta-a11y-panel';panel.className='ta-a11y-panel';panel.hidden=true;panel.setAttribute('aria-label','Pengaturan aksesibilitas');panel.innerHTML='<h2>Pengaturan aksesibilitas</h2><div class="ta-a11y-grid"><button type="button" data-a11y="font">Perbesar teks</button><button type="button" data-a11y="contrast">Kontras tinggi</button><button type="button" data-a11y="motion">Kurangi gerak</button><button type="button" data-a11y="speak">Bacakan halaman</button><button type="button" data-a11y="reset">Atur ulang</button></div><div class="ta-a11y-status" id="ta-a11y-status" role="status" aria-live="polite">Kontrol ini membantu penggunaan keyboard, pembaca layar, tampilan, dan komunikasi berbasis teks.</div>';document.body.append(launcher,panel);const root=document.documentElement;const savedFont=localStorage.getItem('ta-font');const savedContrast=localStorage.getItem('ta-contrast');const savedMotion=localStorage.getItem('ta-motion');if(savedFont)root.dataset.font=savedFont;if(savedContrast==='high')root.dataset.contrast='high';if(savedMotion==='reduced')root.dataset.motion='reduced';launcher.addEventListener('click',()=>{panel.hidden=!panel.hidden;launcher.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)panel.querySelector('button')?.focus()});panel.addEventListener('click',e=>{const btn=e.target.closest('button[data-a11y]');if(!btn)return;const action=btn.dataset.a11y,status=$('#ta-a11y-status');if(action==='font'){const next=root.dataset.font==='large'?'xlarge':root.dataset.font==='xlarge'?'':'large';root.dataset.font=next;if(next)localStorage.setItem('ta-font',next);else localStorage.removeItem('ta-font');if(status)status.textContent=next?'Ukuran teks: '+next:'Ukuran teks kembali normal'}else if(action==='contrast'){const on=root.dataset.contrast!=='high';if(on){root.dataset.contrast='high';localStorage.setItem('ta-contrast','high')}else{delete root.dataset.contrast;localStorage.removeItem('ta-contrast')}if(status)status.textContent=on?'Kontras tinggi aktif.':'Kontras tinggi dimatikan.'}else if(action==='motion'){const on=root.dataset.motion!=='reduced';root.dataset.motion=on?'reduced':'full';if(on)localStorage.setItem('ta-motion','reduced');else localStorage.removeItem('ta-motion');if(status)status.textContent=on?'Animasi dikurangi.':'Animasi normal.'}else if(action==='speak'){if(!('speechSynthesis'in window)){if(status)status.textContent='Fitur pembacaan suara tidak tersedia di browser ini.';return}window.speechSynthesis.cancel();const main=document.querySelector('main');const pageText=main?main.innerText:document.body.innerText;window.speechSynthesis.speak(new SpeechSynthesisUtterance(pageText));if(status)status.textContent='Halaman sedang dibacakan.'}else if(action==='reset'){delete root.dataset.font;delete root.dataset.contrast;root.dataset.motion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full';localStorage.removeItem('ta-font');localStorage.removeItem('ta-contrast');localStorage.removeItem('ta-motion');if(status)status.textContent='Pengaturan aksesibilitas diatur ulang.'}})}
function backendResilience(){if(typeof window.fetch!=='function'||window.__taFetchHardened)return;window.__taFetchHardened=true;const native=window.fetch.bind(window);window.fetch=(input,init={})=>{const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);const merged={...init,signal:init.signal||controller.signal};return native(input,merged).finally(()=>clearTimeout(timeout)).catch(err=>{if(err.name==='AbortError')throw new Error('Server terlalu lama merespons. Coba lagi beberapa saat.');throw err})}}
function adaptivePerformance(){const root=document.documentElement;if(!root)return;const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;const saveData=!!(conn&&conn.saveData);const mem=Number(navigator.deviceMemory||4);const cores=Number(navigator.hardwareConcurrency||4);const type=String((conn&&conn.effectiveType)||'').toLowerCase();const low=saveData||mem<=2||cores<=2||/^(slow-2g|2g)$/.test(type);const medium=!low&&(mem<=4||cores<=4||type==='3g');root.dataset.perf=low?'low':(medium?'balanced':'high');root.dataset.motion=reduced?'reduced':'full';$$('img').forEach((img,i)=>{if(!img.getAttribute('decoding'))img.decoding='async';if(i>2&&!img.getAttribute('loading'))img.loading='lazy';if(low&&i>0)img.loading='lazy'});}

function serviceIcon(item){
 const text=String((item&&item.name)||'').toLowerCase()+' '+String((item&&item.category)||'').toLowerCase();
 if(/presentasi|slide|layout/.test(text))return 'layout-template';
 if(/paket|bundl|request/.test(text))return 'layers-2';
 if(/logo|branding|identitas/.test(text))return 'palette';
 if(/foto|poster|banner|konten|sosial|flyer/.test(text))return 'image';
 return 'palette';
}
function emptyState(title,description,action){
 return '<div class="catalog-state"><strong>'+escapeHtml(title)+'</strong><p>'+escapeHtml(description)+'</p>'+(action||'')+'</div>';
}
function retryAction(){
 return '<button class="btn btn-secondary btn-compact" type="button" data-retry-catalog>'+iconSvg('refresh-cw')+'<span>Coba lagi</span></button>';
}
function setCatalogBusy(target,busy){
 if(!target)return;
 target.setAttribute('aria-busy',String(busy));
 target.classList.toggle('is-loading',busy);
}
function renderServices(items){
 return items.map(function(item){
  const mark=serviceIcon(item);
  return '<article class="service-card reveal">'+
   '<div class="service-card-top"><span class="service-mark">'+iconSvg(mark)+'</span><span class="service-category">'+escapeHtml(item.category||'Desain Grafis')+'</span></div>'+
   '<h3>'+escapeHtml(item.name)+'</h3>'+
   '<p>'+escapeHtml(item.description||'Layanan desain grafis sesuai brief.')+'</p>'+
   '<div class="service-card-bottom"><span class="service-meta">'+escapeHtml(item.price_label||'Konsultasi')+'</span>'+
   '<div class="service-card-actions"><a class="btn btn-secondary btn-card" href="/karya.html?service='+encodeURIComponent(item.slug)+'"><span>Lihat contoh karya</span>'+iconSvg('image')+'</a>'+
   '<a class="btn btn-primary btn-card" href="/pesan.html?service='+encodeURIComponent(item.slug)+'"><span>Pesan layanan</span>'+iconSvg('arrow-up-right')+'</a></div></div>'+
  '</article>';
 }).join('');
}
function renderPortfolio(items){
 return items.map(function(item){
  const src=String(item.image_url||'');
  const meta=[item.category,item.service_name].filter(Boolean).join(' · ');
  const orderLink=item.service_slug?'<a class="work-order-link" href="/pesan.html?service='+encodeURIComponent(item.service_slug)+'">Pesan desain sejenis</a>':'';
  return '<figure class="work reveal"><img src="'+escapeHtml(src)+'" alt="'+escapeHtml(item.alt_text||item.title)+'" data-lightbox="'+escapeHtml(src)+'" width="720" height="900" loading="lazy" decoding="async"><figcaption><strong>'+escapeHtml(item.title)+'</strong>'+(meta?'<small>'+escapeHtml(meta)+'</small>':'')+orderLink+'</figcaption></figure>';
 }).join('');
}
function renderAchievements(items){
 return items.map(function(item){
  return '<article class="ta-content-card reveal"><img src="'+escapeHtml(item.image_url||'')+'" alt="'+escapeHtml(item.alt_text||item.title)+'" loading="lazy" decoding="async"><div><span class="ta-content-meta">'+escapeHtml(item.issuer||'Prestasi studio')+(item.achieved_on?' · '+escapeHtml(item.achieved_on):'')+'</span><h2>'+escapeHtml(item.title)+'</h2><p>'+escapeHtml(item.description||'')+'</p></div></article>';
 }).join('');
}
function setNewsPropertyMeta(property,content){
 let el=document.querySelector('meta[property="'+property+'"]');
 if(!el){el=document.createElement('meta');el.setAttribute('property',property);document.head.appendChild(el)}
 el.content=content;
}
function updateNewsMetadata(item){
 const title=String(item.title||'Berita Studio')+' | Tama Andrea Studio';
 const description=String(item.excerpt||'Kabar dan pembaruan Tama Andrea Studio.').slice(0,320);
 const canonical=UPGRADE.site+'berita/'+encodeURIComponent(String(item.slug||''));
 const image=String(item.image_url||'');
 const absoluteImage=image.startsWith('http')?image:(UPGRADE.site.replace(/\/$/,'')+image);
 document.title=title;
 setMeta('description',description);
 setMeta('robots','index,follow,max-image-preview:large');
 setCanonical(canonical);
 setNewsPropertyMeta('og:locale','id_ID');
 setNewsPropertyMeta('og:site_name','Tama Andrea Studio');
 setNewsPropertyMeta('og:type','article');
 setNewsPropertyMeta('og:title',title);
 setNewsPropertyMeta('og:description',description);
 setNewsPropertyMeta('og:url',canonical);
 if(image)setNewsPropertyMeta('og:image',absoluteImage);
 setMeta('twitter:card',image?'summary_large_image':'summary');
 setMeta('twitter:title',title);
 setMeta('twitter:description',description);
 if(image)setMeta('twitter:image',absoluteImage);
 const old=document.getElementById('ta-news-schema');if(old)old.remove();
 const schema={'@context':'https://schema.org','@type':'NewsArticle',headline:String(item.title||''),description:description,datePublished:item.published_at||undefined,image:image?[absoluteImage]:undefined,inLanguage:'id-ID',author:{'@type':'Organization',name:'Redaksi Tama Andrea Studio'},publisher:{'@type':'Organization',name:'Tama Andrea Studio',logo:{'@type':'ImageObject',url:UPGRADE.site+'assets/images/brand/logo-tamaandreastudio.jpg'}},mainEntityOfPage:{'@type':'WebPage','@id':canonical}};
 const script=document.createElement('script');script.id='ta-news-schema';script.type='application/ld+json';script.textContent=JSON.stringify(schema);document.head.appendChild(script);
}
function renderNews(items){
 const requested=new URLSearchParams(location.search).get('slug')||'';
 const selected=requested?items.filter(function(item){return item.slug===requested;}):items;
 const target=$('#studioNews');
 if(target)target.classList.toggle('is-article',Boolean(requested));
 if(requested&&!selected.length)return emptyState('Berita tidak ditemukan','Artikel mungkin sudah tidak dipublikasikan.');
 if(requested){
  const item=selected[0];
  updateNewsMetadata(item);
  const paragraphs=String(item.content||'').split(/\n{2,}/).map(function(p){return '<p>'+escapeHtml(p).replace(/\n/g,'<br>')+'</p>';}).join('');
  const date=item.published_at?new Date(item.published_at).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'';
  const image=item.image_url?'<figure class="news-cover"><img src="'+escapeHtml(item.image_url)+'" alt="'+escapeHtml(item.alt_text||item.title)+'" loading="eager" decoding="async"><figcaption>'+escapeHtml(item.alt_text||item.title)+'</figcaption></figure>':'';
  return '<article class="ta-news-detail news-article reveal"><header class="news-article-header"><div class="news-article-kicker"><span class="eyebrow">PUBLIKASI STUDIO</span><span class="news-category">'+escapeHtml(item.category||'Kabar Studio')+'</span></div><h1>'+escapeHtml(item.title)+'</h1><p class="news-article-excerpt">'+escapeHtml(item.excerpt||'')+'</p><div class="news-article-meta"><span>Redaksi Tama Andrea Studio</span><span aria-hidden="true">·</span><time>'+escapeHtml(date)+'</time></div></header>'+image+'<div class="news-article-body">'+paragraphs+'</div><a class="btn btn-secondary" href="/berita.html">Kembali ke berita</a></article>';
 }
 return selected.map(function(item){
  const slug=encodeURIComponent(item.slug);
  const meta=[item.category||'Kabar Studio',item.published_at?new Date(item.published_at).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}):''].filter(Boolean).join(' · ');
  return '<article class="ta-news-card reveal"><a href="/berita/'+slug+'">'+(item.image_url?'<img src="'+escapeHtml(item.image_url)+'" alt="'+escapeHtml(item.alt_text||item.title)+'" width="960" height="600" loading="lazy" decoding="async">':'')+'<div><span class="ta-content-meta">'+escapeHtml(meta)+'</span><h2>'+escapeHtml(item.title)+'</h2><p>'+escapeHtml(item.excerpt)+'</p><span class="ta-news-more">Baca berita <span aria-hidden="true">→</span></span></div></a></article>';
 }).join('');
}
function renderPayments(items){
 return items.map(function(item){
  const accountNumber=String(item.account_number||'').trim();
  const bankLike=item.slug==='seabank'||/seabank/i.test(String(item.name||''));
  const mark=item.logo_url
   ?'<img src="'+escapeHtml(item.logo_url)+'" alt="" width="52" height="52" loading="lazy" decoding="async" class="payment-logo">'
   :'<span class="payment-mark" aria-hidden="true">'+iconSvg(bankLike?'landmark':'credit-card')+'</span>';
  return '<article class="payment-card">'+mark+
   '<div class="payment-content"><div class="payment-heading"><h3>'+escapeHtml(item.name)+'</h3><span class="payment-type">'+(bankLike?'Transfer bank':'Metode pembayaran')+'</span></div>'+
   (item.account_name?'<p class="payment-owner"><span>Atas nama</span><strong>'+escapeHtml(item.account_name)+'</strong></p>':'')+
   (accountNumber?'<div class="payment-account"><div class="payment-account-main"><span>Nomor rekening / tujuan</span><strong>'+escapeHtml(accountNumber)+'</strong></div><button type="button" class="btn btn-secondary payment-copy" data-copy-account="'+escapeHtml(accountNumber)+'" aria-label="Salin nomor rekening"><span class="payment-copy-label">Salin nomor</span>'+iconSvg('copy')+'</button></div>':'')+
   (item.instructions?'<p class="payment-instructions">'+escapeHtml(item.instructions)+'</p>':'')+
   '</div></article>';
 }).join('');
}
function bindPaymentCopy(target){
 if(!target||target.dataset.copyBound)return;
 target.dataset.copyBound='1';
 target.addEventListener('click',async function(event){
  const button=event.target.closest('[data-copy-account]');
  if(!button||!target.contains(button))return;
  const value=button.dataset.copyAccount||'';
  if(!value)return;
  const label=button.querySelector('.payment-copy-label');
  const previous=label?label.textContent:'Salin nomor';
  try{
   if(navigator.clipboard&&window.isSecureContext){
    await navigator.clipboard.writeText(value);
   }else{
    const field=document.createElement('textarea');
    field.value=value;field.setAttribute('readonly','');
    field.style.position='fixed';field.style.opacity='0';
    document.body.appendChild(field);field.select();
    const copied=document.execCommand('copy');field.remove();
    if(!copied)throw new Error('Clipboard tidak tersedia');
   }
   if(label)label.textContent='Tersalin';
   button.classList.add('is-copied');
   button.setAttribute('aria-label','Nomor rekening berhasil disalin');
   window.setTimeout(function(){
    if(label&&label.isConnected)label.textContent=previous;
    button.classList.remove('is-copied');
    button.setAttribute('aria-label','Salin nomor rekening');
   },1600);
  }catch(_){
   if(label)label.textContent='Gagal menyalin';
   window.setTimeout(function(){if(label&&label.isConnected)label.textContent=previous;},1800);
  }
 });
}
async function loadStudioContent(){
 const servicesTarget=$('#studioServices')||$('#homeServices');
 const portfolioTarget=$('#studioPortfolio')||$('.portfolio');
 const faqTarget=$('#studioFaqs')||$('.faq-list');
 const paymentTarget=$('#studioPaymentMethods');
 bindPaymentCopy(paymentTarget);
 const reviewsTarget=$('#studioReviews');
 const achievementsTarget=$('#studioAchievements');
 const newsTarget=$('#studioNews');
 const servicePreviewTarget=$('#serviceWorkPreview');
 const orderSelect=$('select[name="Layanan Dipilih"]');
 const portfolioServiceFilter=$('#portfolioServiceFilter');
 const include=['config'];
 if(servicesTarget||orderSelect||portfolioServiceFilter)include.push('services');
 if(portfolioTarget||servicePreviewTarget||orderSelect)include.push('portfolio');
 if(faqTarget)include.push('faqs');
 if(paymentTarget)include.push('payments');
 if(reviewsTarget)include.push('reviews');
 if(achievementsTarget)include.push('achievements');
 if(newsTarget)include.push('news');
 [servicesTarget,portfolioTarget,faqTarget,paymentTarget,reviewsTarget,achievementsTarget,newsTarget,servicePreviewTarget].filter(Boolean).forEach(t=>setCatalogBusy(t,true));

 try{
  const params=new URLSearchParams({action:'bootstrap',include:include.join(',')});
  const response=await fetch('/api/catalog?'+params.toString(),{headers:{Accept:'application/json'},cache:'default'});
  let data={};
  try{data=await response.json()}catch(_){throw new Error('Respons katalog tidak dapat dibaca.')}
  if(!response.ok||data.status!=='ok')throw parseApiError(data,'Katalog belum tersedia.');

  if(data.config){
   document.querySelectorAll('[data-site-content]').forEach(function(el){
    const key=el.dataset.siteContent;
    if(typeof data.config[key]==='string')el.textContent=data.config[key];
   });
   if(data.config.contactWhatsapp)CONFIG.wa=String(data.config.contactWhatsapp).replace(/[^0-9]/g,'');
  }

  const services=Array.isArray(data.services)?data.services:[];
  if(servicesTarget){
   servicesTarget.innerHTML=services.length?renderServices(services):emptyState('Belum ada layanan aktif','Katalog layanan sedang diperbarui oleh studio.');
   reveal();
  }
  if(orderSelect){
   const chosen=new URLSearchParams(location.search).get('service');
   orderSelect.innerHTML='<option value="">Pilih layanan desain</option>'+services.map(item=>'<option value="'+escapeHtml(item.name)+'" data-slug="'+escapeHtml(item.slug)+'">'+escapeHtml(item.name)+' — '+escapeHtml(item.price_label||'Konsultasi')+'</option>').join('');
   if(chosen){const option=Array.from(orderSelect.options).find(o=>o.dataset.slug===chosen);if(option)orderSelect.value=option.value;}
  }

  const portfolioItems=Array.isArray(data.portfolio)?data.portfolio:[];
  if(portfolioTarget){
   const categoryFilter=$('#portfolioCategoryFilter');
   const serviceFilter=$('#portfolioServiceFilter');
   const searchFilter=$('#portfolioSearch');
   if(categoryFilter){
    const categories=Array.from(new Set(portfolioItems.map(item=>item.category).filter(Boolean))).sort();
    categoryFilter.innerHTML='<option value="">Semua kategori</option>'+categories.map(value=>'<option value="'+escapeHtml(value)+'">'+escapeHtml(value)+'</option>').join('');
   }
   if(serviceFilter){
    serviceFilter.innerHTML='<option value="">Semua layanan</option>'+services.map(item=>'<option value="'+escapeHtml(item.slug)+'">'+escapeHtml(item.name)+'</option>').join('');
    const requestedService=new URLSearchParams(location.search).get('service');
    if(requestedService)serviceFilter.value=requestedService;
   }
   const paintPortfolio=()=>{
    const category=categoryFilter?categoryFilter.value:'';
    const service=serviceFilter?serviceFilter.value:'';
    const search=searchFilter?searchFilter.value.trim().toLocaleLowerCase('id'):'';
    const filtered=portfolioItems.filter(item=>
      (!category||item.category===category)&&
      (!service||item.service_slug===service)&&
      (!search||[item.title,item.description,item.category,item.service_name].join(' ').toLocaleLowerCase('id').includes(search))
    );
    portfolioTarget.innerHTML=filtered.length?renderPortfolio(filtered):emptyState('Karya belum ditemukan','Coba ubah kata kunci atau filter kategori.');
    reveal();lightbox();
   };
   [categoryFilter,serviceFilter,searchFilter].filter(Boolean).forEach(el=>{
    if(el.dataset.filterBound)return;
    el.dataset.filterBound='1';
    el.addEventListener(el.tagName==='INPUT'?'input':'change',paintPortfolio);
   });
   paintPortfolio();
  }
  if(servicePreviewTarget&&orderSelect){
   const paintServiceExamples=()=>{
    const option=orderSelect.options[orderSelect.selectedIndex];
    const slug=option&&option.dataset.slug||'';
    if(!slug){servicePreviewTarget.innerHTML='<p class="muted">Pilih layanan untuk melihat contoh karya terkait.</p>';return;}
    const matches=portfolioItems.filter(item=>item.service_slug===slug).slice(0,3);
    servicePreviewTarget.innerHTML=(matches.length?'<div class="ta-service-examples">'+renderPortfolio(matches)+'</div>':'<p class="muted">Contoh khusus layanan ini belum ditambahkan. Kamu tetap bisa melihat seluruh portofolio.</p>')+
      '<a class="btn btn-secondary" href="/karya.html?service='+encodeURIComponent(slug)+'">Lihat galeri karya</a>';
   };
   if(!orderSelect.dataset.workPreviewBound){orderSelect.addEventListener('change',paintServiceExamples);orderSelect.dataset.workPreviewBound='1';}
   paintServiceExamples();
  }
  if(achievementsTarget){
   const items=Array.isArray(data.achievements)?data.achievements:[];
   achievementsTarget.innerHTML=items.length?renderAchievements(items):emptyState('Belum ada prestasi yang dipublikasikan','Dokumentasi prestasi akan tampil setelah disetujui studio. Sementara itu, kamu dapat melihat karya dan kabar terbaru studio.','<div class="actions"><a class="btn btn-secondary" href="/karya.html">Lihat karya</a><a class="btn btn-secondary" href="/berita.html">Baca berita</a></div>');
   reveal();
  }
  if(newsTarget){
   const items=Array.isArray(data.news)?data.news:[];
   newsTarget.innerHTML=items.length?renderNews(items):emptyState('Belum ada berita','Kegiatan dan pembaruan studio akan didokumentasikan di sini.');
   reveal();
  }
  if(faqTarget){
   const items=Array.isArray(data.faqs)?data.faqs:[];
   faqTarget.innerHTML=items.length?items.map(item=>'<details class="list-card"><summary>'+escapeHtml(item.question)+'</summary><p>'+escapeHtml(item.answer)+'</p></details>').join(''):emptyState('Belum ada FAQ','Pertanyaan umum akan ditampilkan di sini.');
  }
  if(paymentTarget){
   const items=Array.isArray(data.paymentMethods)?data.paymentMethods:[];
   paymentTarget.innerHTML=items.length?renderPayments(items):emptyState('Metode pembayaran','Detail pembayaran diberikan setelah pesanan dikonfirmasi.');
  }
  if(reviewsTarget){
   const items=Array.isArray(data.reviews)?data.reviews:[];
   reviewsTarget.innerHTML=items.length?items.map(item=>'<article class="list-card reveal"><div class="review-heading"><span class="stars" aria-label="Rating '+Number(item.rating)+' dari 5">'+('★'.repeat(Number(item.rating)))+('☆'.repeat(5-Number(item.rating)))+'</span>'+iconSvg('check','review-check')+'</div><p class="quote">“'+escapeHtml(item.review_text)+'”</p><div class="author">'+escapeHtml(item.customer_name)+(item.customer_role?' · '+escapeHtml(item.customer_role):'')+'</div></article>').join(''):emptyState('Belum ada ulasan','Ulasan yang disetujui akan muncul setelah proses moderasi.');
   reveal();
  }
 }catch(error){
  const message='Katalog belum dapat dimuat. Periksa koneksi lalu coba lagi.';
  if(servicesTarget)servicesTarget.innerHTML=emptyState('Layanan belum dapat dimuat',message,retryAction());
  if(portfolioTarget)portfolioTarget.innerHTML=emptyState('Portofolio belum dapat dimuat',message,retryAction());
  if(faqTarget)faqTarget.innerHTML=emptyState('FAQ belum dapat dimuat',message,retryAction());
  if(paymentTarget)paymentTarget.innerHTML=emptyState('Pembayaran belum dapat dimuat',message,retryAction());
  if(reviewsTarget)reviewsTarget.innerHTML=emptyState('Ulasan belum dapat dimuat',message,retryAction());
 }finally{
  [servicesTarget,portfolioTarget,faqTarget,paymentTarget,reviewsTarget,achievementsTarget,newsTarget,servicePreviewTarget].filter(Boolean).forEach(t=>setCatalogBusy(t,false));
 }
}
if(!document.documentElement.dataset.catalogRetryBound){
 document.documentElement.dataset.catalogRetryBound='true';
 document.addEventListener('click',function(event){if(event.target.closest('[data-retry-catalog]'))loadStudioContent();});
}
function reviewForm(){
 const form=$('#reviewForm');if(!form)return;
 form.addEventListener('submit',async e=>{
  e.preventDefault();const status=$('#reviewStatus'),button=form.querySelector('button[type="submit"]');
  if(!form.reportValidity())return;
  const data=Object.fromEntries(new FormData(form).entries());
  button.disabled=true;status.textContent='Mengirim ulasan untuk ditinjau…';
  try{
   const response=await fetch('/api/catalog',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({action:'submitReview',customerName:data.customerName,customerRole:data.customerRole,rating:Number(data.rating),reviewText:data.reviewText,_gotcha:data._gotcha||''})});
   const result=await response.json();if(!response.ok||result.status!=='ok')throw new Error(result.message||'Ulasan gagal dikirim.');
   status.textContent=result.message||'Ulasan diterima dan menunggu moderasi.';form.reset();
  }catch(err){status.textContent=err.message||'Ulasan belum dapat dikirim.';}
  finally{button.disabled=false;}
 });
}
function upgradeBoot(){adaptivePerformance();injectUpgradeStyles();setupAccessibility();seoUpgrade();addDivisionLinks();backendResilience();loadStudioContent();reviewForm()}
function boot(){assets();theme();nav();decorateIcons(document);reveal();wa();lightbox();stats();orderForm();tracker();year();upgradeBoot()}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();

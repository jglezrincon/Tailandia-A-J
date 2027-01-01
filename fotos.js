// Fotos de Wikimedia Commons (licencias libres). [archivo, texto]. 'wiki:X' = foto principal del artículo X de Wikipedia en inglés.
const FOTO={
noche:['Panorama of Chao Phraya River from Iconsiam at night, Bangkok.jpg','El río Chao Phraya de noche, Bangkok'],
rio:['Chao Phraya River from Iconsiam at night, Bangkok 2.jpg','Bangkok de noche, desde el río'],
arun:['Templo Wat Arun, Bangkok, Tailandia, 2013-08-22, DD 28.jpg','Wat Arun, Bangkok'],
palacio:['wiki:Wat Phra Kaew','Wat Phra Kaew, en el Gran Palacio'],
pho:['Wat Pho, Bangkok, Tailandia, 2013-08-22, DD 06.jpg','El Buda reclinado de Wat Pho'],
talat:['Strassenszene im Taladnoi im Chinatown Bangkok.jpg','Una calle de Talat Noi'],
yao:['Yaowarat at night (32455695783).jpg','Yaowarat, el barrio chino, de noche'],
puesto:['2016 Bangkok, Dystrykt Samphanthawong, Ulica Yaowarat (12).jpg','Puestos de comida en Yaowarat'],
chat:['Colorful covered alley lined with clothing and souvenir stalls at Chatuchak Weekend Market, Bangkok.jpg','Mercado de Chatuchak'],
nin:['Klong Nin Beach - 0001.jpg','Playa de Klong Nin, Koh Lanta'],
sol:['Ko Lanta - Klong Khong Beach - 0019.jpg','Atardecer en Koh Lanta (playa de Klong Khong)'],
rok:['Beach koh rok yai, Thailand - Strand (20102055926).jpg','Playa de Koh Rok'],
old:['Ko Lanta - Lanta Old Town - Stadtansicht - 0020.jpg','Lanta Old Town'],
muelle:['2016 Prowincja Krabi, Ko Lanta Yai, Molo w Starym Mieście Lanta.jpg','El muelle de Lanta Old Town'],
faro:['Lighthouse in Mu Ko Lanta NP (1).jpg','El faro del parque nacional de Lanta'],
kant:['Ba Kantiang Beach, Ko Lanta Yai, April, 2018.jpg','Playa de Kantiang, Koh Lanta'],
mook:['2016 Prowincja Trang, Ko Muk (01).jpg','Koh Mook'],
mook2:['2016 Prowincja Trang, Ko Muk (02).jpg','Koh Mook'],
mook3:['2016 Prowincja Trang, Ko Muk (03).jpg','Koh Mook'],
charlie:['Charlie Beach (2050190619).jpg','Playa de Charlie, Koh Mook'],
cueva:['wiki:Emerald Cave (Thailand)','Cueva Esmeralda, Koh Mook'],
kradan:['2016 Prowincja Trang, Ko Kradan (01).jpg','Koh Kradan'],
kradan2:['2016 Prowincja Trang, Ko Kradan (07).jpg','Koh Kradan'],
ngai:['Koh Ngai 07.jpg','Koh Ngai'],
chaomai:['หาดเจ้าไหมยามเย็น อุทยานแห่งชาติลำดับที่140 อุทยานแห่งชาติหาดเจ้าไหม.jpg','Atardecer en Hat Chao Mai'],
jim:['Jim Thompson house.jpg','Casa de Jim Thompson'],
icon:['Approaching Iconsiam from Chao Phraya River, Bangkok.jpg','ICONSIAM desde el río'],
buda:['Templo Mahathat, Ayutthaya, Tailandia, 2013-08-23, DD 04.jpg','La cabeza de Buda entre raíces, Ayutthaya'],
sanphet:['Templo Phra Si Sanphet, Ayutthaya, Tailandia, 2013-08-23, DD 17.jpg','Wat Phra Si Sanphet, Ayutthaya'],
chai:['Ayutthaya - Wat Chai Watthanaram - 0075.jpg','Wat Chaiwatthanaram, Ayutthaya'],
flor:['Bangkok Pak Khlong Talat P1100389.JPG','Guirnaldas en el mercado de las flores'],
masaje:['Thai massage Ao Nang 1.jpg','Masaje tailandés'],
padthai:['Pad Thai en Bangkok, Tailandia (23790424338).jpg','Pad thai','Fideos de arroz salteados, con cacahuete y lima'],
kra:['Kraphao mu khai dao.jpg','Pad kra pao','Carne con albahaca, arroz y huevo frito. Pica'],
som:['Som tam khao niao kai yang.jpg','Som tam y pollo a la brasa','Ensalada de papaya verde con arroz glutinoso. Pica mucho'],
mango:['Mango sticy rice (3859549574).jpg','Mango con arroz dulce','El postre: con leche de coco'],
tom:['Tom yum goong-01.jpg','Tom yum','Sopa de gambas, picante y ácida'],
mass:['Kaeng matsaman kai.JPG','Curri massaman','Con pollo y patata: suave, del sur'],
satay:['Chicken satay.jpg','Satay','Brochetas con salsa de cacahuete'],
soi:['wiki:Khao soi','Khao soi','Fideos en sopa de curri y coco']};
// día -> [foto de portada, presentación, platos]
const DIAF={
1:['noche','Aterrizáis en Bangkok y el viaje empieza despacio: cena de barrio, primeras luces de la ciudad y a dormir.',['kra','som']],
2:['arun','Un Buda de oro de 46 metros, un templo de porcelana al otro lado del río y, al caer la noche, los neones de Chinatown.',['padthai','satay','kra']],
3:['chat','Mañana de mercado entre miles de puestos, y por la tarde cambiáis la ciudad por el mar de Andamán.',['mango','mass','satay']],
4:['rok','Arena blanca y agua transparente. Podéis no moveros de la hamaca o salir a hacer snorkel en Koh Rok.',['mass','satay','tom']],
5:['muelle','Casas de madera sobre el mar, artesanía y un pueblo que va a su ritmo. O, si os pide el cuerpo, cueva y faro.',['tom','mass','mango']],
6:['sol','Último día en Lanta, sin reloj: playa, libro y una de esas puestas de sol que se aplauden.',['padthai','satay','mango']],
7:['mook','Una lancha de 50 minutos y estáis en una isla pequeña, sin prisas. Bienvenidas a Koh Mook.',['tom','mass']],
8:['mook3','Un túnel a oscuras que se abre a una playa escondida entre paredes de roca, o un día entero de arena.',['mass','kra','tom']],
9:['kradan','De isla en isla, en barca de madera: snorkel, agua turquesa y comida con los pies en la arena.',['padthai','som','tom']],
10:['chaomai','Remar entre manglares, entrar en una cueva enorme y volver a la isla para el masaje.',['mass','satay']],
11:['mook2','La cueva para vosotras solas a primera hora y una última tarde de mar.',['tom','mango','padthai']],
12:['rio','Último baño, barca y avión: por la noche, Bangkok otra vez.',['kra','padthai']],
13:['icon','Bangkok con calma: casas de teca, el río y un buen masaje.',['soi','tom','som']],
14:['chai','Excursión a la antigua capital: templos en ruinas, estupas y la cabeza de Buda que abrazó un árbol.',['soi','som','mango']],
15:['flor','Flores, una última comida y a casa con la maleta llena.',['padthai','soi']]};
// nombre de la visita -> foto
const VISF={'Gran Palacio y Wat Phra Kaew':'palacio','Wat Pho':'pho','Wat Arun':'arun','Talat Noi':'talat','Chinatown (Yaowarat)':'yao','Mercado de Chatuchak':'chat','Klong Nin':'nin','Atardecer en Klong Nin':'sol','Atardecer':'sol','Excursión a Koh Rok y Koh Haa':'rok','Lanta Old Town':'old','Comida y paseo por Old Town':'old','Cena sobre el mar':'muelle','Parque nacional y faro':'faro','Atardecer en Kantiang':'kant','Playa de Sivalai y pueblo':'mook2','Playa de Sivalai':'mook','Playa de Charlie':'charlie','Atardecer en la playa de Charlie':'charlie','Cueva Esmeralda':'cueva','Koh Kradan':'kradan2','Koh Ngai':'ngai','Kayak entre manglares y cueva de Chao Mai':'chaomai','Casa de Jim Thompson':'jim','ICONSIAM':'icon','Masaje de despedida':'masaje','Wat Mahathat':'buda','Wat Phra Si Sanphet':'sanphet','Wat Chaiwatthanaram':'chai','Pak Khlong Talat':'flor','Drenaje linfático en SAYA LUXE':'masaje','Masaje en Sol Massage':'masaje'};
// restaurante -> plato (foto orientativa, no del local)
const RESF={'Thipsamai':'padthai','Padthai de Soi Phiphaksa':'padthai','Phed Mark':'kra','Pee Nong Kitchen':'kra','Som Tam Jay So':'som','BurnBusaba':'som','Lay Lao (Ari)':'som','Joom Silom Sticky Rice':'mango','Krua Aroy-Aroy':'soi','Dao Restaurant':'tom','Aroy Tatien':'satay','Jai-Dee Home':'satay','Pad Thai @ Klong Nin':'mass','Mayow Thai Kitchen':'mass'};
const fotoUrl=(f,w)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width='+w;
function foto(k,w,eager){const f=FOTO[k],wk=f[0].startsWith('wiki:');
  return '<img class="ph" data-f="'+k+'" data-w="'+w+'" alt="'+f[1]+'" decoding="async"'+(eager?'':' loading="lazy"')+(wk?' hidden':' src="'+fotoUrl(f[0],w)+'"')+' onerror="fotoFalla(this)">'}
function fotoFalla(i){const b=i.closest('[data-foto]');(b||i).remove()}
// Completa las fotos de Wikipedia y pone autor y licencia
async function fotoCreditos(el){
  const api=(h,q)=>fetch('https://'+h+'/w/api.php?format=json&formatversion=2&origin=*&action=query&'+q).then(r=>r.json()).catch(()=>null);
  const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const imgs=[...document.querySelectorAll('img.ph')],keys=[...new Set(imgs.map(i=>i.dataset.f))],file={};
  const wk=keys.filter(k=>FOTO[k][0].startsWith('wiki:'));for(const k of keys)if(!wk.includes(k))file[k]=FOTO[k][0];
  if(wk.length){const r=await api('en.wikipedia.org','prop=pageimages&piprop=name&titles='+encodeURIComponent(wk.map(k=>FOTO[k][0].slice(5)).join('|')));
    for(const k of wk){const p=r&&r.query&&(r.query.pages||[]).find(p=>p.title===FOTO[k][0].slice(5));if(p&&p.pageimage)file[k]=p.pageimage.replace(/_/g,' ');
      for(const i of imgs.filter(i=>i.dataset.f===k))if(file[k]){i.hidden=false;i.src=fotoUrl(file[k],i.dataset.w)}else fotoFalla(i)}}
  const ks=keys.filter(k=>file[k]);if(!ks.length)return;
  const info={},draw=()=>{el.innerHTML='<details><summary>Créditos de las fotos</summary><ul>'+ks.map(k=>'<li><a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file[k])+'" target="_blank" rel="noopener">'+esc(FOTO[k][1])+'</a>: '+esc(info[file[k]]||'Wikimedia Commons')+'</li>').join('')+'</ul><p>Los platos son orientativos: no son fotos de esos restaurantes.</p></details>'};draw();
  for(let n=0;n<ks.length;n+=40){const r=await api('commons.wikimedia.org','prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist%7CLicenseShortName&titles='+encodeURIComponent(ks.slice(n,n+40).map(k=>'File:'+file[k]).join('|')));
    for(const p of (r&&r.query&&r.query.pages)||[]){const m=p.imageinfo&&p.imageinfo[0].extmetadata;if(m){const a=m.Artist?new DOMParser().parseFromString(m.Artist.value,'text/html').body.textContent.trim().replace(/\s+/g,' '):'';info[p.title.slice(5)]=[a,m.LicenseShortName&&m.LicenseShortName.value,'Wikimedia Commons'].filter(Boolean).join(', ')}}}
  draw();
}

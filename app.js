'use strict';
const $=id=>document.getElementById(id);
const FONTS={bold:"900 {s}px system-ui,Arial",comic:"900 {s}px 'Comic Sans MS','Arial Black',Arial",royal:"700 {s}px Georgia,serif",mono:"700 {s}px 'Courier New',monospace",round:"800 {s}px 'Trebuchet MS',system-ui"};
const THEMES=[
{cat:'Style',id:'anime',name:'🌸 Anime Sky',bg:['#1b0f3b','#7b2ff7','#ff6ec7'],p:'#00E5FF',a:'#FF6EC7',t:'#FFFFFF',art:'anime'},
{cat:'Style',id:'hero',name:'💥 Superhero Comic',bg:['#0b1e5b','#c1121f','#ffb703'],p:'#FFD60A',a:'#E63946',t:'#FFFFFF',art:'hero'},
{cat:'Style',id:'cyber',name:'🤖 Cyberpunk',bg:['#020617','#0f172a','#3b0764'],p:'#00E5FF',a:'#FF2BD6',t:'#FFFFFF',art:'cyber'},
{cat:'Style',id:'matrix',name:'💚 Matrix Code',bg:['#000000','#021207','#052e12'],p:'#00FF88',a:'#C6FF00',t:'#Eafff1',art:'matrix'},
{cat:'Style',id:'royal',name:'👑 Royal Gold',bg:['#120a02','#2b1a05','#000000'],p:'#D5B36A',a:'#FFD700',t:'#FFF3D6',art:'royal'},
{cat:'Style',id:'neon',name:'🌈 Neon Party',bg:['#0f0524','#3b0764','#831843'],p:'#00E5FF',a:'#C6FF00',t:'#FFFFFF',art:'neon'},
{cat:'Style',id:'festival',name:'🪔 Indian Festival',bg:['#2b0603','#7c2d12','#b45309'],p:'#FFB703',a:'#FF6B35',t:'#FFF7E6',art:'festival'},
{cat:'Style',id:'cricket',name:'🏏 Cricket',bg:['#022c22','#065f46','#0ea5e9'],p:'#C6FF00',a:'#FFD60A',t:'#FFFFFF',art:'cricket'},
{cat:'Business',id:'gaming',name:'🎮 Gaming RGB',bg:['#050510','#111827','#1e1b4b'],p:'#7C3AED',a:'#00E5FF',t:'#FFFFFF',art:'gaming'},
{cat:'Style',id:'nature',name:'🌿 Nature',bg:['#052e16','#166534','#0ea5e9'],p:'#A3E635',a:'#FDE68A',t:'#FFFFFF',art:'nature'},
{cat:'Style',id:'minimal',name:'🤍 Minimal',bg:['#f8fafc','#e2e8f0','#cbd5e1'],p:'#111827',a:'#6D28D9',t:'#111827',art:'minimal'},
{cat:'Style',id:'art',name:'🎨 Art / Design',bg:['#111111','#3b0764','#831843'],p:'#FFD60A',a:'#00E5FF',t:'#FFFFFF',art:'art'},
{cat:'Energy',id:'cars',name:'🏎️ Sports Car',bg:['#030712','#111827','#450a0a'],p:'#EF4444',a:'#F59E0B',t:'#FFFFFF',art:'cars'},
{cat:'Style',id:'villain',name:'🦹 Villain',bg:['#050505','#1a0525','#052e16'],p:'#A855F7',a:'#22C55E',t:'#F5F3FF',art:'villain'},
{cat:'Energy',id:'devil',name:'😈 Devil Hellfire',bg:['#0a0000','#2b0000','#000000'],p:'#FF3B30',a:'#FF9500',t:'#FFE9E0',art:'devil'},
{cat:'Energy',id:'crash',name:'💥 Accident Crash',bg:['#0a0a0a','#292524','#7f1d1d'],p:'#FACC15',a:'#EF4444',t:'#FFFFFF',art:'crash'},
{cat:'Energy',id:'fire',name:'🔥 Fire',bg:['#0a0000','#431407','#7c2d12'],p:'#FF9500',a:'#FF3B30',t:'#FFF1E6',art:'fire'},
{cat:'Energy',id:'spark',name:'✨ Spark',bg:['#0b0620','#2e1065','#581c87'],p:'#FDE68A',a:'#F0ABFC',t:'#FFFFFF',art:'spark'},
{cat:'Energy',id:'thunder',name:'⚡ Thunderstorm',bg:['#020617','#0f172a','#1e3a8a'],p:'#FDE047',a:'#38BDF8',t:'#FFFFFF',art:'thunder'},
{cat:'Energy',id:'ice',name:'🧊 Cool Ice',bg:['#082f49','#0c4a6e','#155e75'],p:'#A5F3FC',a:'#E0F2FE',t:'#FFFFFF',art:'ice'},
{cat:'Style',id:'funky',name:'🪩 Funky',bg:['#3b0764','#831843','#9a3412'],p:'#FACC15',a:'#22D3EE',t:'#FFFFFF',art:'funky'},
{cat:'Style',id:'trippy',name:'🌀 Trippy',bg:['#1e0033','#4c1d95','#831843'],p:'#C6FF00',a:'#FF2BD6',t:'#FFFFFF',art:'trippy'},
{cat:'Style',id:'chill',name:'🍃 Chill Leaf',bg:['#052e16','#14532d','#365314'],p:'#A3E635',a:'#FDE68A',t:'#F7FEE7',art:'chill'},
{cat:'Business',id:'chai',name:'☕ Chai / Cafe',bg:['#1c0f08','#431407','#78350f'],p:'#FDBA74',a:'#FDE68A',t:'#FFF7ED',art:'shop',icon:'☕'},
{cat:'Business',id:'salon',name:'💈 Salon / Barber',bg:['#0a0a0a','#1f2937','#450a0a'],p:'#F8FAFC',a:'#EF4444',t:'#FFFFFF',art:'shop',icon:'💈'},
{cat:'Business',id:'gym',name:'🏋️ Gym / Fitness',bg:['#030712','#111827','#3f3f46'],p:'#C6FF00',a:'#F97316',t:'#FFFFFF',art:'shop',icon:'🏋️'},
{cat:'Business',id:'mobile',name:'📱 Mobile / Repair',bg:['#020617','#0f172a','#164e63'],p:'#22D3EE',a:'#A78BFA',t:'#FFFFFF',art:'shop',icon:'📱'},
{cat:'Business',id:'kirana',name:'🛒 Kirana / Grocery',bg:['#052e16','#166534','#a16207'],p:'#FDE047',a:'#4ADE80',t:'#FFFFFF',art:'shop',icon:'🛒'},
{cat:'Business',id:'restaurant',name:'🍽️ Restaurant',bg:['#1c0703','#7c2d12','#991b1b'],p:'#FDBA74',a:'#FDE68A',t:'#FFF7ED',art:'shop',icon:'🍽️'},
{cat:'Business',id:'fashion',name:'👗 Fashion / Boutique',bg:['#2b0a1e','#831843','#be185d'],p:'#F9A8D4',a:'#FDE68A',t:'#FFF1F2',art:'shop',icon:'👗'},
{cat:'Business',id:'jewellery',name:'💎 Jewellery Royal',bg:['#0c0a02','#292005','#000000'],p:'#D5B36A',a:'#FDE68A',t:'#FFFBEB',art:'shop',icon:'💎'},
{cat:'Business',id:'bakery',name:'🧁 Bakery / Sweets',bg:['#2b1206','#9a3412','#db2777'],p:'#FBCFE8',a:'#FDE68A',t:'#FFF7ED',art:'shop',icon:'🧁'},
{cat:'Business',id:'pharmacy',name:'💊 Pharmacy / Medical',bg:['#022c22','#065f46','#0e7490'],p:'#6EE7B7',a:'#FFFFFF',t:'#ECFDF5',art:'shop',icon:'💊'},
{cat:'Business',id:'garage',name:'🔧 Auto / Garage',bg:['#030712','#1f2937','#78350f'],p:'#F59E0B',a:'#EF4444',t:'#FFFFFF',art:'shop',icon:'🔧'},
{cat:'Business',id:'tattoo',name:'🖋️ Tattoo Studio',bg:['#050505','#18181b','#3b0764'],p:'#E4E4E7',a:'#A855F7',t:'#FFFFFF',art:'shop',icon:'🖋️'},
{cat:'Business',id:'gamingcafe',name:'🕹️ Gaming Cafe',bg:['#050510','#1e1b4b','#0f766e'],p:'#2DD4BF',a:'#F472B6',t:'#FFFFFF',art:'shop',icon:'🕹️'},
{cat:'Business',id:'dhaba',name:'🍛 Dhaba / Street Food',bg:['#2b0d02','#9a3412','#166534'],p:'#FDE047',a:'#FB923C',t:'#FFF7ED',art:'shop',icon:'🍛'},
{cat:'Style',id:'galaxy',name:'🌌 Galaxy',bg:['#02010a','#1e1b4b','#4c1d95'],p:'#93C5FD',a:'#F0ABFC',t:'#FFFFFF',art:'galaxy'}];

// ---- Ultimate Studio: 48 premium artwork themes ----
const NEW_THEMES=[
['Nature','mountains','🏔️ Himalaya Mountains','#FFD60A'],['Nature','waterfall','🌊 Jungle Waterfall','#2DD4BF'],['Nature','forest','🌲 Misty Forest','#A3E635'],['Nature','beach','🏖️ Tropical Beach','#22D3EE'],
['Nature','snowfall','❄️ Snowfall Valley','#A5F3FC'],['Nature','desert','🏜️ Desert Sunset','#FDBA74'],['Nature','aurora','🌌 Northern Lights','#4ADE80'],['Nature','rain-city','🌧️ Rainy City','#93C5FD'],
['Weather','lightning','⚡ Lightning Strike','#FDE047'],['Weather','tornado','🌪️ Tornado','#A7F3D0'],['Weather','volcano','🌋 Volcano Eruption','#FF6B35'],['Weather','hurricane','🌀 Hurricane Space','#7DD3FC'],
['Weather','sandstorm','🌫️ Sandstorm','#F59E0B'],['Weather','snowstorm','🌨️ Snowstorm','#E0F2FE'],['Weather','stormclouds','⛈️ Dark Storm Clouds','#FDE68A'],['Weather','firesmoke','🔥 Fire & Smoke','#FF9500'],
['Space','solarsystem','🪐 Solar System','#FFB703'],['Space','milkyway','🌌 Milky Way','#93C5FD'],['Space','spiralgalaxy','🌀 Spiral Galaxy','#F0ABFC'],['Space','blackhole','🕳️ Black Hole','#FF9500'],
['Space','saturn','🪐 Saturn Rings','#FDE68A'],['Space','jupiter','🟠 Jupiter','#FDBA74'],['Space','mars','🔴 Mars Rover','#FB923C'],['Space','earth','🌍 Earth From Space','#38BDF8'],
['Space','moon','🌙 Moon Surface','#E5E7EB'],['Space','neptune','🔵 Neptune','#60A5FA'],['Space','venus','🟡 Venus Golden','#FACC15'],['Space','nebula','✨ Nebula Supernova','#F472B6'],
['Abstract','chrome','🪩 Liquid Chrome','#E5E7EB'],['Abstract','holographic','💎 Holographic Glass','#A5F3FC'],['Abstract','goldliquid','👑 Liquid Gold','#FFD700'],['Abstract','cybercrystal','🔮 Cyber Crystal','#C084FC'],
['Business','biz-restaurant','🍽️ Restaurant Premium','#FDBA74'],['Business','biz-cafe','☕ Cafe Coffee','#FDE68A'],['Business','biz-bakery','🧁 Bakery Cakes','#F9A8D4'],['Business','biz-pizza','🍕 Pizza Shop','#FB923C'],
['Business','biz-juice','🧃 Juice Corner','#FDE047'],['Business','biz-sweets','🍬 Sweet Shop Mithai','#FBCFE8'],['Business','biz-tea','🍵 Tea Stall Chai','#FDBA74'],['Business','biz-grocery','🥦 Grocery Fresh','#4ADE80'],
['Business','biz-fashion','👗 Fashion Boutique','#F9A8D4'],['Business','biz-electronics','🎧 Electronics Shop','#22D3EE'],['Business','biz-mobile','📱 Mobile Shop Neon','#A78BFA'],['Business','biz-jewellery','💎 Jewellery Black Gold','#D5B36A'],
['Business','biz-salon','💈 Salon Luxury','#F8FAFC'],['Business','biz-gym','🏋️ Gym Neon','#C6FF00'],['Business','biz-medical','💊 Medical / Clinic','#34D399'],['Business','biz-cybercafe','🖥️ Cyber Cafe Matrix','#00FF88']
].map(([cat,id,name,prim])=>({cat,id,name:'⭐ '+name,bg:['#05040A','#111827','#000'],p:prim,a:'#FF2BD6',t:'#FFFFFF',art:'img',img:'assets/themes2/'+id+'.webp',premium:true}));
THEMES.push(...NEW_THEMES);
// No plain/flat themes — remove simple ones, recategorize special collections
for(let i=THEMES.length-1;i>=0;i--)if(['minimal','neon','anime','hero','funky','art'].includes(THEMES[i].id))THEMES.splice(i,1);
THEMES.forEach(th=>{if(th.id==='chill'){th.cat='Weed Chill';th.name='🍃 Ganja Chill Leaf'}if(th.id==='trippy')th.cat='Trippy';
 if(['cyber','matrix','gaming','gamingcafe'].includes(th.id))th.cat='Tech';
 if(['cars','crash'].includes(th.id))th.cat='Automotive';
 if(['anime'].includes(th.id))th.cat='Nature Photography';
 if(['villain','devil','hero'].includes(th.id))th.cat='Villain Devil';});

const PREMIUM=new Set(['anime', 'hero', 'cars', 'devil', 'villain', 'thunder', 'cyber', 'royal', 'trippy', 'chai', 'salon', 'gym', 'fire', 'galaxy', 'festival', 'gaming']);
THEMES.forEach(th=>{if(PREMIUM.has(th.id)){th.img='assets/themes/'+th.id+'.webp';th.name='⭐ '+th.name}});
THEMES.sort((a,b)=>(PREMIUM.has(b.id)?1:0)-(PREMIUM.has(a.id)?1:0));

// Photorealistic upgrade: assign real-photo artwork to remaining themes
const PHOTO={crash:'crash',spark:'spark',ice:'ice',trippy:'trippy',chill:'chill',cricket:'cricket',nature:'forest',art:'holographic',funky:'trippy',matrix:'cyber',mobile:'biz-mobile',kirana:'biz-grocery',restaurant:'biz-restaurant',fashion:'biz-fashion',jewellery:'biz-jewellery',bakery:'biz-bakery',pharmacy:'biz-medical',garage:'cars',tattoo:'devil',gamingcafe:'biz-cybercafe',dhaba:'biz-tea'};
THEMES.forEach(th=>{if(!th.img&&PHOTO[th.id])th.img='assets/themes2/'+PHOTO[th.id]+'.webp'});
[['Space','astronaut','🧑‍🚀 Astronaut','#93C5FD'],['Space','portal','🌀 Cosmic Portal','#F0ABFC'],['Space','supernova','💥 Supernova','#FB923C'],['Space','mercury','☿ Mercury','#D6D3D1']].forEach(([cat,id,name,prim])=>THEMES.push({cat,id,name,bg:['#05040A','#111827','#000'],p:prim,a:'#FF2BD6',t:'#FFFFFF',art:'img',img:'assets/themes2/'+id+'.webp',premium:true}));


// UNIQUE THEME FIX: every theme own distinct photorealistic image, no circle/dots fallback themes
const UNIQUE={tattoo:'tattoo',hotel:'hotel',spa:'spa',dental:'dental',coaching:'coaching',realestate:'realestate',travel:'travel',kirana:'kirana',garage:'garage',gamingcafe:'gamingcafe',dhaba:'dhaba',photostudio:'photostudio',printing:'printing',boutique:'boutique',footwear:'footwear',cosmetics:'cosmetics',matrix:'matrix',nature:'nature',bike:'bike',luxurywatch:'luxurywatch',techserver:'techserver',thunder:'thunder2',cars:'supercar',devil:'devil2',villain:'villain2',trippy:'trippy2',chill:'chill2',cricket:'cricket2',festival:'festival2',royal:'royal2',gaming:'gaming2',chrome:'chrome2'};
THEMES.forEach(th=>{if(UNIQUE[th.id])th.img='assets/themes3/'+UNIQUE[th.id]+'.webp?v=4'});
[['Business','hotel','🏨 Hotel Luxury'],['Business','spa','🧖 Spa Wellness'],['Business','dental','🦷 Dental Clinic'],['Business','coaching','📚 Coaching Institute'],['Business','realestate','🏠 Real Estate'],['Business','travel','✈️ Travel Agency'],['Business','photostudio','📸 Photography Studio'],['Business','printing','🖨️ Printing / Photocopy'],['Business','boutique','👔 Clothing Boutique'],['Business','footwear','👟 Footwear Shop'],['Business','cosmetics','💄 Cosmetics Store'],['Automotive','bike','🏍️ Sports Bike'],['Luxury','luxurywatch','⌚ Luxury Watch'],['Tech','techserver','🖥️ Cyber Workstation']].forEach(([cat,id,name])=>{if(!THEMES.find(t=>t.id===id))THEMES.push({cat,id,name,bg:['#05040A','#111827','#000'],p:'#00E5FF',a:'#FF2BD6',t:'#FFFFFF',art:'img',img:'assets/themes3/'+id+'.webp?v=4',premium:true})});
THEMES.forEach(th=>{if(th.img&&!th.img.includes('?v='))th.img+='?v=4'});
{const REMOVE=new Set(['biz-cafe','biz-salon','biz-gym','galaxy']);for(let i=THEMES.length-1;i>=0;i--)if(REMOVE.has(THEMES[i].id))THEMES.splice(i,1);const seenId=new Set(),seenImg=new Set();for(let i=THEMES.length-1;i>=0;i--){const th=THEMES[i];if(!th.img||seenId.has(th.id)||seenImg.has(th.img))THEMES.splice(i,1);else{seenId.add(th.id);seenImg.add(th.img)}}}

const themeImgs={};
function loadThemeImg(th,cb){if(!th.img)return;if(themeImgs[th.id]){cb&&cb();return}const im=new Image();im.loading='lazy';im.onload=()=>{themeImgs[th.id]=im;cb&&cb()};im.src=th.img}
THEMES.forEach(th=>loadThemeImg(th,()=>{if(th===theme)render()}));
let theme=THEMES[0],bgImage=null,logoImage=null;
const SIZES={square:[1080,1080],story:[1080,1920],a4:[2480,3508],a5:[1748,2480],uhd:[2160,2160],wall:[1440,2560]};
function rnd(seed){let s=seed;return()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648}}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function grad(c,w,h,cols){const g=c.createLinearGradient(0,0,w,h);cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));return g}
function drawArt(c,w,h,th){
  const pim=themeImgs[th.id];
  c.fillStyle='#05040A';c.fillRect(0,0,w,h);
  if(pim){const sc=Math.max(w/pim.width,h/pim.height);c.drawImage(pim,(w-pim.width*sc)/2,(h-pim.height*sc)/2,pim.width*sc,pim.height*sc);
    const og=c.createLinearGradient(0,0,0,h);og.addColorStop(0,'rgba(0,0,0,.55)');og.addColorStop(.28,'rgba(0,0,0,.05)');og.addColorStop(.72,'rgba(0,0,0,.08)');og.addColorStop(1,'rgba(0,0,0,.68)');c.fillStyle=og;c.fillRect(0,0,w,h)}
}
function upiURI(){
  const pa=$('upi').value.trim()||'yourname@okbank';
  let uri='upi://pay?pa='+encodeURIComponent(pa)+'&pn='+encodeURIComponent($('payee').value.trim()||'MonkQR')+'&cu=INR';
  const am=parseFloat($('amount').value);if(am>0)uri+='&am='+am.toFixed(2);
  const tn=$('note').value.trim();if(tn)uri+='&tn='+encodeURIComponent(tn);
  return uri;
}
function drawPoster(canvas,thumbTheme){
  const th=thumbTheme||theme;
  const [w,h]=thumbTheme?[360,360]:SIZES[$('size').value];
  canvas.width=w;canvas.height=h;
  const c=canvas.getContext('2d'),u=w/1080;
  const ed=thumbTheme?null:editorState();
  if(ed)c.filter=`brightness(${ed.bright}%) contrast(${ed.contrast}%) blur(${ed.blur*(w/1080)}px)`;
  if(ed&&ed.useGrad){c.fillStyle=grad(c,w,h,[ed.grad1,ed.grad2]);c.fillRect(0,0,w,h)}
  else if(bgImage&&!thumbTheme){const s=Math.max(w/bgImage.width,h/bgImage.height);c.drawImage(bgImage,(w-bgImage.width*s)/2,(h-bgImage.height*s)/2,bgImage.width*s,bgImage.height*s)}
  else drawArt(c,w,h,th);
  c.filter='none';
  if(ed&&ed.overlay>0){c.fillStyle=`rgba(0,0,0,${ed.overlay/100})`;c.fillRect(0,0,w,h)}
  // no decorative shapes
  const primary=thumbTheme?th.p:$('cPrimary').value,accent=thumbTheme?th.a:$('cAccent').value,text=thumbTheme?th.t:$('cText').value;
  const font=FONTS[thumbTheme?'bold':$('font').value];
  const setF=s=>c.font=font.replace('{s}',Math.round(s*u));
  c.textAlign='center';
  const title=($('payee').value.trim()||'Your Shop Name');
  const titleY=(h>w?h*.10:118*u)+(ed?ed.textY*u:0);
  c.shadowColor='rgba(0,0,0,.65)';c.shadowBlur=18*u;
  setF((title.length>18?54:68)*(ed?ed.textSize/100:1));c.fillStyle=text;c.fillText(title,w/2,titleY,w*.9);
  setF(34);c.fillStyle=accent;c.fillText($('tagline').value.trim()||'Scan & Pay · Thank You!',w/2,titleY+58*u,w*.9);
  c.shadowBlur=0;
  // QR card — always white quiet zone for scannability
  const card=Math.min(w*(ed?ed.qrSize/100:.72),h*.62),cx=(w-card)/2,cy=(h>w?h*.24:(h-card)/2+40*u)+(ed?ed.qrY/100*h:0);
  c.save();c.shadowColor=primary;c.shadowBlur=46*u;c.fillStyle='#FFFFFF';rr(c,cx,cy,card,card,44*u);c.fill();c.restore();
  const frame=thumbTheme?'glow':$('frame').value;
  // no frame rings

  try{
    const qr=qrcode(0,'H');qr.addData(upiURI());qr.make();
    const n=qr.getModuleCount(),pad=card*.075,qs=card-pad*2,cell=qs/n,style=thumbTheme?'square':$('dots').value;
    c.fillStyle='#0B0B12';
    for(let r=0;r<n;r++)for(let col=0;col<n;col++){if(!qr.isDark(r,col))continue;
      const x=cx+pad+col*cell,y=cy+pad+r*cell;
      if(style==='circle'){c.beginPath();c.arc(x+cell/2,y+cell/2,cell*.46,0,7);c.fill()}
      else if(style==='round'){rr(c,x+cell*.06,y+cell*.06,cell*.88,cell*.88,cell*.3);c.fill()}
      else if(style==='diamond'){c.beginPath();c.moveTo(x+cell/2,y);c.lineTo(x+cell,y+cell/2);c.lineTo(x+cell/2,y+cell);c.lineTo(x,y+cell/2);c.fill()}
      else c.fillRect(x,y,cell+.5,cell+.5);}
    if(logoImage&&!thumbTheme){const ls=card*.2;c.save();c.fillStyle='#fff';rr(c,w/2-ls/2,cy+card/2-ls/2,ls,ls,18*u);c.fill();c.clip();c.drawImage(logoImage,w/2-ls/2,cy+card/2-ls/2,ls,ls);c.restore()}
  }catch(e){c.fillStyle='#c00';setF(30);c.fillText('UPI ID check karo',w/2,cy+card/2)}
  c.shadowColor='rgba(0,0,0,.65)';c.shadowBlur=14*u;
  const am=parseFloat($('amount').value);
  setF(46);c.fillStyle=text;
  c.fillText(am>0?'₹ '+am.toLocaleString('en-IN'):'Any Amount',w/2,cy+card+76*u);
  setF(32);c.fillStyle=primary;c.fillText($('upi').value.trim()||'yourname@okbank',w/2,cy+card+128*u,w*.92);
  setF(28);c.fillStyle=text;c.fillText('GPay · PhonePe · Paytm · BHIM UPI',w/2,cy+card+178*u);
  if(!thumbTheme){const ph=$('phone')?$('phone').value.trim():'',ins=$('instruction')?$('instruction').value.trim():'';
    if(ins){setF(30);c.fillStyle=accent;c.fillText(ins,w/2,cy+card+222*u,w*.92)}
    if(ph){setF(30);c.fillStyle=text;c.fillText('📞 '+ph,w/2,cy+card+(ins?266:222)*u,w*.92)}}
  c.shadowBlur=0;
  if(!thumbTheme&&$('credit').checked){setF(24);c.fillStyle='rgba(255,255,255,.75)';c.fillText('Made with MonkQR · By RiTik Jha',w/2,h-30*u)}
}
function render(){drawPoster($('poster'));save()}
function save(){try{localStorage.setItem('monkqr',JSON.stringify({upi:$('upi').value,payee:$('payee').value,amount:$('amount').value,note:$('note').value,tagline:$('tagline').value,theme:theme.id}))}catch(e){}}
let filterCat='All',filterQ='';
const favs=new Set(JSON.parse(localStorage.getItem('monkqr-favs')||'[]'));
const recents=JSON.parse(localStorage.getItem('monkqr-recent')||'[]');
const TRENDING=['anime','hero','devil','cars','solarsystem','blackhole','biz-cafe','biz-salon','lightning','trippy','royal','cyber'];
function buildThemes(){
  const box=$('themes');box.innerHTML='';const bizBox=$('bizThemes');if(bizBox)bizBox.innerHTML='';
  let list=THEMES.filter(th=>th.name.toLowerCase().includes(filterQ));
  if(filterCat==='Favorites')list=list.filter(th=>favs.has(th.id));
  else if(filterCat==='Recent')list=recents.map(id=>THEMES.find(t=>t.id===id)).filter(Boolean);
  else if(filterCat==='Trending')list=TRENDING.map(id=>THEMES.find(t=>t.id===id)).filter(Boolean);
  else if(filterCat!=='All')list=list.filter(th=>th.cat===filterCat);
  const bizList=THEMES.filter(th=>th.cat==='Business'&&th.name.toLowerCase().includes(filterQ));
  if(filterCat==='All')list=list.filter(th=>th.cat!=='Business');
  if(!list.length){box.innerHTML='<p class="hint">Is category mein abhi kuch nahi — theme select karke ⭐ favorite banao.</p>';return}
  list.forEach(th=>{
    const d=document.createElement('div');d.className='theme'+(th===theme?' active':'');
    const cv=document.createElement('img');cv.src=th.img;cv.loading='lazy';cv.alt=th.name;cv.className='theme-img';
    const s=document.createElement('span');s.textContent=th.name;
    const fav=document.createElement('button');fav.className='fav';fav.textContent=favs.has(th.id)?'❤️':'🤍';fav.title='Favorite';
    fav.onclick=e=>{e.stopPropagation();favs.has(th.id)?favs.delete(th.id):favs.add(th.id);localStorage.setItem('monkqr-favs',JSON.stringify([...favs]));buildThemes()};
    d.append(cv,s,fav);d.onclick=()=>{theme=th;bgImage=null;$('cPrimary').value=th.p;$('cAccent').value=th.a;$('cText').value=th.t;
      const r=[th.id,...recents.filter(x=>x!==th.id)].slice(0,12);recents.length=0;recents.push(...r);localStorage.setItem('monkqr-recent',JSON.stringify(r));
      loadThemeImg(th,()=>{buildThemes();render()});buildThemes();render()};
    box.appendChild(d);
  });
  if(bizBox)bizList.forEach(th=>{const d=document.createElement('div');d.className='theme'+(th===theme?' active':'');
    const cv=document.createElement('img');cv.src=th.img;cv.loading='lazy';cv.alt=th.name;cv.className='theme-img';const s=document.createElement('span');s.textContent=th.name;d.append(cv,s);
    d.onclick=()=>{theme=th;bgImage=null;$('cPrimary').value=th.p;$('cAccent').value=th.a;$('cText').value=th.t;loadThemeImg(th,()=>{buildThemes();render()});buildThemes();render()};
    bizBox.appendChild(d)});
}
function loadImg(input,setter){input.onchange=()=>{const f=input.files[0];if(!f)return;const img=new Image();img.onload=()=>{setter(img);render()};img.src=URL.createObjectURL(f)}}
loadImg($('bgImg'),i=>bgImage=i);loadImg($('logoImg'),i=>logoImage=i);
['upi','payee','amount','note','tagline','phone','instruction','cPrimary','cAccent','cText','font','dots','frame','size','credit','bright','contrast','blur','overlay','qrSize','qrY','textSize','textY','grad1','grad2','useGrad','decor'].forEach(id=>$(id).addEventListener('input',render));
try{const d=JSON.parse(localStorage.getItem('monkqr')||'{}');['upi','payee','amount','note','tagline'].forEach(k=>{if(d[k])$(k).value=d[k]});const t=THEMES.find(x=>x.id===d.theme);if(t)theme=t}catch(e){}
buildThemes();render();
$('download').onclick=()=>{if(!$('upi').value.trim()){$('msg').textContent='Pehle apni UPI ID daalo bhai';$('upi').focus();return}
  drawPoster($('poster'));$('poster').toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='MonkQR-'+($('payee').value.trim()||'poster').replace(/\s+/g,'-')+'.png';a.click();$('msg').textContent='Poster download ho gaya! Print karke counter par lagao.'},'image/png')};
$('share').onclick=async()=>{drawPoster($('poster'));$('poster').toBlob(async b=>{const f=new File([b],'MonkQR-poster.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'MonkQR — By RiTik Jha'});else $('msg').textContent='Share support nahi hai, Download use karo'})};
$('print').onclick=()=>{drawPoster($('poster'));const win=window.open('');win.document.write('<img src="'+$('poster').toDataURL()+'" style="width:100%">');win.document.close();win.print()};
// matrix rain background
(function(){const cv=$('rain'),c=cv.getContext('2d');let drops=[];
function size(){cv.width=innerWidth;cv.height=innerHeight;drops=Array(Math.floor(innerWidth/26)).fill(0).map(()=>Math.random()*40)}size();addEventListener('resize',size);
const chars='{}<>/=;01$#';let last=0;
function tick(t){requestAnimationFrame(tick);if(t-last<70||document.hidden)return;last=t;c.fillStyle='rgba(5,4,10,.16)';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#00E5FF';c.font='16px monospace';
drops.forEach((y,i)=>{c.fillText(chars[Math.floor(Math.random()*chars.length)],i*26,y*22);drops[i]=y*22>cv.height&&Math.random()>.976?0:y+1})}requestAnimationFrame(tick)})();
let deferred;addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('installBtn').hidden=false});
$('installBtn').onclick=()=>{if(deferred)deferred.prompt()};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
// theme store filter chips + search
(function(){const cats=['All','Trending','Favorites','Recent','Nature','Weather','Space','Abstract','Nature Photography','Villain Devil','Automotive','Tech','Trippy','Weed Chill','Style','Energy'];const box=$('chips');
$('themeCount').textContent='· '+THEMES.length+' themes';
cats.forEach(cat=>{const b=document.createElement('button');b.className='chip'+(cat==='All'?' active':'');b.textContent={'All':'🌟 All','Trending':'🔥 Trending','Favorites':'❤️ Favorites','Recent':'🕘 Recent','Nature':'🌿 Nature','Weather':'⛈️ Weather','Space':'🪐 Space','Abstract':'💎 Abstract','Style':'🎨 Style','Energy':'⚡ Energy','Nature Photography':'🌸 Anime','Villain Devil':'😈 Villain/Devil','Automotive':'🏎️ Cars/Auto','Tech':'🤖 Tech','Trippy':'🌀 Trippy','Weed Chill':'🍃 Weed Chill'}[cat]||cat;
b.onclick=()=>{filterCat=cat;box.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));b.classList.add('active');buildThemes()};box.appendChild(b)});
$('themeSearch').addEventListener('input',e=>{filterQ=e.target.value.trim().toLowerCase();buildThemes()});})();

// ---- Pro Editor state + history + saved designs ----
function editorState(){const v=id=>$(id)?$(id).value:0;const ck=id=>$(id)?$(id).checked:false;
 return{bright:+v('bright')||100,contrast:+v('contrast')||100,blur:+v('blur')||0,overlay:+v('overlay')||0,
 qrSize:+v('qrSize')||72,qrY:+v('qrY')||0,textSize:+v('textSize')||100,textY:+v('textY')||0,
 grad1:v('grad1'),grad2:v('grad2'),useGrad:ck('useGrad'),decor:ck('decor')}}
const FIELDS=['upi','payee','amount','note','tagline','phone','instruction','cPrimary','cAccent','cText','font','dots','frame','size','bright','contrast','blur','overlay','qrSize','qrY','textSize','textY','grad1','grad2'];
function snapshot(){const o={theme:theme.id};FIELDS.forEach(f=>{if($(f))o[f]=$(f).value});o.useGrad=$('useGrad').checked;o.decor=$('decor').checked;o.credit=$('credit').checked;return o}
function applySnap(o){if(!o)return;FIELDS.forEach(f=>{if($(f)&&o[f]!==undefined)$(f).value=o[f]});
 if(o.useGrad!==undefined)$('useGrad').checked=o.useGrad;if(o.decor!==undefined)$('decor').checked=o.decor;if(o.credit!==undefined)$('credit').checked=o.credit;
 const t=THEMES.find(x=>x.id===o.theme);if(t){theme=t;loadThemeImg(t,render)}buildThemes();render()}
let hist=[snapshot()],histIdx=0,histTimer=null;
document.addEventListener('input',()=>{clearTimeout(histTimer);histTimer=setTimeout(()=>{hist=hist.slice(0,histIdx+1);hist.push(snapshot());if(hist.length>40)hist.shift();histIdx=hist.length-1},600)});
$('undoBtn').onclick=()=>{if(histIdx>0){histIdx--;applySnap(hist[histIdx])}};
$('redoBtn').onclick=()=>{if(histIdx<hist.length-1){histIdx++;applySnap(hist[histIdx])}};
$('resetDesign').onclick=()=>{['bright','contrast'].forEach(i=>$(i).value=100);$('blur').value=0;$('overlay').value=25;$('qrSize').value=72;$('qrY').value=0;$('textSize').value=100;$('textY').value=0;$('useGrad').checked=false;bgImage=null;logoImage=null;render()};
function savedList(){try{return JSON.parse(localStorage.getItem('monkqr-designs')||'[]')}catch(e){return[]}}
function renderSaved(){const box=$('savedDesigns');box.innerHTML='';savedList().forEach((d,i)=>{const b=document.createElement('button');b.className='chip';b.textContent='🎨 '+(d.payee||'Design '+(i+1));
 b.onclick=()=>applySnap(d);b.oncontextmenu=e=>{e.preventDefault();const l=savedList();l.splice(i,1);localStorage.setItem('monkqr-designs',JSON.stringify(l));renderSaved()};box.appendChild(b)})}
$('saveDesign').onclick=()=>{const l=savedList();l.unshift(snapshot());localStorage.setItem('monkqr-designs',JSON.stringify(l.slice(0,12)));renderSaved();$('msg').textContent='Design save ho gaya (long-press/right-click se delete)'};
$('dupDesign').onclick=()=>{const l=savedList();l.unshift(snapshot());localStorage.setItem('monkqr-designs',JSON.stringify(l.slice(0,12)));renderSaved();$('msg').textContent='Design duplicate save ho gaya'};
renderSaved();

// ---- Wallpaper Discovery: licensed sources + user import (Marvel/DC etc.) ----
const HEROES=['Avengers','Iron Man','Thor','Captain America','Doctor Strange','Spider-Man','Hulk','Black Panther','Scarlet Witch','Loki','Thanos','Guardians of the Galaxy','Justice League','Batman','Superman','Wonder Woman','Flash','Joker','Dark Knight','Thunderstorm','Solar System','Sports Car','Nature Photography'];
(function(){const box=$('heroChips');HEROES.forEach(h=>{const b=document.createElement('button');b.className='chip';b.textContent=h;
 b.onclick=()=>{$('discoverQ').value=h+' wallpaper';discover()};box.appendChild(b)})})();
function applyWallpaper(img,label){bgImage=img;render();$('msg').textContent=label+' — poster background set! Original resolution: '+img.naturalWidth+'×'+img.naturalHeight}
function importImageURL(url,label){const img=new Image();img.crossOrigin='anonymous';
 img.onload=()=>applyWallpaper(img,label||'Wallpaper import ho gaya');
 img.onerror=()=>{$('msg').textContent='Ye image direct import block hai (site permission nahi deti). Image download karke gallery se upload karo — quality original rahegi.'};
 img.src=url}
$('urlBtn').onclick=()=>{const u=$('urlImport').value.trim();if(u)importImageURL(u,'URL wallpaper')};
$('galleryImgs').onchange=e=>{const box=$('myGallery');[...e.target.files].forEach(f=>{const url=URL.createObjectURL(f);
 const d=document.createElement('div');d.className='theme';const im=document.createElement('img');im.src=url;im.loading='lazy';
 const s=document.createElement('span');s.textContent=f.name.slice(0,24);d.append(im,s);
 d.onclick=()=>{const img=new Image();img.onload=()=>applyWallpaper(img,'Gallery wallpaper');img.src=url};
 box.appendChild(d)})};
async function discover(){const q=$('discoverQ').value.trim();if(!q)return;const src=$('discoverSrc').value;
 const box=$('discoverResults');box.innerHTML='<p class="hint">Dhundh raha hu...</p>';
 try{let items=[];
  if(src==='openverse'){const r=await fetch('https://api.openverse.org/v1/images/?q='+encodeURIComponent(q)+'&page_size=18&license_type=all&filter_dead=false');
   const j=await r.json();items=(j.results||[]).map(x=>({thumb:x.thumbnail||x.url,full:x.url,title:x.title||q,w:x.width,h:x.height,lic:(x.license||'CC').toUpperCase()+' · '+(x.creator||'Openverse'),src:x.foreign_landing_url}))}
  else{const r=await fetch('https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent(q+' filetype:bitmap')+'&gsrnamespace=6&gsrlimit=18&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=400&format=json&origin=*');
   const j=await r.json();items=Object.values((j.query||{}).pages||{}).map(pg=>{const ii=(pg.imageinfo||[])[0]||{};return{thumb:ii.thumburl||ii.url,full:ii.url,title:pg.title.replace('File:',''),w:ii.width,h:ii.height,lic:((ii.extmetadata||{}).LicenseShortName||{}).value||'Wikimedia',src:ii.descriptionurl}}).filter(x=>x.full)}
  const minW=parseInt(($('resFilter')||{}).value||'0');const ori=($('oriFilter')||{}).value||'any';
  items=items.filter(it=>(!minW||(it.w||0)>=minW)&&(ori==='any'||!it.w||(ori==='portrait'?it.h>=it.w:it.w>=it.h)));
  box.innerHTML='';
  if(!items.length){box.innerHTML='<p class="hint">Licensed source par iske results nahi mile. Apni wallpaper gallery se upload ya URL import karo — wahi asli character wallpaper ka sahi raasta hai.</p>';return}
  items.forEach(it=>{const d=document.createElement('div');d.className='theme';
   const im=document.createElement('img');im.src=it.thumb;im.loading='lazy';im.alt=it.title;
   const s=document.createElement('span');s.textContent=(it.w?it.w+'×'+it.h+' '+(it.w>=3840?'4K':it.w>=2560?'2K':it.w>=1920?'FHD':it.w>=1280?'HD':'')+' · ':'')+it.lic;
   d.append(im,s);d.title=it.title+' | License: '+it.lic;
   d.onclick=()=>importImageURL(it.full,it.title);box.appendChild(d)});
 }catch(e){box.innerHTML='<p class="hint">Search fail hua — internet check karo, ya gallery/URL import use karo.</p>'}}
$('discoverBtn').onclick=discover;

['bright2','overlay2'].forEach(id=>{const el=$(id);if(el)el.oninput=()=>{$(id.replace('2','')).value=el.value;render()}});

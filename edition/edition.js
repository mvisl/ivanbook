import {chapters} from './chapters.js';
import {PageFlip} from './vendor/flipbook.js';
const rtl=document.documentElement.dir==='rtl';
const cover=document.querySelector('#cover');
const reading=document.querySelector('#reading');
const sheets=document.querySelector('#sheets');
const lookup=document.querySelector('#lookup');
const veil=document.querySelector('#lookup-veil');
const binding=document.querySelector('#binding');
const query=document.querySelector('#query');
const matches=document.querySelector('#matches');
const single=matchMedia('(max-width:680px), (orientation: portrait)');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const specimens=[
 {chapter:'البداية',title:'الأمان والعلاقة',label:'الفصل الأول',text:['إلا شاور ولا عطاك شي حاجة، جاوبيه بنظرة وكلمة واستناي الرد ديالو. تبعي الحاجة اللي شدات انتباهو، حتى إلا كانت غير معلقة.','خصصي وقت قصير كل نهار للعب اللي هو كيختار. خليه يقود اللعب، ووصفي شنو كيدير بلا ما تصححي كل حركة.'],quote:'تبعي الحاجة اللي شدات انتباهو.'},
 {chapter:'البداية',title:'ملي يفلت الصبر',label:'فالحياة اليومية',text:['إلا عيطتي، رجعي ليه ملي تهدني وقولي «عيطت عليك، سمح لي. المرة الجاية غادي نهضر بهدوء». الحد اللي كان ضروري باقي كاين.'],quote:'ممكن نصلحو العلاقة ونبقاو واضحين فالحدود.'},
 {chapter:'كيفاش نهضرو',title:'كلام كيبدا من نظرة',label:'اللغة',text:['فوقت اللباس ولا المشي، سمي الحاجة اللي هو كيشوف وديري وقفة. استعملي كلمات بسيطة بلا ما تحولي كل لحظة لسؤال.','كل واحد فالدار يقدر يهضر باللغة اللي مرتاح فيها. إلا خلط كلمات من لغات مختلفة، جاوبيه على المعنى وعطيه مثال طبيعي.']},
 {chapter:'كيفاش نهضرو',title:'كتاب بين جوج',label:'لقطة من النهار',image:'reading-page.jpg',painted:true,alt:'الأم والطفل كيتفرجو فكتاب',caption:'إلا شدّاتو صورة، بقاو فيها شوية.',text:['ما ضروريش تقراي كل صفحة. إلا وقف عند صورة ديال قط، علقي على القط وخليه يقلب الصفحة فوقتما بغا.']},
 {chapter:'روتين النهار',title:'ترتيب واضح ومرن',label:'النهار',text:['ثبّتي وقت الفياق والوجبات والنوم نسبيا. بيناتهم خلي اللعب والحركة والراحة على حساب نهار الطفل.','مثال: فطور، خرجة، غدا، قيلولة حسب الحاجة، لعب، عشا، سنان وقصة. إلا تبدل شي وقت، حافظي على الترتيب اللي كيعرف.']},
 {chapter:'روتين النهار',title:'مرة أخيرة',label:'من اللعب للدار',image:'last-slide.png',spot:true,alt:'الأم كتوري ولدها مرة أخيرة فالزحليقة',caption:'اتفقي معاه على آخر دورة قبل ما تمشيو.',text:['قبل ما تسالي الخرجة، قرّبي ليه وقولي «مرة أخيرة فالزحليقة، ومن بعد نمشيو». منين يسالي، تبعي اللي قلتي وعطيه دور صغير، بحال يهز القبعة ديالو.','إلا طلب دورة أخرى، قولي «باقي باغي تلعب، فهمتك. دابا غادي نمشيو». عطيه اختيار فطريقة الخروج: يمشي حداك ولا يشد يدك.','إلا بكى، نقصي الهضرة وبقاي قريبة. ما خاصوش يرضى باش تمشيو. ملي تهدأ اللحظة، قولي ليه شنو غادي تديرو من بعد: «دابا نمشيو للدار ونشربو الما».']}
];
specimens[0].extra='مثلاً، إلا شاور إيفان للطير، قولي «شفتي الطير؟» وتسناي شوية. إلا حرّك يديه، حرّكي يديك حتى نتي وقولي «طار!» وخليه هو يختار واش يكمل اللعبة.';
const pages=[];
const chapterStarts=[];
for(const [i,chapter] of chapters.entries()){
 chapterStarts.push(pages.length);
 if(i===0){pages.push(specimens[0],specimens[1]);}
 else if(i===5){pages.push(specimens[2],specimens[3]);}
 else if(i===6){pages.push(specimens[4],specimens[5]);}
 else pages.push(chapter);
}
pages.push({chapter:'المصادر',title:'المصادر',label:'المراجع',text:[],sources:[
 ['CDC · علامات النمو حسب العمر','https://www.cdc.gov/act-early/milestones/index.html'],
 ['CDC · فحص النمو والتوحد','https://www.cdc.gov/autism/hcp/diagnosis/screening.html'],
 ['WHO · الحركة والنعاس والشاشة','https://iris.who.int/bitstream/handle/10665/325147/WHO-NMH-PND-2019.4-eng.pdf'],
 ['UNICEF · التربية والتغذية','https://www.unicef.org/parenting'],
 ['CDC · الوقاية من الشرقة','https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html'],
 ['AAP · الفلوريد والعناية بالسنان','https://www.healthychildren.org/English/healthy-living/oral-health/Pages/FAQ-Fluoride-and-Children.aspx'],
 ['AAP · كرسي الطوموبيل','https://www.healthychildren.org/english/safety-prevention/on-the-go/pages/rear-facing-car-seats-for-infants-toddlers.aspx']
]});
chapterStarts.push(pages.length-1);
for(const side of (rtl?['right','left']:['left','right']))pages.push({chapter:'الخاتمة',title:side==='right'?'من عام لثلاثة':'',text:[],endpaper:side});
let index=0, engine=null;
let focusBeforeDialog=null;
const tourKey='ivanbook.tour';
let tourShown=false;
const lessons=new Map();
let delay;
function scheduleTour(at){
 clearTimeout(delay);
 if(tourShown||Number(readPref(tourKey))>=3)return;
 const show=lessons.get(at);
 if(show)delay=setTimeout(()=>{if(!lookup.open&&!reading.hidden&&!binding.classList.contains('turning'))show()},1650);
}
function readPref(key){try{return localStorage.getItem(key)}catch{return null}}
function savePref(key,value){try{localStorage.setItem(key,value)}catch{}}
function attachInterest(content,note,at){
 const paragraph=content.querySelector('p');
 if(!paragraph)return;
 const key='ivanbook.interest.'+at;
 const tools=document.createElement('div');
 tools.className='interest';tools.hidden=true;
 tools.innerHTML='<button type="button">＋ بغيت نعرف أكثر</button>';
 const plus=tools.firstElementChild;
 const votes=document.createElement('div');
 votes.className='votes';
 content.insertBefore(votes,note);
 for(const [vote,label] of [['yes','مهم عندي'],['no','ماشي مهم عندي']]){
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-label',label);
  button.dataset.vote=vote;
  button.setAttribute('aria-pressed',readPref(key)===vote);
  button.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 10h4v11H3zM7 11l5-6V2q4 0 3 5l-.5 2H20q2 0 1.5 3l-2 7q-.5 2-3 2H7Z"/></svg>';
  button.onclick=()=>{
   dismiss(3);tools.hidden=true;paragraph.setAttribute('aria-expanded','false');
   const active=button.getAttribute('aria-pressed')!=='true';
   savePref(key,active?vote:'');
   for(const option of votes.children)option.setAttribute('aria-pressed',active&&option===button);
  };
  votes.append(button);
 }
 const hint=document.createElement('div');
 hint.className='tip';
 hint.innerHTML='<span>شدّك هاد الموضوع؟ ضغطي على الفقرة، ومن بعد على ＋ باش تعرفي أكثر.</span><button type="button" aria-label="سدّي">×</button>';
 const skips=Number(readPref(tourKey)||0);
 hint.hidden=true;
 lessons.set(at,()=>{
  if(tourShown||!tools.hidden||Number(readPref(tourKey))>=3||!paragraph.getClientRects().length)return;
  tourShown=true;
  hint.hidden=false;
  paragraph.classList.add('lesson');
 });
 paragraph.onpointerenter=e=>{if(e.pointerType==='mouse')scheduleTour(at)};
 paragraph.after(hint,tools);
 function dismiss(value){
  savePref(tourKey,value);
  hint.hidden=true;paragraph.classList.remove('lesson');
 }
 hint.querySelector('button').onclick=()=>dismiss(skips+1);
 paragraph.tabIndex=0;paragraph.setAttribute('role','button');
 paragraph.setAttribute('aria-expanded','false');
 function toggle(){
  tools.hidden=!tools.hidden;
  paragraph.setAttribute('aria-expanded',!tools.hidden);
  if(!tools.hidden){hint.hidden=true;tourShown=true}
  paragraph.classList.toggle('lesson',!tools.hidden);
 }
 paragraph.onclick=()=>{if(!getSelection()?.toString())toggle()};
 paragraph.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}};
 plus.onclick=()=>{
  dismiss(3);toggle();note.open=true;
  note.scrollIntoView({block:'nearest',behavior:calm.matches?'instant':'smooth'});
 };
 note.addEventListener('toggle',()=>{if(note.open)dismiss(3)});
}
function leaf(at){
 const data=pages[at], page=document.createElement('article');
 page.className='leaf'+(data.image?' picture-leaf':'')+(data.painted?' painted-leaf':'')+(data.spot?' spot-leaf':'')+(data.plate?' plate-leaf':'');
 page.dataset.page=at;
 if(data.endpaper){
  page.classList.add('endpaper',data.endpaper);
  const close=document.createElement('button');
  close.className='end-art';
  close.setAttribute('aria-label',data.endpaper==='right'?'من عام لثلاثة · رجعي للغلاف':'رجعي للغلاف');
  close.onclick=()=>document.querySelector('#back-cover').click();
  page.append(close);
  return page;
 }
 const content=document.createElement('div');
 content.className='replica-content';
 const add=(tag,value,cls)=>{
  const element=document.createElement(tag);
  if(cls)element.className=cls;
  element.textContent=value;
  content.append(element);
  return element;
 };
 add('span',data.label,'kicker');add('h2',data.title);
 if(data.image){
  const figure=document.createElement('figure');
  figure.className='illustrated';
  const img=new Image();
  img.src=new URL(data.image,import.meta.url);img.alt=data.alt;
  const caption=document.createElement('figcaption');caption.textContent=data.caption;
  figure.append(img,caption);
  if(data.spot||data.plate)content.append(figure);else content.prepend(figure);
 }else add('i','','ornament').setAttribute('aria-hidden','true');
 for(const text of data.text)add('p',text);
 if(data.quote)add('blockquote',data.quote);
 if(data.extra){
  const note=document.createElement('details');
  note.className='extra-note';
  const summary=document.createElement('summary');
  summary.textContent='بغيت نعرف أكثر';
  const text=document.createElement('p');text.textContent=data.extra;
  note.append(summary,text);content.append(note);
  attachInterest(content,note,at);
 }
 if(data.sources)for(const [label,href] of data.sources){
  const line=document.createElement('p'),link=document.createElement('a');
  link.href=href;link.textContent=label;line.append(link);content.append(line);
 }
 const folio=add('small',String(at+1),'page-num');
 page.append(content,folio);
 page.classList.add((at%2===0)===rtl?'folio-right':'folio-left');
 return page;
}
function update(){
 scheduleTour(index);
 document.querySelector('#previous').disabled=!engine?.canTurn('prev');
 document.querySelector('#next').disabled=!engine?.canTurn('next');
 const visible=engine?.getVisiblePages()||[];
 document.querySelector('#count').textContent=visible.length?visible.map(n=>n+1).join('–'):String(index+1);
 document.querySelector('#count').setAttribute('aria-label',`الصفحة ${index+1} من ${pages.length}`);
}
const placeKey='ivanbook.place';
function resumePage(){
 const n=Number(readPref(placeKey));
 return Number.isInteger(n)&&n>0&&n<pages.length-2?n:0;
}
function labelCover(){
 const n=resumePage();
 document.querySelector('#begin-label').textContent=n?'كمّلي القراية · '+(n+1):'بداي القراية';
}
labelCover();
if(!rtl){
 document.querySelector('#previous').textContent='←';
 document.querySelector('#next').textContent='→';
 document.querySelector('.begin-arrow').textContent='→';
}
cover.addEventListener('touchmove',event=>{if(event.touches.length===1)event.preventDefault()},{passive:false});
function route(at){savePref(placeKey,at);history.replaceState(null,'',`#p${at+1}`);}
function go(at){
 engine.turnToPage(at);
 index=engine.getCurrentPageIndex();
 route(index);
 update();
}
function leafDimensions(){
 const width=Math.max(1,Math.floor(sheets.clientWidth/(single.matches?1:2)));
 return {width,height:Math.max(1,sheets.clientHeight),minWidth:single.matches?Math.max(120,Math.floor(width*.55)):220};
}
function open(at){
 cover.hidden=true;reading.hidden=false;document.body.classList.add('book-open');
 if(engine){engine.update();go(at);return;}
 engine=new PageFlip(sheets,{
  ...leafDimensions(),sizing:'responsive',maxWidth:900,minHeight:280,maxHeight:1600,
  autoSize:false,usePortrait:true,readingDirection:rtl?'rtl':'ltr',initialPage:at,drawShadow:true,
  maxShadowOpacity:.36,flippingTime:540,allowTouchScroll:false,flipOnClick:'corners',
  foldCornerOnHover:true,respectReducedMotion:true,pageBackground:'#f9f8ef'
 });
 engine.on('flip',()=>{index=engine.getCurrentPageIndex();route(index);update();});
 engine.on('changeState',()=>binding.classList.toggle('turning',engine.getState()!=='read'));
 engine.on('changeOrientation',()=>requestAnimationFrame(update));
 engine.loadFromHTML(pages.map((_,n)=>leaf(n)));
 go(at);
}
function flip(direction){
 if(!engine)return;
 if(calm.matches){if(direction>0)engine.turnToNextPage();else engine.turnToPrevPage();}
 else if(engine.getState()==='read'){
  engine.updateSettings({flippingTime:255});
  if(direction>0)engine.flipNext('bottom');else engine.flipPrev('bottom');
  engine.updateSettings({flippingTime:540});
 }
}
function showCorner(){
 if(calm.matches||readPref('ivanbook.corner'))return;
 savePref('ivanbook.corner','seen');
 const hint=document.createElement('span');
 hint.className='turn-cue';
 hint.setAttribute('aria-hidden','true');
 binding.append(hint);
 const clear=()=>{
  hint.remove();
  document.removeEventListener('pointerdown',clear,true);
  document.removeEventListener('keydown',clear,true);
 };
 document.addEventListener('pointerdown',clear,true);
 document.addEventListener('keydown',clear,true);
 hint.addEventListener('animationend',clear,{once:true});
 setTimeout(clear,1550);
}
document.querySelector('#open').onclick=()=>{open(resumePage());showCorner()};
document.querySelector('#previous').onclick=()=>flip(-1);
document.querySelector('#next').onclick=()=>flip(1);
function normalized(value){
 return value.toLocaleLowerCase().replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/[آأإ]/g,'ا').trim();
}
function excerpt(node,raw,term){
 const position=normalized(raw).indexOf(term);
 if(position<0){node.textContent=raw.slice(0,105);return;}
 const from=Math.max(0,position-25),to=Math.min(raw.length,position+term.length+66);
 if(from)node.append('… ');
 node.append(raw.slice(from,position));
 const mark=document.createElement('mark');
 mark.textContent=raw.slice(position,position+term.length);
 node.append(mark,raw.slice(position+term.length,to));
 if(to<raw.length)node.append(' …');
}
function renderLookup(filter){
 const term=normalized(query.value);
 const entries=filter?(term?pages.map((_,i)=>i).filter(i=>[pages[i].chapter,pages[i].title,...pages[i].text,pages[i].extra||''].some(x=>normalized(x).includes(term))):[]):chapterStarts;
 matches.replaceChildren();
 for(const at of entries){
  const row=document.createElement('li'),button=document.createElement('button');
  button.type='button';
  const name=document.createElement('span');
  name.textContent=filter?pages[at].title:pages[at].chapter;
  const folio=document.createElement('span');
  folio.className='lookup-page';folio.textContent=String(at+1).padStart(2,'0');
  button.append(name,folio);
  if(filter){
   const detail=document.createElement('small');
   excerpt(detail,[...pages[at].text,pages[at].extra||''].find(x=>normalized(x).includes(term))||pages[at].text[0]||pages[at].title,term);
   button.append(detail);
  }
  if(!filter&&pages[index].chapter===pages[at].chapter)button.setAttribute('aria-current','page');
  button.onclick=()=>{lookup.close();go(at);};
  row.append(button);matches.append(row);
 }
 if(term&&!entries.length){const row=document.createElement('li');row.className='no-match';row.textContent='ما لقيناش نتيجة.';matches.append(row);}
}
function showLookup(search){
 if(engine?.isAnimating())return;
 focusBeforeDialog=document.activeElement;
 query.value='';document.querySelector('#search-label').hidden=!search;
 lookup.classList.toggle('search-mode',search);
 document.querySelector('#lookup-title').textContent=search?'البحث':'الفهرس';
 renderLookup(search);
 veil.classList.toggle('search-veil',search);
 veil.hidden=false;
 sheets.inert=true;
 lookup.show();
 if(search)query.focus({preventScroll:true});
 else{
  const active=matches.querySelector('[aria-current]');
  matches.scrollTop=active?active.offsetTop-matches.offsetTop-matches.clientHeight*.38:0;
  document.querySelector('#lookup-close').focus({preventScroll:true});
 }
}
query.oninput=()=>renderLookup(true);
document.querySelector('#toc-open').onclick=()=>showLookup(false);
document.querySelector('#search-open').onclick=()=>showLookup(true);
document.querySelector('#lookup-close').onclick=()=>lookup.close();
veil.onclick=()=>lookup.close();
document.addEventListener('pointerdown',event=>{
 if(lookup.open&&!lookup.contains(event.target)&&!event.target.closest('#search-open,#toc-open'))lookup.close();
},{capture:true});
lookup.addEventListener('close',()=>{
 veil.hidden=true;sheets.inert=false;
 focusBeforeDialog?.focus({preventScroll:true});
});
document.querySelector('#back-cover').onclick=()=>{lookup.close();reading.hidden=true;labelCover();cover.hidden=false;document.body.classList.remove('book-open');history.replaceState(null,'',location.pathname);document.querySelector('#open').focus();};
document.addEventListener('keydown',event=>{
 if(lookup.open){if(event.key==='Escape')lookup.close();return;}
 if(reading.hidden)return;
 if(event.key==='ArrowLeft')flip(rtl?1:-1);
 if(event.key==='ArrowRight')flip(rtl?-1:1);
});
single.addEventListener('change',()=>{
 if(!engine||reading.hidden)return;
 engine.updateSettings(leafDimensions());
});
let resizeFrame=0;
window.addEventListener('resize',()=>{
 cancelAnimationFrame(resizeFrame);
 resizeFrame=requestAnimationFrame(()=>{if(engine&&!reading.hidden)engine.updateSettings(leafDimensions());});
});
let releaseGesture=null;
window.addEventListener('pointerdown',event=>{
 if(!engine||event.button!==0||!sheets.contains(event.target))return;
 const leaf=engine.getPageElement(engine.getCurrentPageIndex());
 const width=leaf?.getBoundingClientRect().width||sheets.clientWidth;
 const rect=sheets.getBoundingClientRect();
 const offset=event.clientX-rect.left;
 if(event.pointerType==='mouse'&&offset>width*.18&&offset<rect.width-width*.18)return;
 const corner=(offset<width*.2||offset>rect.width-width*.2)&&(event.clientY<rect.top+rect.height*.25||event.clientY>rect.bottom-rect.height*.25);
 releaseGesture={id:event.pointerId,x:event.clientX,y:event.clientY,page:engine.getCurrentPageIndex(),width,quickCorner:event.pointerType==='touch'&&corner};
},{capture:true});
window.addEventListener('pointercancel',()=>{releaseGesture=null;},{capture:true});
window.addEventListener('pointerup',event=>{
 const origin=releaseGesture;
 if(!origin||origin.id!==event.pointerId)return;
 releaseGesture=null;
 const dx=event.clientX-origin.x,dy=event.clientY-origin.y;
 if(Math.abs(dx)<origin.width*(origin.quickCorner ? .25 : .49)||Math.abs(dx)<Math.abs(dy)*.95){
  if(Math.abs(dx)>12&&engine?.getCurrentPageIndex()===origin.page)engine.cancelTurn();
  return;
 }
 const direction=(dx>0)===rtl?1:-1;
 const verify=(attempt=0)=>{
  if(!engine||reading.hidden||engine.getCurrentPageIndex()!==origin.page)return;
  if(engine.isAnimating()&&attempt<12){setTimeout(()=>verify(attempt+1),75);return;}
  if(engine.isAnimating())engine.cancelTurn();
  if(engine.getCurrentPageIndex()!==origin.page)return;
  const moved=direction>0?engine.flipNext('bottom'):engine.flipPrev('bottom');
  if(!moved){
   engine.cancelTurn();
   if(direction>0&&engine.canTurn('next'))engine.turnToNextPage();
   if(direction<0&&engine.canTurn('prev'))engine.turnToPrevPage();
  }
 };
 setTimeout(verify,160);
},{capture:true});
function followPageLink(){
 const start=/^#p(\d+)$/.exec(location.hash);
 if(start&&Number(start[1])>=1&&Number(start[1])<=pages.length)open(Number(start[1])-1);
}
window.addEventListener('hashchange',followPageLink);
followPageLink();

import {chapters} from './chapters.js';
import {PageFlip} from './vendor/flipbook.js';
import {lang,rtl,t,translate,setupLanguage} from './languages.js?v=1';
const cover=document.querySelector('#cover');
const reading=document.querySelector('#reading');
const sheets=document.querySelector('#sheets');
const lookup=document.querySelector('#lookup');
const veil=document.querySelector('#lookup-veil');
const binding=document.querySelector('#binding');
const query=document.querySelector('#query');
const matches=document.querySelector('#matches');
const single=matchMedia('(max-width:680px), (orientation: portrait), (max-height:520px)');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const specimens=[
 {chapter:'البداية',title:'الأمان والعلاقة',label:'الفصل الأول',text:['إلا شاور ولا عطاك شي حاجة، جاوبيه بنظرة وكلمة واستناي الرد ديالو. تبعي الحاجة اللي شدات انتباهو، حتى إلا كانت غير معلقة.','خصصي وقت قصير كل نهار للعب اللي هو كيختار. خليه يقود اللعب، ووصفي شنو كيدير بلا ما تصححي كل حركة.'],quote:'تبعي الحاجة اللي شدات انتباهو.'},
 {chapter:'البداية',title:'ملي يفلت الصبر',label:'فالحياة اليومية',text:['إلا عيطتي، رجعي ليه ملي تهدني وقولي «عيطت عليك، سمح لي. المرة الجاية غادي نهضر بهدوء». الحد اللي كان ضروري باقي كاين.'],quote:'ممكن نصلحو العلاقة ونبقاو واضحين فالحدود.'},
 {chapter:'كيفاش نهضرو',title:'كلام كيبدا من نظرة',label:'اللغة',text:['فوقت اللباس ولا المشي، سمي الحاجة اللي هو كيشوف وديري وقفة. استعملي كلمات بسيطة بلا ما تحولي كل لحظة لسؤال.','كل واحد فالدار يقدر يهضر باللغة اللي مرتاح فيها. إلا خلط كلمات من لغات مختلفة، جاوبيه على المعنى وعطيه مثال طبيعي.']},
 {chapter:'كيفاش نهضرو',title:'كتاب بين جوج',label:'لقطة من النهار',image:'reading-page.jpg',painted:true,alt:'الأم والطفل كيتفرجو فكتاب',caption:'إلا شدّاتو صورة، بقاو فيها شوية.',text:['ما ضروريش تقراي كل صفحة. إلا وقف عند صورة ديال قط، علقي على القط وخليه يقلب الصفحة فوقتما بغا.']},
 {chapter:'روتين النهار',title:'ترتيب واضح ومرن',label:'النهار',text:['ثبّتي وقت الفياق والوجبات والنوم نسبيا. بيناتهم خلي اللعب والحركة والراحة على حساب نهار الطفل.','مثال: فطور، خرجة، غدا، قيلولة حسب الحاجة، لعب، عشا، سنان وقصة. إلا تبدل شي وقت، حافظي على الترتيب اللي كيعرف.']},
 {chapter:'روتين النهار',title:'مرة أخيرة',label:'من اللعب للدار',image:'last-slide.png',continuation:'transition.jpg',spot:true,alt:'الأم كتوري ولدها مرة أخيرة فالزحليقة',caption:'اتفقي معاه على آخر دورة قبل ما تمشيو.',text:['قبل ما تسالي الخرجة، قرّبي ليه وقولي «مرة أخيرة فالزحليقة، ومن بعد نمشيو». منين يسالي، تبعي اللي قلتي وعطيه دور صغير، بحال يهز القبعة ديالو.','إلا طلب دورة أخرى، قولي «باقي باغي تلعب، فهمتك. دابا غادي نمشيو». عطيه اختيار فطريقة الخروج: يمشي حداك ولا يشد يدك.','إلا بكى، نقصي الهضرة وبقاي قريبة. ما خاصوش يرضى باش تمشيو. ملي تهدأ اللحظة، قولي ليه شنو غادي تديرو من بعد: «دابا نمشيو للدار ونشربو الما».']}
];
specimens[0].extra='مثلاً، إلا شاور إيفان للطير، قولي «شفتي الطير؟» وتسناي شوية. إلا حرّك يديه، حرّكي يديك حتى نتي وقولي «طار!» وخليه هو يختار واش يكمل اللعبة.';
// Artwork belongs to a chapter, independent of its translated text and printed page.
const scenes={
 c2:['movement.jpg',0,1,'خطوات فالجردة مع ماما'],
 c4:['helping.jpg',0,0,'إيفان كيجمع اللعب مع بابا'],
 c11:['daily-scenes.jpg',2,1,'إيفان وبابا كيلعبو بالكرة'],
 c12:['daily-scenes.jpg',2,0,'لعبة السلة مع بابا'],
 c16:['daily-scenes.jpg',0,0,'إيفان كيختار شنو يلبس'],
 c17:['daily-scenes.jpg',1,0,'الوداع فباب الحضانة'],
 c18:['daily-scenes.jpg',0,1,'وقت تفريش السنان']
};
const pages=[];
const chapterStarts=[];
for(const [i,chapter] of chapters.entries()){
 chapterStarts.push(pages.length);
 if(i===0){pages.push(specimens[0],specimens[1]);}
 else if(i===5){pages.push(specimens[2],specimens[3]);}
 else if(i===6){pages.push(specimens[4],specimens[5]);}
 else{
  const scene=scenes['c'+(i+1)];
  if(!scene)pages.push(chapter);
  else{
   const [image,x,y,alt]=scene;
   pages.push({...chapter,image,alt,plate:true,cell:image==='helping.jpg'?null:[x,y]});
  }
 }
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
try{await translate(pages)}catch(error){
 if(lang!=='ary'){
  const url=new URL(location.href);
  url.searchParams.set('lang','ary');
  location.replace(url);
 }
 throw error;
}
for(const side of (rtl?['right','left']:['left','right']))pages.push({chapter:t.end,title:side==='right'?t.title:'',text:[],endpaper:side});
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
function attachInterest(content,note,at,test){
 const paragraph=content.querySelector('p');
 if(!paragraph)return;
 const key='ivanbook.interest.'+content.closest('article').dataset.source;
 const tools=document.createElement('div');
 tools.className='interest';tools.hidden=true;
 tools.innerHTML='<button type="button">＋ '+t.more+'</button>';
 const plus=tools.firstElementChild;
 const votes=document.createElement('div');
 votes.className='votes';
 content.insertBefore(votes,note);
 for(const [vote,label] of [['yes',t.yes],['no',t.no]]){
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
 hint.innerHTML='<span>'+t.help+'</span><button type="button" aria-label="'+t.close+'">×</button>';
 const skips=Number(readPref(tourKey)||0);
 hint.hidden=true;
 if(!test)lessons.set(at,()=>{
  if(tourShown||!tools.hidden||Number(readPref(tourKey))>=3||!paragraph.getClientRects().length)return;
  hint.hidden=false;
  paragraph.classList.add('lesson');
  if(content.scrollHeight>content.clientHeight+1){
   hint.hidden=true;paragraph.classList.remove('lesson');return;
  }
  tourShown=true;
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
  if(!tools.hidden&&content.scrollHeight>content.clientHeight+1){
   tools.hidden=true;
   paragraph.classList.remove('lesson');
   paragraph.setAttribute('aria-expanded','false');
   dismiss(3);revealNote(at,true);
  }
 }
 paragraph.onclick=()=>{if(!getSelection()?.toString())toggle()};
 paragraph.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}};
 plus.onclick=()=>{
  dismiss(3);toggle();note.open=true;
  revealNote(at,true);
 };
 note.addEventListener('toggle',()=>{if(note.open)dismiss(3)});
}
// Source positions remain stable when paper sizes and printed folios change.
const originals=pages.map((p,id)=>({...p,id,offset:0}));
const starts=new Set(chapterStarts);
const expanded=new Set();
try{
 for(const id of JSON.parse(readPref('ivanbook.expanded')||'[]'))if(originals[id]?.extra)expanded.add(id);
}catch{}
let layoutKey='',layingOut=false,readingAnchor=null;
const positionOf=p=>({id:p.id,offset:p.offset});
function locate(pos){
 const at=pages.findLastIndex(p=>p.id===pos.id&&p.offset<=pos.offset);
 return Math.max(0,at);
}
function paginate(size){
 const stage=document.createElement('div');
 stage.className='sheets stf__parent measure';
 stage.style.cssText='position:fixed;visibility:hidden;pointer-events:none;top:0;left:0;width:'+size.width+'px;height:'+size.height+'px';
 stage.inert=true;
 document.body.append(stage);
 const result=[];
 function fits(data){
  const test=leaf(result.length,data,true);
  stage.replaceChildren(test);
  const box=test.querySelector('.replica-content');
  return box.scrollHeight<=box.clientHeight+1;
 }
 try{
  for(const source of originals){
   if(source.endpaper){
    if(!single.matches&&source.id===originals.length-2&&result.length%2){
     const last=result.at(-1);
     if(last.sources?.length>1){
      const mid=Math.ceil(last.sources.length/2),rest=last.sources.slice(mid);
      result[result.length-1]={...last,sources:last.sources.slice(0,mid)};
      result.push({...last,offset:last.offset+mid,sources:rest});
     }
    }
    result.push(source);continue
   }
   const units=source.sources||source.text;
   const field=source.sources?'sources':'text';
   const count=units.length;
   let offset=0;
   while(offset<count){
    let base=offset?{...source,offset,image:null,painted:false,spot:false,plate:false,label:t.continued+' · '+source.label}:source;
    const part=end=>({...base,[field]:units.slice(offset,end),quote:end===count?source.quote:null,extra:end===count?source.extra:null});
    let candidate=part(count);
    if(fits(candidate)){
     if(offset&&source.continuation){
      const vignette={...candidate,image:source.continuation,plate:true};
      if(fits(vignette))candidate=vignette;
     }
     result.push(candidate);break;
    }
    if(candidate.extra&&expanded.has(source.id)&&fits({...candidate,collapsed:true})){
     result.push({...candidate,collapsed:true,hasNextNote:true});
     result.push({id:source.id,offset:count,title:source.title,label:t.detail,chapter:source.chapter,text:[source.extra],supplement:true});
     break;
    }
    let end=count-1;
    while(end>offset&&!fits(part(end)))end--;
    if(end===offset){
     // A short viewport may only have space for a plate and its heading.
     if(base.image){
      result.push({...part(offset),artOnly:true});
      const rest={...candidate,image:null,painted:false,plate:false,spot:false,label:t.continued+' · '+base.label};
      base=rest;
      if(fits(rest)){result.push(rest);break}
      candidate=rest;
     }
     const compact={...candidate,compact:true};
     if(fits(compact)){result.push(compact);break}
     const first={...compact,[field]:units.slice(offset,offset+1)};
     if(offset+1<count){first.extra=null;first.quote=null}
     if(first.extra&&expanded.has(source.id)&&!fits(first)){
      result.push({...first,collapsed:true,hasNextNote:true});
      result.push({id:source.id,offset:count,title:source.title,label:t.detail,chapter:source.chapter,text:[source.extra],supplement:true});
     }else result.push(first);
     offset++;
    }else{
     result.push(part(end));
     offset=end;
    }
   }
  }
 }finally{stage.remove()}
 pages.splice(0,pages.length,...result);
 chapterStarts.splice(0,chapterStarts.length,...pages.flatMap((p,i)=>starts.has(p.id)&&pages[i-1]?.id!==p.id?[i]:[]));
 lessons.clear();
}
function reflow(pos=readingAnchor||positionOf(pages[index]),force=false){
 if(!engine||reading.hidden||layingOut)return;
 const size=leafDimensions(),key=[size.width,size.height,single.matches].join('/');
 if(!force&&layoutKey===key)return;
 layingOut=true;
 try{
  engine.cancelTurn();
  engine.updateSettings(size);
  paginate(size);
  engine.updateFromHtml(pages.map((_,n)=>leaf(n)));
  layoutKey=key;
 }finally{layingOut=false}
 go(locate(pos));
 readingAnchor=pos;savePref(placeKey+'.anchor',JSON.stringify(pos));
 if(lookup.open)renderLookup(lookup.classList.contains('search-mode'));
}
function revealNote(at,show){
 const p=pages[at];
 if(show)expanded.add(p.id);else expanded.delete(p.id);
 savePref('ivanbook.expanded',JSON.stringify([...expanded]));
 reflow({id:p.id,offset:show?originals[p.id].text.length:p.offset},true);
}
function leaf(at,data=pages[at],test=false){
 const page=document.createElement('article');
 page.className='leaf'+(data.image?' picture-leaf':'')+(data.painted?' painted-leaf':'')+(data.spot?' spot-leaf':'')+(data.plate?' plate-leaf':'');
 page.dataset.page=at;
 page.dataset.source=data.id;
 page.dataset.offset=data.offset;
 if(data.supplement)page.classList.add('supplement');
 if(data.id%2)page.classList.add('art-below');
 if(data.compact)page.classList.add('compact');
 if(data.endpaper){
  page.classList.add('endpaper',data.endpaper);
  const close=document.createElement('button');
  close.className='end-art';
  close.setAttribute('aria-label',data.endpaper==='right'?t.title+' · '+t.back:t.back);
  if(data.endpaper==='right'&&lang!=='ary'){
   const title=document.createElement('span');
   title.textContent=t.title;
   close.append(title);
  }
  close.onclick=()=>document.querySelector('#back-cover').click();
  page.append(close);
  return page;
 }
 const content=document.createElement('div');
 content.className='replica-content';
 page.append(content);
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
  const img=data.cell?document.createElement('span'):new Image();
  const url=new URL(data.image,import.meta.url);
  if(data.cell){
   img.className='scene';
   img.setAttribute('role','img');img.setAttribute('aria-label',data.alt);
   img.style.backgroundImage='url("'+url.href+'")';
   img.style.backgroundPosition=(data.cell[0]*50)+'% '+(data.cell[1]*100)+'%';
  }else{img.src=url;img.alt=data.alt}
  if(data.plate&&data.id%3===0)page.classList.add('marginal');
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
  summary.textContent=t.more;
  const text=document.createElement('p');text.textContent=data.extra;
  note.append(summary,text);content.append(note);
  attachInterest(content,note,at,test);
  if(expanded.has(data.id)&&!data.collapsed)note.open=true;
  if(!test)summary.onclick=e=>{e.preventDefault();savePref(tourKey,3);revealNote(at,!note.open)};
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
 document.querySelector('#count').setAttribute('aria-label',`${t.page} ${index+1} ${t.of} ${pages.length}`);
}
const placeKey='ivanbook.place';
function resumePage(){
 const n=Number(readPref(placeKey));
 return Number.isInteger(n)&&n>0&&n<200?n:0;
}
function labelCover(){
 const n=resumePage();
 document.querySelector('#begin-label').textContent=n?t.resume:t.start;
}
document.querySelector('.book-spine span').textContent=t.title;
setupLanguage(()=>reading.hidden?null:readingAnchor);
labelCover();
if(!rtl){
 document.querySelector('#previous').textContent='←';
 document.querySelector('#next').textContent='→';
 document.querySelector('.begin-arrow').textContent='→';
}
cover.addEventListener('touchmove',event=>{if(event.touches.length===1)event.preventDefault()},{passive:false});
function route(at){
 if(layingOut||!pages[at])return;
 readingAnchor=positionOf(pages[at]);
 savePref(placeKey,at);savePref(placeKey+'.anchor',JSON.stringify(readingAnchor));history.replaceState(null,'',`#p${at+1}`);}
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
function open(at,resuming=false,anchor=null){
 cover.hidden=true;reading.hidden=false;document.body.classList.add('book-open');
 let pos=anchor;
 if(resuming&&at>0)try{pos=JSON.parse(readPref(placeKey+'.anchor'))}catch{}
 if(engine){engine.update();reflow();go(pos?locate(pos):Math.min(at,pages.length-1));return}
 const size=leafDimensions();
 paginate(size);
 layoutKey=[size.width,size.height,single.matches].join('/');
 at=pos?locate(pos):Math.min(at,pages.length-1);
 engine=new PageFlip(sheets,{
  ...leafDimensions(),sizing:'responsive',maxWidth:900,minHeight:280,maxHeight:1600,
  autoSize:false,usePortrait:true,readingDirection:rtl?'rtl':'ltr',initialPage:at,drawShadow:true,
  maxShadowOpacity:.36,flippingTime:540,allowTouchScroll:false,flipOnClick:'corners',
  foldCornerOnHover:true,respectReducedMotion:true,pageBackground:'#f9f8ef'
 });
 engine.on('flip',()=>{
  const dim=leafDimensions();
  if(layingOut||layoutKey!==[dim.width,dim.height,single.matches].join('/'))return;
  index=engine.getCurrentPageIndex();route(index);update();});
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
document.querySelector('#open').onclick=()=>{open(resumePage(),true);showCorner()};
document.querySelector('#previous').onclick=()=>flip(-1);
document.querySelector('#next').onclick=()=>flip(1);
function normalized(value){
 return value.toLocaleLowerCase().replace(/[’‘]/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/[آأإ]/g,'ا').trim();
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
 const entries=filter?(term?pages.map((_,i)=>i).filter(i=>[pages[i].chapter,pages[i].title,...pages[i].text,pages[i].hasNextNote?'':pages[i].extra||''].some(x=>normalized(x).includes(term))):[]):chapterStarts;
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
  button.onclick=()=>{
   lookup.close();
   if(filter&&term&&normalized(pages[at].extra||'').includes(term))revealNote(at,true);
   else go(at);
  };
  row.append(button);matches.append(row);
 }
 if(term&&!entries.length){const row=document.createElement('li');row.className='no-match';row.textContent=t.empty;matches.append(row);}
}
function showLookup(search){
 if(engine?.isAnimating())return;
 focusBeforeDialog=document.activeElement;
 query.value='';document.querySelector('#search-label').hidden=!search;
 lookup.classList.toggle('search-mode',search);
 document.querySelector('#lookup-title').textContent=search?t.search:t.toc;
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
document.querySelector('#back-cover').onclick=()=>{lookup.close();reading.hidden=true;labelCover();cover.hidden=false;document.body.classList.remove('book-open');history.replaceState(null,'',location.pathname+location.search);document.querySelector('#open').focus();};
document.addEventListener('keydown',event=>{
 if(event.target.tagName==='SELECT')return;
 if(lookup.open){if(event.key==='Escape')lookup.close();return;}
 if(reading.hidden)return;
 if(event.key==='ArrowLeft')flip(rtl?1:-1);
 if(event.key==='ArrowRight')flip(rtl?-1:1);
});
let resizeFrame=0;
function resizeBook(){
 cancelAnimationFrame(resizeFrame);
 resizeFrame=requestAnimationFrame(()=>reflow());
}
single.addEventListener('change',resizeBook);
window.addEventListener('resize',resizeBook);
new ResizeObserver(resizeBook).observe(sheets);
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
 const saved=/^#s(\d+)\.(\d+)$/.exec(location.hash);
 if(saved&&originals[+saved[1]])return open(0,false,{id:+saved[1],offset:+saved[2]});
 const start=/^#p(\d+)$/.exec(location.hash);
 if(start&&Number(start[1])>=1&&Number(start[1])<200)open(Number(start[1])-1);
}
window.addEventListener('hashchange',followPageLink);
const fontReady=document.fonts.load('22px Amiri').catch(()=>{});
const artReady=Promise.allSettled([...new Set(originals.flatMap(p=>[p.image,p.continuation]).filter(Boolean))].map(path=>{
 const image=new Image();image.src=new URL(path,import.meta.url);return image.decode();
}));
fontReady.then(()=>{
 if(engine)reflow(undefined,true);
 else followPageLink();
});
artReady.then(()=>{if(engine)reflow(undefined,true)});

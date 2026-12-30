const cover=document.querySelector('#cover');
const reading=document.querySelector('#reading');
const sheets=document.querySelector('#sheets');
const curl=document.querySelector('#curl');
const binding=document.querySelector('#binding');
const lookup=document.querySelector('#lookup');
const query=document.querySelector('#query');
const matches=document.querySelector('#matches');
const narrow=matchMedia('(max-width:680px), (orientation: portrait)');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const pages=[
 {chapter:'البداية',title:'الأمان والعلاقة',label:'الفصل الأول',text:['إلا شاور ولا عطاك شي حاجة، جاوبيه بنظرة وكلمة واستناي الرد ديالو. تبعي الحاجة اللي شدات انتباهو، حتى إلا كانت غير معلقة.','خصصي وقت قصير كل نهار للعب اللي هو كيختار. خليه يقود اللعب، ووصفي شنو كيدير بلا ما تصححي كل حركة.'],quote:'تبعي الحاجة اللي شدات انتباهو.'},
 {chapter:'البداية',title:'ملي يفلت الصبر',label:'فالحياة اليومية',text:['إلا عيطتي، رجعي ليه ملي تهدني وقولي «عيطت عليك، سمح لي. المرة الجاية غادي نهضر بهدوء». الحد اللي كان ضروري باقي كاين.'],quote:'ممكن نصلحو العلاقة ونبقاو واضحين فالحدود.'},
 {chapter:'كيفاش نهضرو',title:'كلام كيبدا من نظرة',label:'اللغة',text:['فوقت اللباس ولا المشي، سمي الحاجة اللي هو كيشوف وديري وقفة. استعملي كلمات بسيطة بلا ما تحولي كل لحظة لسؤال.','كل واحد فالدار يقدر يهضر باللغة اللي مرتاح فيها. إلا خلط كلمات من لغات مختلفة، جاوبيه على المعنى وعطيه مثال طبيعي.']},
 {chapter:'كيفاش نهضرو',title:'كتاب بين جوج',label:'لقطة من النهار',image:'reading.jpg',alt:'الأم والطفل كيتفرجو فكتاب',caption:'إلا شدّاتو صورة، بقاو فيها شوية.',text:['ما ضروريش تقراي كل صفحة. إلا وقف عند صورة ديال قط، علقي على القط وخليه يقلب الصفحة فوقتما بغا.']},
 {chapter:'روتين النهار',title:'ترتيب واضح ومرن',label:'النهار',text:['ثبّتي وقت الفياق والوجبات والنوم نسبيا. بيناتهم خلي اللعب والحركة والراحة على حساب نهار الطفل.','مثال: فطور، خرجة، غدا، قيلولة حسب الحاجة، لعب، عشا، سنان وقصة. إلا تبدل شي وقت، حافظي على الترتيب اللي كيعرف.']},
 {chapter:'روتين النهار',title:'مرة أخيرة',label:'من اللعب للدار',image:'transition.jpg',alt:'الأم كتوري ولدها مرة أخيرة فالزحليقة',caption:'اتفقي معاه على آخر دورة قبل ما تمشيو.',text:['قبل تبديل النشاط قولي «مرة أخيرة فالزحليقة، ومن بعد نمشيو». عطيه دور صغير، بحال يهز القبعة ديالو.']}
];
const chapterStarts=[0,2,4];
let index=0, drag=null, turn=null, raf=0;
let focusBeforeDialog=null;
const step=()=>narrow.matches?1:2;
function leaf(at){
 const data=pages[at], page=document.createElement('article');
 page.className='leaf'+(data.image?' picture-leaf':'');
 page.dataset.page=at;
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
  img.src=data.image;img.alt=data.alt;
  const caption=document.createElement('figcaption');caption.textContent=data.caption;
  figure.append(img,caption);content.prepend(figure);
 }else add('i','','ornament').setAttribute('aria-hidden','true');
 for(const text of data.text)add('p',text);
 if(data.quote)add('blockquote',data.quote);
 add('small',String(at+1).padStart(2,'0'),'page-num');
 page.append(content);
 return page;
}
function show(at){
 sheets.replaceChildren(...Array.from({length:Math.min(step(),pages.length-at)},(_,i)=>leaf(at+i)));
}
function update(){
 document.querySelector('#previous').disabled=index===0;
 document.querySelector('#next').disabled=index+step()>=pages.length;
 document.querySelector('#count').textContent=narrow.matches?String(index+1):`${index+1}–${Math.min(index+2,pages.length)}`;
 document.querySelector('#count').setAttribute('aria-label',`الصفحة ${index+1} من ${pages.length}`);
}
function route(at){
 history.replaceState(null,'',`#p${at+1}`);
}
function go(at){
 index=narrow.matches?at:Math.floor(at/2)*2;
 show(index);update();route(index);
}
function open(at){
 cover.hidden=true;reading.hidden=false;document.body.classList.add('book-open');go(at);
}
function prepare(direction){
 const to=index+direction*step();
 if(turn||to<0||to>=pages.length||calm.matches)return false;
 const outgoing=[...sheets.children];
 const origin=sheets.getBoundingClientRect();
 const page=outgoing[narrow.matches?0:direction>0?1:0];
 const rect=page.getBoundingClientRect();
 const width=rect.width,height=rect.height,fromX=rect.left-origin.left;
 const stripCount=12, stripWidth=width/stripCount;
 const strips=[];
 for(let i=0;i<stripCount;i++){
  const strip=document.createElement('div');
  strip.className='curl-strip';
  strip.style.width=`${stripWidth+2}px`;
  const copy=page.cloneNode(true);
  copy.style.width=`${width}px`;copy.style.height=`${height}px`;
  copy.style.left=`${-i*stripWidth}px`;
  copy.firstElementChild.style.transform=`translateY(${-page.scrollTop}px)`;
  strip.append(copy);
  strips.push(strip);
 }
 curl.replaceChildren(...strips);curl.hidden=false;
 turn={direction,to,outgoing,fromX,width,stripCount,stripWidth,strips,progress:0};
 show(to);
 draw(0);
 return true;
}
function draw(progress){
 if(!turn)return;
 turn.progress=progress;
 const {direction,fromX,width,stripCount,stripWidth,strips}=turn;
 
 let cursor=direction>0?fromX+width*progress*.72:fromX+width-width*progress*.72;
 for(let k=0;k<stripCount;k++){
  const n=direction>0?k:stripCount-1-k;
  const portion=k/(stripCount-1);
  const angle=progress*(1.12+portion*1.9);
  const projected=Math.max(.06,Math.cos(angle));
  const strip=strips[n];
  const dx=direction>0?cursor:cursor-stripWidth*projected;
  strip.style.left=`${dx}px`;
  strip.style.transform=`rotateY(${direction*-angle}rad)`;
  strip.style.zIndex=String(stripCount-k);
  strip.style.setProperty('--shade',String(Math.sin(angle)*.39));
  strip.style.visibility=angle>1.57?'hidden':'visible';
  cursor+=direction*stripWidth*projected;
 }
}
function settle(complete){
 if(!turn)return;
 const from=turn.progress,to=complete?1:0, started=performance.now();
 const duration=complete?570:280;
 function frame(now){
  const raw=Math.min(1,(now-started)/duration), eased=1-Math.pow(1-raw,3);
  draw(from+(to-from)*eased);
  if(raw<1){raf=requestAnimationFrame(frame);return;}
  if(complete){index=turn.to;route(index);update();}
  else sheets.replaceChildren(...turn.outgoing);
  turn=null;curl.hidden=true;curl.replaceChildren();
 }
 cancelAnimationFrame(raf);
 raf=requestAnimationFrame(frame);
}
function flip(direction){
 if(turn)return;
 if(prepare(direction))settle(true);
 else if(calm.matches&&index+direction*step()>=0&&index+direction*step()<pages.length)go(index+direction*step());
}
document.querySelector('#open').onclick=()=>open(0);
document.querySelector('#previous').onclick=()=>flip(-1);
document.querySelector('#next').onclick=()=>flip(1);
binding.addEventListener('pointerdown',event=>{
 if(turn||event.button!==0||event.target.closest('a,button'))return;
 if(event.pointerType==='mouse'){
  const rect=binding.getBoundingClientRect(), x=event.clientX-rect.left;
  if(x>Math.min(92,rect.width*.16)&&x<rect.width-Math.min(92,rect.width*.16))return;
 }
 drag={id:event.pointerId,x:event.clientX,y:event.clientY,at:performance.now()};
 if(event.pointerType==='mouse'){
  binding.classList.add('mouse-turn');
  event.preventDefault();
  binding.setPointerCapture(event.pointerId);
 }
});
binding.addEventListener('pointermove',event=>{
 if(!drag||drag.id!==event.pointerId)return;
 const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
 if(!turn&&Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)*1.6){
  if(prepare(dx>0?1:-1))binding.setPointerCapture(event.pointerId);
 }
 if(turn)draw(Math.max(0,Math.min(.87,dx*turn.direction/(turn.width*.78))));
});
binding.addEventListener('pointerup',event=>{
 if(!drag||drag.id!==event.pointerId)return;
 const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
 const quick=performance.now()-drag.at<430;
 drag=null;
 binding.classList.remove('mouse-turn');
 if(turn){settle(turn.progress>.3||(quick&&Math.abs(dx)>55&&dx*turn.direction>0));return;}
 if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6){flip(dx>0?1:-1);return;}
 if(Math.abs(dx)>8||Math.abs(dy)>8||getSelection()?.toString())return;
 const rect=binding.getBoundingClientRect(), x=event.clientX-rect.left;
 if(x<rect.width*.095)flip(1);
 else if(x>rect.width*.905)flip(-1);
});
binding.addEventListener('pointercancel',()=>{drag=null;binding.classList.remove('mouse-turn');if(turn)settle(false);});
narrow.addEventListener('change',()=>{
 if(reading.hidden)return;
 cancelAnimationFrame(raf);turn=null;drag=null;curl.hidden=true;curl.replaceChildren();go(index);
});
function renderLookup(filter){
 const term=query.value.trim();
 const entries=filter&&term?pages.map((_,i)=>i).filter(i=>[pages[i].chapter,pages[i].title,...pages[i].text].join(' ').includes(term)):chapterStarts;
 matches.replaceChildren();
 for(const at of entries){
  const row=document.createElement('li'),button=document.createElement('button');
  button.textContent=filter&&term?pages[at].title:pages[at].chapter;
  if(pages[index].chapter===pages[at].chapter)button.setAttribute('aria-current','page');
  button.onclick=()=>{lookup.close();go(at);};
  row.append(button);matches.append(row);
 }
 if(!entries.length){const row=document.createElement('li');row.textContent='ما لقيناش نتيجة.';matches.append(row);}
}
function showLookup(search){
 if(turn)return;
 focusBeforeDialog=document.activeElement;
 query.value='';document.querySelector('#search-label').hidden=!search;
 document.querySelector('#lookup-title').textContent=search?'البحث':'الفهرس';
 renderLookup(search);lookup.showModal();
 if(search)query.focus({preventScroll:true});
}
query.oninput=()=>renderLookup(true);
document.querySelector('#toc-open').onclick=()=>showLookup(false);
document.querySelector('#search-open').onclick=()=>showLookup(true);
document.querySelector('#lookup-close').onclick=()=>lookup.close();
lookup.addEventListener('click',event=>{if(event.target===lookup)lookup.close();});
lookup.addEventListener('close',()=>focusBeforeDialog?.focus({preventScroll:true}));
document.querySelector('#back-cover').onclick=()=>{lookup.close();reading.hidden=true;cover.hidden=false;document.body.classList.remove('book-open');history.replaceState(null,'',location.pathname);document.querySelector('#open').focus();};
document.addEventListener('keydown',event=>{
 if(reading.hidden||lookup.open)return;
 if(event.key==='ArrowLeft')flip(1);
 if(event.key==='ArrowRight')flip(-1);
});
const start=/^#p([1-6])$/.exec(location.hash);
if(start)open(Number(start[1])-1);

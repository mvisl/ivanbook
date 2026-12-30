import {PageFlip} from './vendor/flipbook.js';
const cover=document.querySelector('#cover');
const reading=document.querySelector('#reading');
const sheets=document.querySelector('#sheets');
const lookup=document.querySelector('#lookup');
const query=document.querySelector('#query');
const matches=document.querySelector('#matches');
const single=matchMedia('(max-width:680px), (orientation: portrait)');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const pages=[
 {chapter:'البداية',title:'الأمان والعلاقة',label:'الفصل الأول',text:['إلا شاور ولا عطاك شي حاجة، جاوبيه بنظرة وكلمة واستناي الرد ديالو. تبعي الحاجة اللي شدات انتباهو، حتى إلا كانت غير معلقة.','خصصي وقت قصير كل نهار للعب اللي هو كيختار. خليه يقود اللعب، ووصفي شنو كيدير بلا ما تصححي كل حركة.'],quote:'تبعي الحاجة اللي شدات انتباهو.'},
 {chapter:'البداية',title:'ملي يفلت الصبر',label:'فالحياة اليومية',text:['إلا عيطتي، رجعي ليه ملي تهدني وقولي «عيطت عليك، سمح لي. المرة الجاية غادي نهضر بهدوء». الحد اللي كان ضروري باقي كاين.'],quote:'ممكن نصلحو العلاقة ونبقاو واضحين فالحدود.'},
 {chapter:'كيفاش نهضرو',title:'كلام كيبدا من نظرة',label:'اللغة',text:['فوقت اللباس ولا المشي، سمي الحاجة اللي هو كيشوف وديري وقفة. استعملي كلمات بسيطة بلا ما تحولي كل لحظة لسؤال.','كل واحد فالدار يقدر يهضر باللغة اللي مرتاح فيها. إلا خلط كلمات من لغات مختلفة، جاوبيه على المعنى وعطيه مثال طبيعي.']},
 {chapter:'كيفاش نهضرو',title:'كتاب بين جوج',label:'لقطة من النهار',image:'reading-page.jpg',painted:true,alt:'الأم والطفل كيتفرجو فكتاب',caption:'إلا شدّاتو صورة، بقاو فيها شوية.',text:['ما ضروريش تقراي كل صفحة. إلا وقف عند صورة ديال قط، علقي على القط وخليه يقلب الصفحة فوقتما بغا.']},
 {chapter:'روتين النهار',title:'ترتيب واضح ومرن',label:'النهار',text:['ثبّتي وقت الفياق والوجبات والنوم نسبيا. بيناتهم خلي اللعب والحركة والراحة على حساب نهار الطفل.','مثال: فطور، خرجة، غدا، قيلولة حسب الحاجة، لعب، عشا، سنان وقصة. إلا تبدل شي وقت، حافظي على الترتيب اللي كيعرف.']},
 {chapter:'روتين النهار',title:'مرة أخيرة',label:'من اللعب للدار',image:'last-slide.png',spot:true,alt:'الأم كتوري ولدها مرة أخيرة فالزحليقة',caption:'اتفقي معاه على آخر دورة قبل ما تمشيو.',text:['قبل تبديل النشاط قولي «مرة أخيرة فالزحليقة، ومن بعد نمشيو». عطيه دور صغير، بحال يهز القبعة ديالو.']}
];
const chapterStarts=[0,2,4];
let index=0, engine=null;
let focusBeforeDialog=null;
function leaf(at){
 const data=pages[at], page=document.createElement('article');
 page.className='leaf'+(data.image?' picture-leaf':'')+(data.painted?' painted-leaf':'')+(data.spot?' spot-leaf':'');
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
  figure.append(img,caption);
  if(data.spot)content.append(figure);else content.prepend(figure);
 }else add('i','','ornament').setAttribute('aria-hidden','true');
 for(const text of data.text)add('p',text);
 if(data.quote)add('blockquote',data.quote);
 add('small',String(at+1).padStart(2,'0'),'page-num');
 page.append(content);
 return page;
}
function update(){
 document.querySelector('#previous').disabled=!engine?.canTurn('prev');
 document.querySelector('#next').disabled=!engine?.canTurn('next');
 const visible=engine?.getVisiblePages()||[];
 document.querySelector('#count').textContent=visible.length?visible.map(n=>n+1).join('–'):String(index+1);
 document.querySelector('#count').setAttribute('aria-label',`الصفحة ${index+1} من ${pages.length}`);
}
function route(at){history.replaceState(null,'',`#p${at+1}`);}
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
  autoSize:false,usePortrait:true,readingDirection:'rtl',initialPage:at,drawShadow:true,
  maxShadowOpacity:.55,flippingTime:540,allowTouchScroll:false,flipOnClick:'corners',
  foldCornerOnHover:true,respectReducedMotion:true,pageBackground:'#f9f8ef'
 });
 engine.on('flip',()=>{index=engine.getCurrentPageIndex();route(index);update();});
 engine.on('changeOrientation',()=>requestAnimationFrame(update));
 engine.loadFromHTML(pages.map((_,n)=>leaf(n)));
 go(at);
}
function flip(direction){
 if(!engine)return;
 if(calm.matches){if(direction>0)engine.turnToNextPage();else engine.turnToPrevPage();}
 else if(direction>0)engine.flipNext('bottom');else engine.flipPrev('bottom');
}
document.querySelector('#open').onclick=()=>open(0);
document.querySelector('#previous').onclick=()=>flip(-1);
document.querySelector('#next').onclick=()=>flip(1);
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
 if(engine?.isAnimating())return;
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
single.addEventListener('change',()=>{
 if(!engine||reading.hidden)return;
 engine.updateSettings(leafDimensions());
});
let resizeFrame=0;
window.addEventListener('resize',()=>{
 cancelAnimationFrame(resizeFrame);
 resizeFrame=requestAnimationFrame(()=>{if(engine&&!reading.hidden)engine.updateSettings(leafDimensions());});
});
let touchOrigin=null;
sheets.addEventListener('touchstart',event=>{
 if(event.touches.length!==1||!engine)return;
 const touch=event.touches[0];
 touchOrigin={x:touch.clientX,y:touch.clientY,index:engine.getCurrentPageIndex()};
},{passive:true});
sheets.addEventListener('touchcancel',()=>{touchOrigin=null;},{passive:true});
sheets.addEventListener('touchend',event=>{
 const origin=touchOrigin;touchOrigin=null;
 const point=event.changedTouches[0];
 if(!origin||!point)return;
 const dx=point.clientX-origin.x,dy=point.clientY-origin.y;
 if(Math.abs(dx)<100||Math.abs(dx)<Math.abs(dy)*1.4)return;
 setTimeout(()=>{
  if(!engine||engine.isAnimating()||engine.getCurrentPageIndex()!==origin.index)return;
  flip(dx>0?1:-1);
 },650);
},{passive:true});
const start=/^#p([1-6])$/.exec(location.hash);
if(start)open(Number(start[1])-1);

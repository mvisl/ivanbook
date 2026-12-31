const languages={
 ary:['🇲🇦','الدارجة المغربية'],
 ar:['🌙','العربية الفصحى'],
 en:['🇬🇧','English'],
 fr:['🇫🇷','Français'],
 ru:['🇷🇺','Русский']
};
const strings={
 ary:['من عام لثلاثة','دليل صغير للحياة اليومية مع الطفل','بداي القراية','كمّلي القراية','الفهرس','البحث','قلّبي فالفصول','رجعي للغلاف','سدّي','بغيت نعرف أكثر','مهم عندي','ماشي مهم عندي','شدّك هاد الموضوع؟ ضغطي على الفقرة، ومن بعد على ＋ باش تعرفي أكثر.','تتمة','المزيد','المصادر','الخاتمة','ما لقيناش نتيجة.','الصفحة السابقة','الصفحة التالية','الصفحة','من','اللغة'],
 ar:['من عام إلى ثلاثة أعوام','دليل صغير للحياة اليومية مع الطفل','ابدئي القراءة','تابعي القراءة','الفهرس','البحث','ابحثي في الفصول','العودة إلى الغلاف','إغلاق','اعرفي المزيد','يهمّني','لا يهمّني','أثار الموضوع اهتمامك؟ اضغطي على الفقرة ثم على ＋ لمعرفة المزيد.','تابع','المزيد','المراجع','الخاتمة','لم نعثر على نتائج.','الصفحة السابقة','الصفحة التالية','صفحة','من','اللغة'],
 en:['From One to Three','A little guide to everyday life with a toddler','Start reading','Continue','Contents','Search','Search the book','Back to cover','Close','Read more','Helpful','Not helpful','Curious? Tap the paragraph, then ＋ to read more.','Continued','More','Sources','Endpapers','No matches found.','Previous page','Next page','Page','of','Language'],
 fr:['D’un à trois ans','Petit guide du quotidien avec un tout-petit','Commencer','Reprendre','Sommaire','Recherche','Rechercher dans le livre','Retour à la couverture','Fermer','En savoir plus','Utile','Peu utile','Envie d’en savoir plus ? Touchez le paragraphe, puis le signe ＋.','Suite','Pour aller plus loin','Sources','Fin du livre','Aucun résultat.','Page précédente','Page suivante','Page','sur','Langue'],
 ru:['От года до трёх','Маленький путеводитель по жизни с малышом','Начать читать','Продолжить','Оглавление','Поиск','Поиск по книге','К обложке','Закрыть','Узнать больше','Полезно','Не пригодилось','Интересно? Коснись абзаца, а затем нажми ＋, чтобы узнать больше.','Продолжение','Подробнее','Источники','Форзац','Ничего не найдено.','Предыдущая страница','Следующая страница','Страница','из','Язык']
};
const references={
 en:['Developmental milestones','Developmental and autism screening','Movement, sleep and screens','Parenting and nutrition','Choking prevention','Fluoride and dental care','Car seats'],
 fr:['Étapes du développement','Dépistage des troubles du développement et de l’autisme','Activité, sommeil et écrans','Parentalité et alimentation','Prévention de l’étouffement','Fluor et soins dentaires','Sièges auto'],
 ru:['Этапы развития','Скрининг развития и аутизма','Движение, сон и экраны','Воспитание и питание','Профилактика удушья во время еды','Фтор и уход за зубами','Автокресла'],
 ar:['مراحل النمو','فحوص النمو والتوحد','الحركة والنوم والشاشات','التربية والتغذية','الوقاية من الاختناق','الفلورايد والعناية بالأسنان','مقاعد السيارة']
};
const requested=new URL(location.href).searchParams.get('lang');
let saved;
try{saved=localStorage.getItem('ivanbook.language')}catch{}
export const lang=[requested,saved,'ary'].find(l=>Object.hasOwn(languages,l));
export const rtl=['ary','ar'].includes(lang);
const names='title subtitle start resume toc search placeholder back close more yes no help continued detail sources end empty prev next page of language'.split(' ');
export const t=Object.fromEntries(names.map((key,i)=>[key,strings[lang][i]]));
const root=document.documentElement;
root.lang=lang;root.dir=rtl?'rtl':'ltr';
document.title=t.title;
const el=s=>document.querySelector(s);
export async function translate(pages){
 if(lang!=='ary'){
  const response=await fetch(new URL('./'+lang+'.json?v=1',import.meta.url));
  if(!response.ok)throw Error('Missing edition '+lang);
  const data=await response.json();
  if(data.length!==pages.length-1)throw Error('Incomplete edition');
  data.forEach(([chapter,title,label,text,extra,quote,alt,caption],i)=>{
   Object.assign(pages[i],{chapter,title,label,text,extra,quote,alt,caption});
  });
  const last=pages.at(-1);
  last.chapter=last.label=last.title=t.sources;
  last.sources.forEach((link,i)=>link[0]=link[0].split(' · ')[0]+' · '+references[lang][i]);
 }
}
export function setupLanguage(position){
 for(const [id,label] of Object.entries({reading:t.title,previous:t.prev,next:t.next,'lookup-close':t.close,'toc-open':t.toc,'search-open':t.search,query:t.placeholder}))el('#'+id).setAttribute('aria-label',label);
 el('#query').placeholder=t.placeholder;
 el('#back-cover').textContent=t.back;
 el('#lookup-title').textContent=t.toc;
 el('.jacket-art').setAttribute('aria-label',t.title+' · '+t.subtitle);
 if(lang!=='ary'){
  const title=document.createElement('div');title.className='lettering';
  const heading=document.createElement('strong');heading.textContent=t.title;
  const subtitle=document.createElement('span');subtitle.textContent=t.subtitle;
  title.append(heading,subtitle);el('.jacket-art').before(title);
 }
 for(const parent of [el('#cover'),el('.dialog-head')]){
  const badge=document.createElement('label');badge.className='language';
  const icon=document.createElement('span');icon.textContent=languages[lang][0];icon.ariaHidden='true';
  const select=document.createElement('select');select.setAttribute('aria-label',t.language);
  for(const [code,[flag,name]] of Object.entries(languages))select.add(new Option(flag+' '+name,code));
  select.value=lang;
  select.onchange=()=>{
   const code=select.value;
   try{localStorage.setItem('ivanbook.language',code)}catch{}
   const url=new URL(location.href);
   url.searchParams.set('lang',code);
   const pos=position();
   url.hash=pos?'s'+pos.id+'.'+pos.offset:'';
   location.replace(url);
  };
  badge.append(icon,select);
  if(parent.id==='cover')parent.append(badge);else parent.insertBefore(badge,el('#lookup-close'));
 }
}

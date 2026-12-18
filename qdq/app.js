'use strict';
/* Qui Doit Quoi — 100 % hors ligne, données dans localStorage */
const I18N={
fr:{app:'Qui Doit Quoi',tag:'Partagez les dépenses entre amis, sans compte.',welcome:'Bienvenue !',welcomeTxt:'Voyage, coloc, soirée, resto : sachez en un coup d’œil qui doit combien à qui.',example:'Exemple : « Week-end à Marseille » — 4 amis, 5 dépenses, 3 virements suffisent.',first:'Créer mon premier groupe',newGroup:'Nouveau groupe',editGroup:'Modifier le groupe',name:'Nom',currency:'Devise',save:'Enregistrer',cancel:'Annuler',del:'Supprimer',delGroupQ:'Supprimer ce groupe et ses dépenses ?',delExpQ:'Supprimer cette dépense ?',expenses:'Dépenses',balances:'Soldes',members:'Membres',addExp:'+ Ajouter une dépense',editExp:'Modifier la dépense',title:'Titre',amount:'Montant',paidBy:'Payé par',splitAmong:'Réparti entre',date:'Date',allBtn:'Tous',noExp:'Aucune dépense pour l’instant.',noMem:'Ajoutez d’abord des membres (onglet Membres).',addMember:'Ajouter',memberName:'Prénom du membre',memberUsed:'Ce membre a des dépenses : supprimez-les d’abord.',owed:'doit recevoir',owes:'doit',settled:'Tout est équilibré ✔',simplified:'Remboursements simplifiés',pays:'doit à',markPaid:'Marquer comme remboursé',refund:'Remboursement',share:'Partager le résumé',export:'Exporter',import:'Importer',total:'Total',paidByX:'payé par',copied:'Résumé copié',bad:'Fichier invalide',imported:'Groupe importé',need:'Titre, montant et participants requis',sumTitle:'Résumé',who:'Qui doit quoi',edit:'Modifier',privacy:'Confidentialité',people:'pers.'},
en:{app:'Who Owes What',tag:'Split expenses with friends, no account needed.',welcome:'Welcome!',welcomeTxt:'Trips, flatmates, parties, dinners: see at a glance who owes whom.',example:'Example: “Weekend in Marseille” — 4 friends, 5 expenses, just 3 transfers.',first:'Create my first group',newGroup:'New group',editGroup:'Edit group',name:'Name',currency:'Currency',save:'Save',cancel:'Cancel',del:'Delete',delGroupQ:'Delete this group and its expenses?',delExpQ:'Delete this expense?',expenses:'Expenses',balances:'Balances',members:'Members',addExp:'+ Add an expense',editExp:'Edit expense',title:'Title',amount:'Amount',paidBy:'Paid by',splitAmong:'Split between',date:'Date',allBtn:'All',noExp:'No expenses yet.',noMem:'Add members first (Members tab).',addMember:'Add',memberName:'Member’s first name',memberUsed:'This member has expenses: delete them first.',owed:'gets back',owes:'owes',settled:'All settled ✔',simplified:'Simplified repayments',pays:'owes',markPaid:'Mark as repaid',refund:'Repayment',share:'Share summary',export:'Export',import:'Import',total:'Total',paidByX:'paid by',copied:'Summary copied',bad:'Invalid file',imported:'Group imported',need:'Title, amount and people required',sumTitle:'Summary',who:'Who owes what',edit:'Edit',privacy:'Privacy',people:'ppl'},
es:{app:'Quién Debe Qué',tag:'Divide gastos con amigos, sin cuenta.',welcome:'¡Bienvenido!',welcomeTxt:'Viajes, piso compartido, fiestas, cenas: mira de un vistazo quién debe a quién.',example:'Ejemplo: «Fin de semana en Marsella» — 4 amigos, 5 gastos, solo 3 transferencias.',first:'Crear mi primer grupo',newGroup:'Nuevo grupo',editGroup:'Editar grupo',name:'Nombre',currency:'Moneda',save:'Guardar',cancel:'Cancelar',del:'Eliminar',delGroupQ:'¿Eliminar este grupo y sus gastos?',delExpQ:'¿Eliminar este gasto?',expenses:'Gastos',balances:'Saldos',members:'Miembros',addExp:'+ Añadir un gasto',editExp:'Editar gasto',title:'Título',amount:'Importe',paidBy:'Pagado por',splitAmong:'Repartido entre',date:'Fecha',allBtn:'Todos',noExp:'Aún no hay gastos.',noMem:'Añade primero miembros (pestaña Miembros).',addMember:'Añadir',memberName:'Nombre del miembro',memberUsed:'Este miembro tiene gastos: elimínalos primero.',owed:'debe recibir',owes:'debe',settled:'Todo saldado ✔',simplified:'Reembolsos simplificados',pays:'debe a',markPaid:'Marcar como reembolsado',refund:'Reembolso',share:'Compartir resumen',export:'Exportar',import:'Importar',total:'Total',paidByX:'pagado por',copied:'Resumen copiado',bad:'Archivo no válido',imported:'Grupo importado',need:'Título, importe y personas obligatorios',sumTitle:'Resumen',who:'Quién debe qué',edit:'Editar',privacy:'Privacidad',people:'pers.'},
ar:{app:'من يدين بماذا',tag:'قسّم المصاريف مع أصدقائك بدون حساب.',welcome:'مرحباً!',welcomeTxt:'سفر، سكن مشترك، سهرة، مطعم: اعرف بسرعة من يدين لمن.',example:'مثال: «عطلة نهاية الأسبوع في مرسيليا» — 4 أصدقاء، 5 مصاريف، 3 تحويلات فقط.',first:'أنشئ مجموعتي الأولى',newGroup:'مجموعة جديدة',editGroup:'تعديل المجموعة',name:'الاسم',currency:'العملة',save:'حفظ',cancel:'إلغاء',del:'حذف',delGroupQ:'حذف هذه المجموعة ومصاريفها؟',delExpQ:'حذف هذا المصروف؟',expenses:'المصاريف',balances:'الأرصدة',members:'الأعضاء',addExp:'+ إضافة مصروف',editExp:'تعديل المصروف',title:'العنوان',amount:'المبلغ',paidBy:'دفعه',splitAmong:'يُقسّم بين',date:'التاريخ',allBtn:'الكل',noExp:'لا توجد مصاريف بعد.',noMem:'أضف أعضاء أولاً (تبويب الأعضاء).',addMember:'إضافة',memberName:'اسم العضو',memberUsed:'لهذا العضو مصاريف: احذفها أولاً.',owed:'له',owes:'عليه',settled:'كل شيء متوازن ✔',simplified:'تسديدات مبسّطة',pays:'يدين لـ',markPaid:'تحديد كمسدَّد',refund:'تسديد',share:'مشاركة الملخص',export:'تصدير',import:'استيراد',total:'المجموع',paidByX:'دفعه',copied:'تم نسخ الملخص',bad:'ملف غير صالح',imported:'تم استيراد المجموعة',need:'العنوان والمبلغ والأشخاص مطلوبة',sumTitle:'ملخص',who:'من يدين بماذا',edit:'تعديل',privacy:'الخصوصية',people:'أشخاص'}
};
const L=((navigator.language||'fr').slice(0,2).toLowerCase());
const lang=I18N[L]?L:'fr';
const T=k=>I18N[lang][k]||I18N.fr[k]||k;
const CURS=[['€','EUR'],['$','USD'],['£','GBP'],['MAD','MAD'],['DZD','DZD'],['TND','TND'],['CHF','CHF']];
const KEY='qdq.v1';
let S={groups:[],cur:null,tab:'exp'};
function load(){try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&Array.isArray(j.groups))S.groups=j.groups}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify({groups:S.groups}))}catch(e){}}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const G=()=>S.groups.find(g=>g.id===S.cur);
const mName=(g,id)=>(g.members.find(m=>m.id===id)||{name:'?'}).name;
function money(c,cur){try{return new Intl.NumberFormat(lang,{style:'currency',currency:cur,minimumFractionDigits:2,maximumFractionDigits:2}).format(c/100)}catch(e){return (c/100).toFixed(2)+' '+cur}}
function toCents(s){const v=parseFloat(String(s).replace(/\s/g,'').replace(',','.'));return isFinite(v)&&v>0?Math.round(v*100):0}
function fdate(d){try{return new Date(d+'T12:00:00').toLocaleDateString(lang,{day:'numeric',month:'short'})}catch(e){return d}}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

/* ---- logique des soldes (entiers en centimes) ---- */
function shares(amount,ids){const n=ids.length,b=Math.floor(amount/n),r=amount-b*n;return ids.map((id,i)=>[id,b+(i<r?1:0)])}
function balances(g){const b={};g.members.forEach(m=>b[m.id]=0);
 g.expenses.forEach(e=>{if(!e.split.length)return;b[e.payer]=(b[e.payer]||0)+e.amount;shares(e.amount,e.split).forEach(([id,s])=>{b[id]=(b[id]||0)-s})});return b}
function settle(b){const cr=[],de=[];Object.keys(b).forEach(id=>{if(b[id]>0)cr.push([id,b[id]]);else if(b[id]<0)de.push([id,-b[id]])});
 const out=[];while(cr.length&&de.length){cr.sort((x,y)=>y[1]-x[1]);de.sort((x,y)=>y[1]-x[1]);const a=Math.min(cr[0][1],de[0][1]);out.push({from:de[0][0],to:cr[0][0],amount:a});cr[0][1]-=a;de[0][1]-=a;if(!cr[0][1])cr.shift();if(!de[0][1])de.shift()}return out}
if(typeof module!=='undefined')module.exports={shares,balances,settle,toCents};

/* ---- UI ---- */
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}
function sheet(html){closeSheet();const o=document.createElement('div');o.className='ov';o.id='ov';o.innerHTML='<div class="sheet'+(lang==='ar'?' ar':'')+'">'+html+'</div>';o.addEventListener('click',e=>{if(e.target===o)closeSheet()});document.body.appendChild(o)}
function closeSheet(){const o=$('#ov');if(o)o.remove()}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=T('app');
 const g=G();$('#app').innerHTML=g?viewGroup(g):viewHome();
}
function viewHome(){
 let h='<header><h1>🧾 '+esc(T('app'))+'</h1><a class="ib" href="privacy.html" title="'+esc(T('privacy'))+'" style="display:grid;place-items:center;text-decoration:none">🔒</a></header>';
 if(!S.groups.length){
  h+='<div class="hero"><div class="logo">💸</div><h2>'+T('welcome')+'</h2><div class="mut">'+T('welcomeTxt')+'</div><div class="ex">'+T('example')+'</div></div><button class="btn" onclick="groupForm()">'+T('first')+'</button><button class="btn sec" onclick="importFile()">📥 '+T('import')+'</button>';
 }else{
  S.groups.forEach(x=>{h+='<div class="card row" onclick="openGroup(\''+x.id+'\')" style="cursor:pointer"><div class="emoji">'+esc(x.emoji)+'</div><div class="grow"><div class="big">'+esc(x.name)+'</div><div class="mut">'+x.members.length+' '+T('people')+' · '+x.expenses.filter(e=>!e.tx).length+' '+T('expenses').toLowerCase()+'</div></div></div>'});
  h+='<button class="btn" onclick="groupForm()">+ '+T('newGroup')+'</button><button class="btn sec" onclick="importFile()">📥 '+T('import')+'</button>';
 }
 return h}
function viewGroup(g){
 const tot=g.expenses.filter(e=>!e.tx).reduce((a,e)=>a+e.amount,0);
 let h='<header><button class="ib" onclick="openGroup(null)">'+(lang==='ar'?'→':'←')+'</button><h1>'+esc(g.emoji)+' '+esc(g.name)+'</h1><button class="ib" onclick="groupForm(\''+g.id+'\')">⚙️</button></header>';
 h+='<div class="tabs">'+[['exp','expenses'],['bal','balances'],['mem','members']].map(([k,n])=>'<button class="'+(S.tab===k?'on':'')+'" onclick="setTab(\''+k+'\')">'+T(n)+'</button>').join('')+'</div>';
 if(S.tab==='exp'){
  h+='<div class="card row"><div class="grow mut">'+T('total')+'</div><div class="big">'+money(tot,g.cur)+'</div></div>';
  const ex=g.expenses.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
  if(!ex.length)h+='<div class="card mut" style="text-align:center">'+T('noExp')+'</div>';
  ex.forEach(e=>{h+='<div class="card row" onclick="expForm(\''+e.id+'\')" style="cursor:pointer"><div class="grow"><div style="font-weight:600">'+(e.tx?'↔ '+T('refund')+' — '+esc(mName(g,e.payer))+' → '+esc(mName(g,e.split[0])):esc(e.title))+'</div><div class="mut">'+(e.tx?'':T('paidByX')+' '+esc(mName(g,e.payer))+' · ')+fdate(e.date)+'</div></div><div class="big">'+money(e.amount,g.cur)+'</div></div>'});
  h+='<button class="btn fab" onclick="expForm()">'+T('addExp')+'</button>';
 }else if(S.tab==='bal'){
  const b=balances(g),tr=settle(b);
  g.members.forEach(m=>{const v=b[m.id]||0;h+='<div class="card row"><div class="grow" style="font-weight:600">'+esc(m.name)+'</div><div class="big '+(v>0?'pos':v<0?'neg':'')+'">'+(v>0?'+':'')+money(v,g.cur)+'</div></div><div class="mut" style="margin:-6px 4px 6px">'+(v>0?T('owed'):v<0?T('owes'):'')+'</div>'});
  h+='<h3>'+T('simplified')+'</h3>';
  if(!tr.length)h+='<div class="card mut" style="text-align:center">'+T('settled')+'</div>';
  tr.forEach((t,i)=>{h+='<div class="card"><div style="font-weight:600">'+esc(mName(g,t.from))+' '+T('pays')+' '+esc(mName(g,t.to))+'</div><div class="row" style="margin-top:8px"><div class="big grow">'+money(t.amount,g.cur)+'</div><button class="btn sm" onclick="markPaid('+i+')">'+T('markPaid')+'</button></div></div>'});
  h+='<button class="btn" onclick="shareSummary()">📤 '+T('share')+'</button><button class="btn sec" onclick="exportGroup()">💾 '+T('export')+'</button>';
 }else{
  g.members.forEach(m=>{h+='<div class="card row"><div class="emoji" style="width:44px;height:44px;font-size:20px">'+esc(m.name.slice(0,1).toUpperCase())+'</div><div class="grow big">'+esc(m.name)+'</div><button class="del" aria-label="'+T('del')+'" onclick="delMember(\''+m.id+'\')">🗑️</button></div>'});
  h+='<label>'+T('memberName')+'</label><div class="row"><input id="mn" class="grow" maxlength="30" onkeydown="if(event.key===\'Enter\')addMember()"><button class="btn sm" style="padding:15px 16px" onclick="addMember()">'+T('addMember')+'</button></div>';
  h+='<button class="btn sec" style="margin-top:24px" onclick="importFile()">📥 '+T('import')+'</button><button class="btn sec" onclick="exportGroup()">💾 '+T('export')+'</button>';
 }
 return h}
function openGroup(id){S.cur=id;S.tab='exp';render();scrollTo(0,0)}
function setTab(t){S.tab=t;render()}
function groupForm(id){
 const g=id?S.groups.find(x=>x.id===id):null;
 sheet('<h3>'+(g?T('editGroup'):T('newGroup'))+'</h3><label>'+T('name')+'</label><input id="gn" maxlength="40" value="'+esc(g?g.name:'')+'"><label>Emoji</label><input id="ge" maxlength="4" value="'+esc(g?g.emoji:'🏖️')+'"><label>'+T('currency')+'</label><select id="gc">'+CURS.map(([s,c])=>'<option value="'+c+'"'+((g?g.cur:'EUR')===c?' selected':'')+'>'+s+' ('+c+')</option>').join('')+'</select><button class="btn" onclick="saveGroup(\''+(id||'')+'\')">'+T('save')+'</button>'+(g?'<button class="btn sec" style="color:var(--red)" onclick="delGroup(\''+id+'\')">🗑️ '+T('del')+'</button>':'')+'<button class="btn sec" onclick="closeSheet()">'+T('cancel')+'</button>')}
function saveGroup(id){
 const name=$('#gn').value.trim();if(!name)return;const emoji=$('#ge').value.trim()||'💰',cur=$('#gc').value;
 if(id){const g=S.groups.find(x=>x.id===id);Object.assign(g,{name,emoji,cur})}
 else{const g={id:uid(),name,emoji,cur,members:[],expenses:[]};S.groups.push(g);S.cur=g.id;S.tab='mem'}
 save();closeSheet();render()}
function delGroup(id){if(!confirm(T('delGroupQ')))return;S.groups=S.groups.filter(x=>x.id!==id);S.cur=null;save();closeSheet();render()}
function addMember(){const g=G(),v=$('#mn').value.trim();if(!v)return;g.members.push({id:uid(),name:v});save();render();const i=$('#mn');if(i)i.focus()}
function delMember(id){const g=G();if(g.expenses.some(e=>e.payer===id||e.split.includes(id))){alert(T('memberUsed'));return}g.members=g.members.filter(m=>m.id!==id);save();render()}
function expForm(id){
 const g=G();if(!g.members.length){alert(T('noMem'));S.tab='mem';render();return}
 const e=id?g.expenses.find(x=>x.id===id):null;
 if(e&&e.tx){if(confirm(T('delExpQ'))){g.expenses=g.expenses.filter(x=>x.id!==id);save();render()}return}
 const sp=e?e.split:g.members.map(m=>m.id);
 sheet('<h3>'+(e?T('editExp'):T('addExp').replace('+ ',''))+'</h3><label>'+T('title')+'</label><input id="et" maxlength="60" value="'+esc(e?e.title:'')+'"><label>'+T('amount')+' ('+g.cur+')</label><input id="ea" inputmode="decimal" value="'+(e?(e.amount/100).toFixed(2):'')+'"><label>'+T('paidBy')+'</label><select id="ep">'+g.members.map(m=>'<option value="'+m.id+'"'+((e?e.payer:g.members[0].id)===m.id?' selected':'')+'>'+esc(m.name)+'</option>').join('')+'</select><label>'+T('splitAmong')+' <a href="#" onclick="event.preventDefault();document.querySelectorAll(\'.sp\').forEach(c=>c.checked=true)" style="color:var(--acc2)">('+T('allBtn')+')</a></label>'+g.members.map(m=>'<label class="chk"><input type="checkbox" class="sp" value="'+m.id+'"'+(sp.includes(m.id)?' checked':'')+'>'+esc(m.name)+'</label>').join('')+'<label>'+T('date')+'</label><input id="ed" type="date" value="'+(e?e.date:today())+'"><button class="btn" onclick="saveExp(\''+(id||'')+'\')">'+T('save')+'</button>'+(e?'<button class="btn sec" style="color:var(--red)" onclick="delExp(\''+id+'\')">🗑️ '+T('del')+'</button>':'')+'<button class="btn sec" onclick="closeSheet()">'+T('cancel')+'</button>')}
function saveExp(id){
 const g=G(),title=$('#et').value.trim(),amount=toCents($('#ea').value),payer=$('#ep').value,split=[...document.querySelectorAll('.sp:checked')].map(c=>c.value),date=$('#ed').value||today();
 if(!title||!amount||!split.length){toast(T('need'));return}
 if(id)Object.assign(g.expenses.find(x=>x.id===id),{title,amount,payer,split,date});else g.expenses.push({id:uid(),title,amount,payer,split,date});
 save();closeSheet();render()}
function delExp(id){if(!confirm(T('delExpQ')))return;const g=G();g.expenses=g.expenses.filter(x=>x.id!==id);save();closeSheet();render()}
function markPaid(i){const g=G(),t=settle(balances(g))[i];if(!t)return;g.expenses.push({id:uid(),title:T('refund'),amount:t.amount,payer:t.from,split:[t.to],date:today(),tx:1});save();render()}
function summaryText(g){
 const b=balances(g),tr=settle(b),tot=g.expenses.filter(e=>!e.tx).reduce((a,e)=>a+e.amount,0);
 let s=g.emoji+' '+g.name+' — '+T('sumTitle')+'\n'+T('total')+': '+money(tot,g.cur)+'\n\n';
 g.members.forEach(m=>{const v=b[m.id]||0;s+='• '+m.name+': '+(v>0?'+':'')+money(v,g.cur)+'\n'});
 s+='\n'+T('simplified')+':\n'+(tr.length?tr.map(t=>'→ '+mName(g,t.from)+' '+T('pays')+' '+mName(g,t.to)+': '+money(t.amount,g.cur)).join('\n'):T('settled'));
 return s+'\n\n'+T('app')+' — https://mouns00.github.io/qdq/'}
async function shareSummary(){
 const txt=summaryText(G());
 try{if(navigator.share){await navigator.share({title:T('app'),text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{const w=window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');if(w)return}catch(e){}
 try{await navigator.clipboard.writeText(txt);toast(T('copied'))}catch(e){prompt(T('copied'),txt)}}
function exportGroup(){
 const g=G();if(!g)return;const blob=new Blob([JSON.stringify({app:'qdq',v:1,group:g},null,1)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(g.name.replace(/[^\w\-]+/g,'_')||'groupe')+'.qdq.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function importFile(){
 const i=document.createElement('input');i.type='file';i.accept='.json,application/json';
 i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{
  const j=JSON.parse(r.result),g=j.group;
  if(j.app!=='qdq'||!g||!Array.isArray(g.members)||!Array.isArray(g.expenses)||typeof g.name!=='string')throw 0;
  const ok=CURS.some(c=>c[1]===g.cur);
  const clean={id:String(g.id||uid()),name:g.name.slice(0,40),emoji:String(g.emoji||'💰').slice(0,4),cur:ok?g.cur:'EUR',
   members:g.members.map(m=>({id:String(m.id),name:String(m.name).slice(0,30)})),
   expenses:g.expenses.map(e=>({id:String(e.id||uid()),title:String(e.title||'').slice(0,60),amount:Math.round(+e.amount)||0,payer:String(e.payer),split:(e.split||[]).map(String),date:String(e.date||today()),tx:e.tx?1:undefined}))};
  const k=S.groups.findIndex(x=>x.id===clean.id);if(k>=0)S.groups[k]=clean;else S.groups.push(clean);
  S.cur=clean.id;S.tab='exp';save();render();toast(T('imported'))}catch(e){toast(T('bad'))}};r.readAsText(f)};
 i.click()}
if(typeof document!=='undefined'){
 load();render();
 if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}

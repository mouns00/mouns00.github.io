'use strict';
/* Qui Doit Quoi — 100 % hors ligne, données dans localStorage */
const I18N={
fr:{app:'Qui Doit Quoi',tag:'Partagez les dépenses entre amis, sans compte.',welcome:'Bienvenue !',welcomeTxt:'Voyage, coloc, soirée, resto : sachez en un coup d’œil qui doit combien à qui.',example:'Exemple : « Week-end à Marseille » — 4 amis, 5 dépenses, 3 virements suffisent.',first:'Créer mon premier groupe',newGroup:'Nouveau groupe',editGroup:'Modifier le groupe',name:'Nom',currency:'Devise',save:'Enregistrer',cancel:'Annuler',del:'Supprimer',delGroupQ:'Supprimer ce groupe et ses dépenses ?',delExpQ:'Supprimer cette dépense ?',expenses:'Dépenses',balances:'Soldes',members:'Membres',addExp:'+ Ajouter une dépense',editExp:'Modifier la dépense',title:'Titre',amount:'Montant',paidBy:'Payé par',splitAmong:'Réparti entre',date:'Date',allBtn:'Tous',noExp:'Aucune dépense pour l’instant.',noMem:'Ajoutez d’abord des membres (onglet Membres).',addMember:'Ajouter',memberName:'Prénom du membre',memberUsed:'Ce membre a des dépenses : supprimez-les d’abord.',owed:'doit recevoir',owes:'doit',settled:'Tout est équilibré ✔',simplified:'Remboursements simplifiés',pays:'doit à',markPaid:'Marquer comme remboursé',refund:'Remboursement',share:'Partager le résumé',export:'Exporter',import:'Importer',total:'Total',paidByX:'payé par',copied:'Résumé copié',bad:'Fichier invalide',imported:'Groupe importé',need:'Titre, montant et participants requis',sumTitle:'Résumé',who:'Qui doit quoi',edit:'Modifier',privacy:'Confidentialité',people:'pers.'},
en:{app:'Who Owes What',tag:'Split expenses with friends, no account needed.',welcome:'Welcome!',welcomeTxt:'Trips, flatmates, parties, dinners: see at a glance who owes whom.',example:'Example: “Weekend in Marseille” — 4 friends, 5 expenses, just 3 transfers.',first:'Create my first group',newGroup:'New group',editGroup:'Edit group',name:'Name',currency:'Currency',save:'Save',cancel:'Cancel',del:'Delete',delGroupQ:'Delete this group and its expenses?',delExpQ:'Delete this expense?',expenses:'Expenses',balances:'Balances',members:'Members',addExp:'+ Add an expense',editExp:'Edit expense',title:'Title',amount:'Amount',paidBy:'Paid by',splitAmong:'Split between',date:'Date',allBtn:'All',noExp:'No expenses yet.',noMem:'Add members first (Members tab).',addMember:'Add',memberName:'Member’s first name',memberUsed:'This member has expenses: delete them first.',owed:'gets back',owes:'owes',settled:'All settled ✔',simplified:'Simplified repayments',pays:'owes',markPaid:'Mark as repaid',refund:'Repayment',share:'Share summary',export:'Export',import:'Import',total:'Total',paidByX:'paid by',copied:'Summary copied',bad:'Invalid file',imported:'Group imported',need:'Title, amount and people required',sumTitle:'Summary',who:'Who owes what',edit:'Edit',privacy:'Privacy',people:'ppl'},
es:{app:'Quién Debe Qué',tag:'Divide gastos con amigos, sin cuenta.',welcome:'¡Bienvenido!',welcomeTxt:'Viajes, piso compartido, fiestas, cenas: mira de un vistazo quién debe a quién.',example:'Ejemplo: «Fin de semana en Marsella» — 4 amigos, 5 gastos, solo 3 transferencias.',first:'Crear mi primer grupo',newGroup:'Nuevo grupo',editGroup:'Editar grupo',name:'Nombre',currency:'Moneda',save:'Guardar',cancel:'Cancelar',del:'Eliminar',delGroupQ:'¿Eliminar este grupo y sus gastos?',delExpQ:'¿Eliminar este gasto?',expenses:'Gastos',balances:'Saldos',members:'Miembros',addExp:'+ Añadir un gasto',editExp:'Editar gasto',title:'Título',amount:'Importe',paidBy:'Pagado por',splitAmong:'Repartido entre',date:'Fecha',allBtn:'Todos',noExp:'Aún no hay gastos.',noMem:'Añade primero miembros (pestaña Miembros).',addMember:'Añadir',memberName:'Nombre del miembro',memberUsed:'Este miembro tiene gastos: elimínalos primero.',owed:'debe recibir',owes:'debe',settled:'Todo saldado ✔',simplified:'Reembolsos simplificados',pays:'debe a',markPaid:'Marcar como reembolsado',refund:'Reembolso',share:'Compartir resumen',export:'Exportar',import:'Importar',total:'Total',paidByX:'pagado por',copied:'Resumen copiado',bad:'Archivo no válido',imported:'Grupo importado',need:'Título, importe y personas obligatorios',sumTitle:'Resumen',who:'Quién debe qué',edit:'Editar',privacy:'Privacidad',people:'pers.'},
ar:{app:'من يدين بماذا',tag:'قسّم المصاريف مع أصدقائك بدون حساب.',welcome:'مرحباً!',welcomeTxt:'سفر، سكن مشترك، سهرة، مطعم: اعرف بسرعة من يدين لمن.',example:'مثال: «عطلة نهاية الأسبوع في مرسيليا» — 4 أصدقاء، 5 مصاريف، 3 تحويلات فقط.',first:'أنشئ مجموعتي الأولى',newGroup:'مجموعة جديدة',editGroup:'تعديل المجموعة',name:'الاسم',currency:'العملة',save:'حفظ',cancel:'إلغاء',del:'حذف',delGroupQ:'حذف هذه المجموعة ومصاريفها؟',delExpQ:'حذف هذا المصروف؟',expenses:'المصاريف',balances:'الأرصدة',members:'الأعضاء',addExp:'+ إضافة مصروف',editExp:'تعديل المصروف',title:'العنوان',amount:'المبلغ',paidBy:'دفعه',splitAmong:'يُقسّم بين',date:'التاريخ',allBtn:'الكل',noExp:'لا توجد مصاريف بعد.',noMem:'أضف أعضاء أولاً (تبويب الأعضاء).',addMember:'إضافة',memberName:'اسم العضو',memberUsed:'لهذا العضو مصاريف: احذفها أولاً.',owed:'له',owes:'عليه',settled:'كل شيء متوازن ✔',simplified:'تسديدات مبسّطة',pays:'يدين لـ',markPaid:'تحديد كمسدَّد',refund:'تسديد',share:'مشاركة الملخص',export:'تصدير',import:'استيراد',total:'المجموع',paidByX:'دفعه',copied:'تم نسخ الملخص',bad:'ملف غير صالح',imported:'تم استيراد المجموعة',need:'العنوان والمبلغ والأشخاص مطلوبة',sumTitle:'ملخص',who:'من يدين بماذا',edit:'تعديل',privacy:'الخصوصية',people:'أشخاص'}
};
const N={
fr:{me:'Moi',yourName:'Ton prénom',others:'Les autres',addPh:'Ajouter un prénom',groupPh:'ex : Week-end à Marseille',create:'Créer le groupe',emoji:'Emoji',stats:'Stats',totalGroup:'Total du groupe',avgPer:'Moyenne par personne',byCat:'Par catégorie',banker:'Le banquier du groupe',hasPaid:'a payé',biggest:'La plus grosse dépense',noStats:'Ajoutez des dépenses pour voir les stats.',allSettled:'Tout est réglé !',allSettledTxt:'Plus personne ne doit rien à personne.',badges:'Badges',locked:'À débloquer',newBadge:'Nouveau badge !',settings:'Réglages',category:'Catégorie',titlePh:'Titre (facultatif)',emptyHint:'Appuie sur + pour ajouter une dépense.',need:'Montant et participants requis',addExp:'Ajouter une dépense',nameReq:'Donne un nom au groupe',cFood:'Resto',cGroc:'Courses',cTrans:'Transport',cHome:'Logement',cFun:'Sorties',cOther:'Autre',n_b1:'Premier groupe',d_b1:'Créer un groupe',n_b5:'Première dépense',d_b5:'Ajouter une dépense',n_b2:'10 dépenses',d_b2:'Ajouter 10 dépenses',n_b3:'Tout réglé',d_b3:'Rembourser toutes les dettes d’un groupe',n_b4:'Globe-trotter',d_b4:'Utiliser 3 devises différentes',n_b6:'Grande bande',d_b6:'Un groupe de 5 personnes ou plus'},
en:{me:'Me',yourName:'Your first name',others:'The others',addPh:'Add a name',groupPh:'e.g. Weekend in Marseille',create:'Create group',emoji:'Emoji',stats:'Stats',totalGroup:'Group total',avgPer:'Average per person',byCat:'By category',banker:'The group’s banker',hasPaid:'paid',biggest:'Biggest expense',noStats:'Add expenses to see stats.',allSettled:'All settled!',allSettledTxt:'Nobody owes anybody anything.',badges:'Badges',locked:'Locked',newBadge:'New badge!',settings:'Settings',category:'Category',titlePh:'Title (optional)',emptyHint:'Tap + to add an expense.',need:'Amount and people required',addExp:'Add an expense',nameReq:'Name your group',cFood:'Restaurant',cGroc:'Groceries',cTrans:'Transport',cHome:'Housing',cFun:'Outings',cOther:'Other',n_b1:'First group',d_b1:'Create a group',n_b5:'First expense',d_b5:'Add an expense',n_b2:'10 expenses',d_b2:'Add 10 expenses',n_b3:'All settled',d_b3:'Repay every debt in a group',n_b4:'Globetrotter',d_b4:'Use 3 different currencies',n_b6:'Big crew',d_b6:'A group of 5 or more'},
es:{me:'Yo',yourName:'Tu nombre',others:'Los demás',addPh:'Añadir un nombre',groupPh:'p. ej. Fin de semana en Marsella',create:'Crear grupo',emoji:'Emoji',stats:'Estadísticas',totalGroup:'Total del grupo',avgPer:'Media por persona',byCat:'Por categoría',banker:'El banquero del grupo',hasPaid:'ha pagado',biggest:'El gasto más grande',noStats:'Añade gastos para ver estadísticas.',allSettled:'¡Todo saldado!',allSettledTxt:'Nadie debe nada a nadie.',badges:'Insignias',locked:'Por desbloquear',newBadge:'¡Nueva insignia!',settings:'Ajustes',category:'Categoría',titlePh:'Título (opcional)',emptyHint:'Toca + para añadir un gasto.',need:'Importe y personas obligatorios',addExp:'Añadir un gasto',nameReq:'Pon un nombre al grupo',cFood:'Restaurante',cGroc:'Compras',cTrans:'Transporte',cHome:'Alojamiento',cFun:'Ocio',cOther:'Otro',n_b1:'Primer grupo',d_b1:'Crea un grupo',n_b5:'Primer gasto',d_b5:'Añade un gasto',n_b2:'10 gastos',d_b2:'Añade 10 gastos',n_b3:'Todo saldado',d_b3:'Salda todas las deudas de un grupo',n_b4:'Trotamundos',d_b4:'Usa 3 monedas distintas',n_b6:'Gran pandilla',d_b6:'Un grupo de 5 o más'},
ar:{me:'أنا',yourName:'اسمك',others:'الآخرون',addPh:'أضف اسماً',groupPh:'مثال: عطلة في مرسيليا',create:'إنشاء المجموعة',emoji:'رمز',stats:'إحصاءات',totalGroup:'مجموع المجموعة',avgPer:'المتوسط للشخص',byCat:'حسب الفئة',banker:'بنك المجموعة',hasPaid:'دفع',biggest:'أكبر مصروف',noStats:'أضف مصاريف لعرض الإحصاءات.',allSettled:'كل شيء مسدَّد!',allSettledTxt:'لا أحد يدين لأحد بشيء.',badges:'الشارات',locked:'مقفلة',newBadge:'شارة جديدة!',settings:'الإعدادات',category:'الفئة',titlePh:'العنوان (اختياري)',emptyHint:'اضغط + لإضافة مصروف.',need:'المبلغ والأشخاص مطلوبان',addExp:'إضافة مصروف',nameReq:'أعطِ المجموعة اسماً',cFood:'مطعم',cGroc:'تسوق',cTrans:'مواصلات',cHome:'سكن',cFun:'ترفيه',cOther:'أخرى',n_b1:'أول مجموعة',d_b1:'أنشئ مجموعة',n_b5:'أول مصروف',d_b5:'أضف مصروفاً',n_b2:'10 مصاريف',d_b2:'أضف 10 مصاريف',n_b3:'كل شيء مسدَّد',d_b3:'سدّد كل الديون في مجموعة',n_b4:'جوّال',d_b4:'استخدم 3 عملات مختلفة',n_b6:'شلّة كبيرة',d_b6:'مجموعة من 5 أشخاص أو أكثر'}
};
Object.keys(N).forEach(k=>Object.assign(I18N[k],N[k]));
const N2={
fr:{meBtn:'C’est moi',meOn:'Moi ✓',owedTot:'On te doit au total',oweTot:'Tu dois au total',allClear:'Tout est réglé 🎉',whoOwes:'Qui te doit',dueSet:'Date limite',dueBy:'à payer avant le',dueClr:'Effacer la date',late1:'En retard de 1 jour',lateN:'En retard de {n} jours',lateB:'{n} en retard',before:'avant le'},
en:{meBtn:'That’s me',meOn:'Me ✓',owedTot:'You are owed in total',oweTot:'You owe in total',allClear:'All settled 🎉',whoOwes:'Who owes you',dueSet:'Due date',dueBy:'to pay before',dueClr:'Clear date',late1:'1 day late',lateN:'{n} days late',lateB:'{n} overdue',before:'by'},
es:{meBtn:'Soy yo',meOn:'Yo ✓',owedTot:'Te deben en total',oweTot:'Debes en total',allClear:'Todo saldado 🎉',whoOwes:'Quién te debe',dueSet:'Fecha límite',dueBy:'pagar antes del',dueClr:'Borrar la fecha',late1:'1 día de retraso',lateN:'{n} días de retraso',lateB:'{n} con retraso',before:'antes del'},
ar:{meBtn:'هذا أنا',meOn:'أنا ✓',owedTot:'المبلغ المستحق لك',oweTot:'المبلغ الذي عليك',allClear:'كل شيء مسدَّد 🎉',whoOwes:'من يدين لك',dueSet:'الموعد النهائي',dueBy:'يُدفع قبل',dueClr:'مسح التاريخ',late1:'متأخر يوماً واحداً',lateN:'متأخر {n} أيام',lateB:'{n} متأخرة',before:'قبل'}
};
Object.keys(N2).forEach(k=>Object.assign(I18N[k],N2[k]));
if(typeof I18X!=="undefined")Object.keys(I18X).forEach(k=>{I18N[k]=Object.assign(I18N[k]||{},I18X[k])});
const N3={
fr:{hPpl:'👥 Personnes',hGrp:'📁 Groupes',hAct:'🕒 Activité',nudge:'📲 Relancer',settleAll:'✔ Tout est réglé',owesYou:'te doit',youOwe:'tu lui dois',even:'équilibré',forYou:'pour toi',toGive:'à rendre',nGroups:'groupes',noAct:'Aucune activité pour l’instant.',noPpl:'Personne ne te doit rien 🎉',exp1:'dépense',nudgeTxt:'Salut {n} 👋 petit rappel : il reste {a} à me rembourser ({g}). Merci !'},
en:{hPpl:'👥 People',hGrp:'📁 Groups',hAct:'🕒 Activity',nudge:'📲 Remind',settleAll:'✔ All settled',owesYou:'owes you',youOwe:'you owe',even:'even',forYou:'for you',toGive:'to pay back',nGroups:'groups',noAct:'No activity yet.',noPpl:'Nobody owes you anything 🎉',exp1:'expense',nudgeTxt:'Hi {n} 👋 quick reminder: {a} is still to pay back ({g}). Thanks!'},
es:{hPpl:'👥 Personas',hGrp:'📁 Grupos',hAct:'🕒 Actividad',nudge:'📲 Recordar',settleAll:'✔ Todo saldado',owesYou:'te debe',youOwe:'le debes',even:'en paz',forYou:'para ti',toGive:'por devolver',nGroups:'grupos',noAct:'Aún no hay actividad.',noPpl:'Nadie te debe nada 🎉',exp1:'gasto',nudgeTxt:'Hola {n} 👋 recordatorio: quedan {a} por devolverme ({g}). ¡Gracias!'},
ar:{hPpl:'👥 الأشخاص',hGrp:'📁 المجموعات',hAct:'🕒 النشاط',nudge:'📲 تذكير',settleAll:'✔ تم التسديد',owesYou:'يدين لك',youOwe:'تدين له',even:'متعادل',forYou:'لك',toGive:'عليك',nGroups:'مجموعات',noAct:'لا يوجد نشاط بعد.',noPpl:'لا أحد يدين لك 🎉',exp1:'مصروف',nudgeTxt:'مرحباً {n} 👋 تذكير: بقي {a} لتسديده ({g}). شكراً!'}
};
Object.keys(N3).forEach(k=>{if(I18N[k])Object.keys(N3[k]).forEach(x=>{if(!(x in I18N[k]))I18N[k][x]=N3[k][x]})});
const RTL=['ar','he','fa','ur'];
const LK='qdq.lang';
const nav=typeof navigator!=='undefined'?navigator:{};
let pref='';try{pref=localStorage.getItem(LK)||''}catch(e){}
const cands=pref&&I18N[pref]?[pref]:[].concat(nav.languages||[],nav.language||[]);
const base=x=>String(x).toLowerCase().split(/[-_]/)[0].replace(/^iw$/,'he').replace(/^in$/,'id').replace(/^ji$/,'yi');
const lang=(()=>{for(const c of cands){const b=base(c);if(I18N[b])return b}return 'en'})();
const LOC=(()=>{if(pref&&I18N[pref])return pref;for(const c of cands)if(I18N[base(c)])return String(c).replace('_','-');return 'en'})();
const T=k=>I18N[lang][k]||I18N.en[k]||I18N.fr[k]||k;
const CURS=[['€','EUR'],['$','USD'],['£','GBP'],['MAD','MAD'],['DZD','DZD'],['TND','TND'],['CHF','CHF']];
const KEY='qdq.v1',BK='qdq.badges';
const RM=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
const EMO=['🏖️','🏠','✈️','🍕','🎉','🚗','⛺','🎓','💼','🎮','🏋️','❤️'];
const PAL=['#e5604d','#27c06b','#4da3e5','#e5b84d','#b06be5','#e56bb0','#4dd0c4','#e58a4d'];
const CATS={f:['🍽️','cFood'],g:['🛒','cGroc'],t:['🚗','cTrans'],h:['🏠','cHome'],s:['🎉','cFun'],o:['📦','cOther']};
const CRE=[['h',/loyer|airbnb|h[ôo]tel|h[ée]bergement|g[iî]te|logement|rent|hostel|booking|hospedaje|alojamiento|alquiler|فندق|إيجار|ايجار|سكن|شقة/],['t',/essence|carburant|gazole|diesel|p[ée]age|parking|train|sncf|bus|m[ée]tro|taxi|uber|avion|vol |flight|fuel|toll|gasolina|peaje|tren|autob|vuelo|بنزين|وقود|قطار|طيار|تاكسي|سيارة|مواصلات|رحلة/],['g',/course|supermarch|march[ée]|carrefour|lidl|aldi|leclerc|boulang|grocer|market|compra|s[úu]per|mercado|تسوق|بقالة|سوق/],['f',/resto|restau|d[iî]ner|d[ée]jeuner|pizza|burger|kebab|sushi|caf[ée]|bi[èe]re|verre|brunch|lunch|dinner|coffee|beer|drink|cena|comida|almuerzo|cerveza|tapas|مطعم|عشاء|غداء|قهوة|فطور/],['s',/cin[ée]|concert|mus[ée]e|spectacle|bo[iî]te|club|soir[ée]e|bowling|karaok|escape|parc|plage|sortie|activit|party|museum|movie|game|billet|ticket|fiesta|entrada|discoteca|سينما|حفلة|ملهى|ترفيه|لعبة|متحف/]];
const guess=t=>{t=String(t||'').toLowerCase();for(const [k,r] of CRE)if(r.test(t))return k;return 'o'};
const catOf=e=>e.cat&&CATS[e.cat]?e.cat:guess(e.title);
let S={groups:[],cur:null,tab:'exp',home:'ppl',pp:[],prev:{},fx:0};
function load(){try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&Array.isArray(j.groups))S.groups=j.groups}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify({groups:S.groups}))}catch(e){}checkBadges()}
const getB=()=>{try{return JSON.parse(localStorage.getItem(BK))||{}}catch(e){return{}}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const G=()=>S.groups.find(g=>g.id===S.cur);
const mName=(g,id)=>(g.members.find(m=>m.id===id)||{name:'?'}).name;
const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const hue=k=>{let h=0;for(const c of String(k))h=(h*31+c.charCodeAt(0))>>>0;return PAL[h%PAL.length]};
const av=(id,name,sz)=>'<span class="av" style="background:'+hue(id)+(sz?';width:'+sz+'px;height:'+sz+'px;font-size:'+Math.round(sz*.45)+'px':'')+'">'+esc(([...String(name)][0]||'?').toUpperCase())+'</span>';
const mav=(g,id,sz)=>av(id,mName(g,id),sz);
const real=g=>g.expenses.filter(e=>!e.tx);
const total=g=>real(g).reduce((a,e)=>a+e.amount,0);
function money(c,cur){try{return new Intl.NumberFormat(LOC,{style:'currency',currency:cur,minimumFractionDigits:2,maximumFractionDigits:2}).format(c/100)}catch(e){return (c/100).toFixed(2)+' '+cur}}
function toCents(s){const v=parseFloat(String(s).replace(/\s/g,'').replace(',','.'));return isFinite(v)&&v>0?Math.round(v*100):0}
function fdate(d){try{return new Date(d+'T12:00:00').toLocaleDateString(LOC,{day:'numeric',month:'short'})}catch(e){return d}}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

/* ---- logique des soldes (entiers en centimes) ---- */
function shares(amount,ids){const n=ids.length,b=Math.floor(amount/n),r=amount-b*n;return ids.map((id,i)=>[id,b+(i<r?1:0)])}
function balances(g){const b={};g.members.forEach(m=>b[m.id]=0);
 g.expenses.forEach(e=>{if(!e.split.length)return;b[e.payer]=(b[e.payer]||0)+e.amount;shares(e.amount,e.split).forEach(([id,s])=>{b[id]=(b[id]||0)-s})});return b}
function settle(b){const cr=[],de=[];Object.keys(b).forEach(id=>{if(b[id]>0)cr.push([id,b[id]]);else if(b[id]<0)de.push([id,-b[id]])});
 const out=[];while(cr.length&&de.length){cr.sort((x,y)=>y[1]-x[1]);de.sort((x,y)=>y[1]-x[1]);const a=Math.min(cr[0][1],de[0][1]);out.push({from:de[0][0],to:cr[0][0],amount:a});cr[0][1]-=a;de[0][1]-=a;if(!cr[0][1])cr.shift();if(!de[0][1])de.shift()}return out}
function banker(g){const p={};real(g).forEach(e=>p[e.payer]=(p[e.payer]||0)+e.amount);let best=null;g.members.forEach(m=>{if(p[m.id]&&(!best||p[m.id]>best.v))best={m,v:p[m.id]}});return best}

/* ---- « moi », totaux et dates limites ---- */
const ME_RE=/^(moi|me|yo|أنا)$/i;
function meId(g){if(!g||!g.members||!g.members.length)return null;if(g.me&&g.members.some(m=>m.id===g.me))return g.me;const m=g.members.find(m=>ME_RE.test(String(m.name).trim()));return (m||g.members[0]).id}
function daysTo(d,now){const a=new Date(d+'T12:00:00'),b=now?new Date(now+'T12:00:00'):new Date();b.setHours(12,0,0,0);return Math.round((a-b)/864e5)}
function dueOf(g,id){const d=g.due&&g.due[id];return /^\d{4}-\d{2}-\d{2}$/.test(d||'')?d:''}
function totals(groups,now){const cur={},owedBy=[];let late=0;
 groups.forEach(g=>{const b=balances(g),me=meId(g),tr=settle(b);if(!me)return;const v=b[me]||0,c=cur[g.cur]||(cur[g.cur]={pos:0,neg:0});if(v>0)c.pos+=v;else if(v<0)c.neg+=-v;
  tr.forEach(t=>{const d=dueOf(g,t.from);if(d&&daysTo(d,now)<0)late++;if(t.to===me)owedBy.push({gid:g.id,gname:g.name,gemoji:g.emoji,cur:g.cur,from:t.from,name:mName(g,t.from),amount:t.amount,due:d})})});
 owedBy.sort((x,y)=>(x.due||'9').localeCompare(y.due||'9')||y.amount-x.amount);return{cur,owedBy,late}}
function dueInfo(d){const n=daysTo(d);if(n<0)return{c:'late',t:(n===-1?T('late1'):T('lateN').replace('{n}',-n))};return{c:n<=3?'soon':'',t:T('dueBy')+' '+fdate(d)}}
function sdate(d){try{return new Date(d+'T12:00:00').toLocaleDateString(LOC,{day:'2-digit',month:'2-digit'})}catch(e){return d}}
if(typeof module!=='undefined')module.exports={shares,balances,settle,toCents,guess,meId,totals,daysTo};

/* ---- effets ---- */
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}
function confetti(){if(RM)return;const c=document.createElement('canvas'),W=c.width=innerWidth,H=c.height=innerHeight;c.className='cf';document.body.appendChild(c);const x=c.getContext('2d'),cols=['#27c06b','#f5a524','#e5604d','#4da3e5','#b06be5','#fff'];
 const P=Array.from({length:80},(_,i)=>({x:W/2+(Math.random()-.5)*100,y:H*.4,vx:(Math.random()-.5)*14,vy:-Math.random()*13-3,s:6+Math.random()*6,c:cols[i%6],r:Math.random()*6,vr:(Math.random()-.5)*.4})),t0=performance.now();
 (function f(t){const k=t-t0;x.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.4;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-k/1500);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});if(k<1500)requestAnimationFrame(f);else c.remove()})(t0)}
function animCount(){document.querySelectorAll('[data-count]').forEach(el=>{const to=+el.dataset.count,k=el.dataset.k,from=S.prev[k]||0;S.prev[k]=to;if(RM||from===to)return;const t0=performance.now();
 (function f(t){const p=Math.min(1,(t-t0)/700),e=1-Math.pow(1-p,3);el.textContent=money(Math.round(from+(to-from)*e),el.dataset.cur);if(p<1)requestAnimationFrame(f)})(t0)})}
const BADGES=[['b1','🥇'],['b5','💸'],['b2','🔟'],['b3','🎉'],['b4','🌍'],['b6','👯']];
function award(ids){const have=getB(),nw=ids.filter(i=>!have[i]);if(!nw.length)return;nw.forEach(i=>have[i]=Date.now());try{localStorage.setItem(BK,JSON.stringify(have))}catch(e){}
 const d=document.createElement('div');d.className='bp';d.innerHTML=nw.map(i=>'<div><span class="bi">'+BADGES.find(b=>b[0]===i)[1]+'</span> <b>'+esc(T('newBadge'))+'</b><br>'+esc(T('n_'+i))+'</div>').join('');document.body.appendChild(d);vib([10,40,10]);setTimeout(()=>d.remove(),2800)}
function checkBadges(){const gs=S.groups,ne=gs.reduce((a,g)=>a+real(g).length,0),ok={b1:gs.length>0,b5:ne>0,b2:ne>=10,b4:new Set(gs.map(g=>g.cur)).size>=3,b6:gs.some(g=>g.members.length>=5)};
 award(Object.keys(ok).filter(k=>ok[k]))}

/* ---- UI ---- */
function sheet(title,html){closeSheet();const o=document.createElement('div');o.className='ov';o.id='ov';o.innerHTML='<div class="sheet"><div class="row"><h3 class="grow">'+title+'</h3><button class="ib" aria-label="'+esc(T('cancel'))+'" onclick="closeSheet()">✕</button></div>'+html+'</div>';o.addEventListener('click',e=>{if(e.target===o)closeSheet()});document.body.appendChild(o)}
function closeSheet(){const o=$('#ov');if(o)o.remove()}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=RTL.includes(lang)?'rtl':'ltr';document.title=T('app');
 const g=G();$('#app').innerHTML=g?viewGroup(g):viewHome();animCount();
 if(S.fx){S.fx=0;confetti()}}
const st=i=>' style="--i:'+Math.min(i,10)+'"';
function viewHome(){
 let h='<header><h1>🧾 '+esc(T('app'))+'</h1><button class="ib" aria-label="'+esc(T('settings'))+'" onclick="settings()">⚙️</button></header>';
 if(!S.groups.length)return h+'<div class="hero"><div class="logo">💸</div><h2>'+T('welcome')+'</h2><div class="mut">'+T('welcomeTxt')+'</div><div class="ex">'+T('example')+'</div></div><button class="btn" onclick="groupForm()">'+T('first')+'</button><button class="btn sec" onclick="importFile()">📥 '+T('import')+'</button>';
 h+=homeCard()+'<div class="tabs">'+[['ppl','hPpl'],['grp','hGrp'],['act','hAct']].map(([k,n])=>'<button class="'+(S.home===k?'on':'')+'" onclick="setHome(\''+k+'\')">'+T(n)+'</button>').join('')+'</div>';
 if(S.home==='ppl')h+=viewPeople();else if(S.home==='act')h+=viewAct();else{
  S.groups.forEach((x,i)=>{const n=real(x).length,v=balances(x)[meId(x)]||0;h+='<div class="card row"'+st(i)+' onclick="openGroup(\''+x.id+'\')" style="cursor:pointer"><div class="emoji">'+esc(x.emoji)+'</div><div class="grow"><div class="big">'+esc(x.name)+'</div><div class="mut">'+x.members.length+' '+T('people')+' · '+n+' '+(n===1?T('exp1'):T('expenses').toLowerCase())+' · '+T('total')+' '+money(total(x),x.cur)+'</div></div><div style="text-align:end">'+(v?'<div class="big '+(v>0?'pos':'neg')+'">'+money(Math.abs(v),x.cur)+'</div><div class="mut">'+T(v>0?'forYou':'toGive')+'</div>':'<div class="pill">✔ '+T('even')+'</div>')+'</div></div>'});
  h+='<button class="btn" onclick="groupForm()">+ '+T('newGroup')+'</button><button class="btn sec" onclick="importFile()">📥 '+T('import')+'</button>'}
 return h}
function setHome(k){S.home=k;vib(10);render()}
function homeCard(){
 const t=totals(S.groups),ks=Object.keys(t.cur),po=ks.filter(k=>t.cur[k].pos>0),ne=ks.filter(k=>t.cur[k].neg>0);
 if(!po.length&&!ne.length)return '<div class="card tot"><div class="big" style="text-align:center">'+T('allClear')+'</div></div>'+(t.late?lateBadge(t.late):'');
 const ln=(arr,f,p,cls)=>arr.length?arr.map(k=>'<div class="huge '+cls+'" data-count="'+t.cur[k][f]+'" data-k="'+p+k+'" data-cur="'+k+'">'+money(t.cur[k][f],k)+'</div>').join(''):'<div class="huge mut">'+money(0,S.groups[0].cur)+'</div>';
 return '<div class="card tot"><div class="mut">'+T('owedTot')+'</div>'+ln(po,'pos','o','pos')+'<div class="mut" style="margin-top:12px">'+T('oweTot')+'</div>'+ln(ne,'neg','d','neg')+'</div>'+(t.late?lateBadge(t.late):'')}
/* une ligne par personne, même si elle est dans plusieurs groupes */
function people(){const m={};S.groups.forEach(g=>{const me=meId(g);if(!me)return;settle(balances(g)).forEach(t=>{const o=t.to===me?t.from:t.from===me?t.to:null;if(!o)return;
 const nm=mName(g,o),k=nm.trim().toLowerCase()+'|'+g.cur,p=m[k]||(m[k]={name:nm,cur:g.cur,v:0,items:[],due:''}),sg=t.to===me?1:-1,d=sg>0?dueOf(g,o):'';
 p.v+=sg*t.amount;if(d&&(!p.due||d<p.due))p.due=d;p.items.push({g,o,me,sg,a:t.amount,d})})});
 return Object.values(m).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9')||b.v-a.v)}
function viewPeople(){S.pp=people();if(!S.pp.length)return '<div class="card mut" style="text-align:center">'+T('noPpl')+'</div>';
 return S.pp.map((p,i)=>{const di=p.due?dueInfo(p.due):null,gs=new Set(p.items.map(x=>x.g.id)).size;
  return '<div class="card row"'+st(i)+' onclick="personSheet('+i+')" style="cursor:pointer">'+av(p.name.toLowerCase(),p.name,44)+'<div class="grow"><div style="font-weight:600">'+esc(p.name)+'</div><div class="mut">'+(gs>1?gs+' '+T('nGroups'):esc(p.items[0].g.emoji+' '+p.items[0].g.name))+'</div>'+(di?'<div class="due '+di.c+'">'+di.t+'</div>':'')+'</div><div style="text-align:end"><div class="big '+(p.v>0?'pos':p.v<0?'neg':'')+'">'+money(Math.abs(p.v),p.cur)+'</div><div class="mut">'+T(p.v>0?'owesYou':p.v<0?'youOwe':'even')+'</div></div></div>'}).join('')}
function personSheet(i){const p=S.pp[i];if(!p)return;
 let h='<div class="huge '+(p.v>0?'pos':'neg')+'" style="text-align:center;margin:10px 0">'+money(Math.abs(p.v),p.cur)+'</div><div class="mut" style="text-align:center">'+esc(p.name)+' '+T(p.v>0?'owesYou':'youOwe')+'</div>';
 p.items.forEach(x=>{const di=x.d?dueInfo(x.d):null;h+='<div class="card row" onclick="closeSheet();openGroup(\''+x.g.id+'\')" style="cursor:pointer"><div class="emoji sm">'+esc(x.g.emoji)+'</div><div class="grow"><div style="font-weight:600">'+esc(x.g.name)+'</div><div class="mut">'+T(x.sg>0?'owesYou':'youOwe')+'</div>'+(di?'<div class="due '+di.c+'">'+di.t+'</div>':'')+'</div><div class="big '+(x.sg>0?'pos':'neg')+'">'+money(x.a,p.cur)+'</div></div>'});
 if(p.v>0)h+='<button class="btn hot" onclick="nudge('+i+')">'+T('nudge')+'</button>';
 h+='<button class="btn" onclick="settlePerson('+i+')">'+T('settleAll')+'</button>';
 sheet(av(p.name.toLowerCase(),p.name,32)+' '+esc(p.name),h)}
function nudge(i){const p=S.pp[i],txt=T('nudgeTxt').replace('{n}',p.name).replace('{a}',money(p.v,p.cur)).replace('{g}',p.items.filter(x=>x.sg>0).map(x=>x.g.name).join(', '));vib(10);
 if(navigator.share)navigator.share({text:txt}).catch(()=>{});else location.href='https://wa.me/?text='+encodeURIComponent(txt)}
function settlePerson(i){const p=S.pp[i];if(!p)return;p.items.forEach(x=>{const f=x.sg>0?x.o:x.me,to=x.sg>0?x.me:x.o;x.g.expenses.push({id:uid(),title:T('refund'),amount:x.a,payer:f,split:[to],date:today(),tx:1});if(x.g.due)delete x.g.due[x.o]});
 vib([10,40,10]);S.fx=1;closeSheet();save();award(['b3']);render()}
function viewAct(){const a=[];S.groups.forEach(g=>g.expenses.forEach(e=>a.push({g,e})));a.sort((x,y)=>y.e.date.localeCompare(x.e.date)||y.e.id.localeCompare(x.e.id));
 if(!a.length)return '<div class="card mut" style="text-align:center">'+T('noAct')+'</div>';
 return a.slice(0,40).map(({g,e},i)=>'<div class="card row"'+st(i)+' onclick="openGroup(\''+g.id+'\')" style="cursor:pointer"><div class="emoji sm">'+(e.tx?'↔️':CATS[catOf(e)][0])+'</div><div class="grow"><div style="font-weight:600">'+(e.tx?esc(mName(g,e.payer))+' → '+esc(mName(g,e.split[0])):esc(e.title))+'</div><div class="mut">'+esc(g.emoji+' '+g.name)+' · '+fdate(e.date)+'</div></div><div class="big'+(e.tx?' pos':'')+'">'+money(e.amount,g.cur)+'</div></div>').join('')}
function lateBadge(n){return '<div class="lateb">⚠️ '+T('lateB').replace('{n}',n)+'</div>'}
function dueRow(g,id){const d=dueOf(g,id),di=d?dueInfo(d):null;
 return '<div class="row" style="margin-top:8px"><label class="btn sec sm dt" aria-label="'+esc(T('dueSet'))+'">📅 '+(d?'':T('dueSet'))+'<input type="date" value="'+d+'" onchange="setDue(\''+id+'\',this.value)"></label>'+(di?'<div class="due grow '+di.c+'">'+di.t+'</div><button class="ib" aria-label="'+esc(T('dueClr'))+'" onclick="setDue(\''+id+'\',\'\')">✕</button>':'')+'</div>'}
function setDue(id,v){const g=G();if(!g)return;g.due=g.due||{};if(/^\d{4}-\d{2}-\d{2}$/.test(v))g.due[id]=v;else delete g.due[id];vib(10);save();render()}
function setMe(id){const g=G();g.me=id;vib(10);save();render()}
function shareBtn(){return '<button class="btn hot" onclick="shareSummary()">📤 '+T('share')+'</button>'}
function viewGroup(g){
 const tot=total(g),tabs=[['exp','expenses'],['bal','balances'],['st','stats'],['mem','members']];
 let h='<header><button class="ib" onclick="openGroup(null)">'+(RTL.includes(lang)?'→':'←')+'</button><h1>'+esc(g.emoji)+' '+esc(g.name)+'</h1><button class="ib" onclick="groupForm(\''+g.id+'\')">✏️</button></header>';
 h+='<div class="tabs">'+tabs.map(([k,n])=>'<button class="'+(S.tab===k?'on':'')+'" onclick="setTab(\''+k+'\')">'+T(n)+'</button>').join('')+'</div>';
 if(S.tab==='exp'){
  h+='<div class="card row hi"><div class="grow mut">'+T('total')+'</div><div class="big" data-count="'+tot+'" data-k="t'+g.id+'" data-cur="'+g.cur+'">'+money(tot,g.cur)+'</div></div>';
  const ex=g.expenses.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
  if(!ex.length)h+='<div class="card mut" style="text-align:center">'+T('noExp')+'<br>'+T('emptyHint')+'</div>';
  ex.forEach((e,i)=>{h+='<div class="card row"'+st(i)+' onclick="expForm(\''+e.id+'\')" style="cursor:pointer"><div class="emoji sm">'+(e.tx?'↔️':CATS[catOf(e)][0])+'</div><div class="grow"><div style="font-weight:600">'+(e.tx?T('refund')+' — '+esc(mName(g,e.payer))+' → '+esc(mName(g,e.split[0])):esc(e.title))+'</div><div class="mut">'+(e.tx?'':T('paidByX')+' '+esc(mName(g,e.payer))+' · ')+fdate(e.date)+'</div></div><div class="big">'+money(e.amount,g.cur)+'</div></div>'});
  h+='<button class="fab" aria-label="'+esc(T('addExp'))+'" onclick="expForm()">+</button>';
 }else if(S.tab==='bal'){
  const b=balances(g),tr=settle(b),mx=Math.max(1,...g.members.map(m=>Math.abs(b[m.id]||0)));
  if(!tr.length&&real(g).length)h+='<div class="card party" onclick="confetti();vib(10)"><div style="font-size:54px">🎉</div><h2 style="margin:6px 0">'+T('allSettled')+' 🎉</h2><div class="mut">'+T('allSettledTxt')+'</div></div>';
  g.members.forEach((m,i)=>{const v=b[m.id]||0,w=Math.round(Math.abs(v)/mx*100);h+='<div class="card"'+st(i)+'><div class="row">'+av(m.id,m.name)+'<div class="grow" style="font-weight:600">'+esc(m.name)+'<div class="mut">'+(v>0?T('owed'):v<0?T('owes'):'')+'</div></div><div class="big '+(v>0?'pos':v<0?'neg':'')+'">'+(v>0?'+':'')+money(v,g.cur)+'</div></div><div class="bar"><div class="half l"><i class="neg-f" style="width:'+(v<0?w:0)+'%"></i></div><div class="half"><i class="pos-f" style="width:'+(v>0?w:0)+'%"></i></div></div></div>'});
  h+='<h3>'+T('simplified')+'</h3>';
  if(!tr.length)h+='<div class="card mut" style="text-align:center">'+T('settled')+'</div>';
  tr.forEach((t,i)=>{h+='<div class="card"'+st(i)+'><div class="row">'+mav(g,t.from,32)+'<span>→</span>'+mav(g,t.to,32)+'<div class="grow" style="font-weight:600">'+esc(mName(g,t.from))+' '+T('pays')+' '+esc(mName(g,t.to))+'</div></div><div class="row" style="margin-top:8px"><div class="big grow">'+money(t.amount,g.cur)+'</div><button class="btn sm" onclick="markPaid('+i+')">✔ '+T('markPaid')+'</button></div>'+dueRow(g,t.from)+'</div>'});
  h+=shareBtn()+'<button class="btn sec" onclick="exportGroup()">💾 '+T('export')+'</button>';
 }else if(S.tab==='st'){
  const ex=real(g);
  if(!ex.length)h+='<div class="card mut" style="text-align:center">'+T('noStats')+'</div>';
  else{
   const bk=banker(g),big=ex.reduce((a,e)=>e.amount>a.amount?e:a,ex[0]),cs={};ex.forEach(e=>{const k=catOf(e);cs[k]=(cs[k]||0)+e.amount});const cl=Object.keys(cs).sort((a,b)=>cs[b]-cs[a]),cm=cs[cl[0]];
   h+='<div class="card hi"><div class="mut">'+T('totalGroup')+'</div><div class="huge" data-count="'+tot+'" data-k="s'+g.id+'" data-cur="'+g.cur+'">'+money(tot,g.cur)+'</div><div class="mut" style="margin-top:6px">'+T('avgPer')+' : <b>'+money(Math.round(tot/Math.max(1,g.members.length)),g.cur)+'</b></div></div>';
   h+='<div class="card"'+st(1)+'><div class="mut" style="margin-bottom:8px">'+T('byCat')+'</div>'+cl.map(k=>'<div class="row" style="margin:8px 0"><span class="emoji sm">'+CATS[k][0]+'</span><div class="grow"><div class="row"><span class="grow">'+T(CATS[k][1])+'</span><b>'+money(cs[k],g.cur)+'</b></div><div class="bar"><div class="half" style="direction:ltr"><i class="pos-f" style="width:'+Math.round(cs[k]/cm*100)+'%"></i></div></div></div></div>').join('')+'</div>';
   if(bk)h+='<div class="card row"'+st(2)+'><div class="emoji">🏦</div><div class="grow"><div class="mut">'+T('banker')+'</div><div class="big">'+esc(bk.m.name)+'</div><div class="mut">'+T('hasPaid')+' '+money(bk.v,g.cur)+'</div></div>'+mav(g,bk.m.id,44)+'</div>';
   h+='<div class="card row"'+st(3)+'><div class="emoji">💥</div><div class="grow"><div class="mut">'+T('biggest')+'</div><div class="big">'+esc(big.title)+'</div><div class="mut">'+esc(mName(g,big.payer))+' · '+fdate(big.date)+'</div></div><div class="big">'+money(big.amount,g.cur)+'</div></div>';
  }
  h+=shareBtn();
 }else{
  g.members.forEach((m,i)=>{h+='<div class="card row"'+st(i)+'>'+av(m.id,m.name,44)+'<div class="grow big">'+esc(m.name)+'</div><button class="chip'+(m.id===meId(g)?' on':'')+'" onclick="setMe(\''+m.id+'\')">'+(m.id===meId(g)?T('meOn'):T('meBtn'))+'</button><button class="del" aria-label="'+T('del')+'" onclick="delMember(\''+m.id+'\')">🗑️</button></div>'});
  h+='<label>'+T('memberName')+'</label><div class="row"><input id="mn" class="grow" maxlength="30" onkeydown="if(event.key===\'Enter\')addMember()"><button class="btn sm" style="padding:15px 16px" onclick="addMember()">'+T('addMember')+'</button></div>';
  h+='<button class="btn sec" style="margin-top:24px" onclick="importFile()">📥 '+T('import')+'</button><button class="btn sec" onclick="exportGroup()">💾 '+T('export')+'</button>';
 }
 return h}
function openGroup(id){S.cur=id;S.tab='exp';render();scrollTo(0,0)}
function setTab(t){S.tab=t;vib(10);render()}
function setLang(v){try{v?localStorage.setItem(LK,v):localStorage.removeItem(LK)}catch(e){}location.reload()}
function settings(){const have=getB();
 sheet('⚙️ '+T('settings'),'<h3 style="margin:14px 0 8px">🏅 '+T('badges')+'</h3><div class="bg">'+BADGES.map(([i,e])=>'<div class="b'+(have[i]?' got':'')+'"><div class="bi">'+(have[i]?e:'🔒')+'</div><b>'+esc(T('n_'+i))+'</b><div class="mut" style="font-size:12px">'+esc(have[i]?T('d_'+i):T('locked')+' · '+T('d_'+i))+'</div></div>').join('')+'</div><label>🌐 '+T('langLbl')+'</label><select id="lg" onchange="setLang(this.value)"><option value=""'+(pref?'':' selected')+'>'+T('auto')+'</option>'+Object.keys(I18N_NAMES).map(k=>'<option value="'+k+'"'+(k===pref?' selected':'')+'>'+I18N_NAMES[k]+'</option>').join('')+'</select><a class="btn sec" href="privacy.html" style="text-decoration:none;text-align:center;margin-top:16px">🔒 '+T('privacy')+'</a>')}

/* ---- groupe ---- */
let GF={emoji:EMO[0],others:[]};
function groupForm(id){
 const g=id?S.groups.find(x=>x.id===id):null;GF={emoji:g?g.emoji:EMO[0],others:[]};
 const em=EMO.includes(GF.emoji)?EMO:[GF.emoji].concat(EMO.slice(0,11));
 sheet(g?T('editGroup'):T('newGroup'),'<input id="gn" maxlength="40" placeholder="'+esc(T('groupPh'))+'" value="'+esc(g?g.name:'')+'" style="margin-top:10px"><label>'+T('emoji')+'</label><div class="eg">'+em.map(e=>'<button type="button" data-e="'+esc(e)+'" class="'+(e===GF.emoji?'on':'')+'" onclick="pickEmoji(this)">'+e+'</button>').join('')+'</div><label>'+T('currency')+'</label><select id="gc">'+CURS.map(([s,c])=>'<option value="'+c+'"'+((g?g.cur:'EUR')===c?' selected':'')+'>'+s+' ('+c+')</option>').join('')+'</select>'
 +(g?'':'<label>'+T('yourName')+'</label><input id="gme" maxlength="30" value="'+esc(T('me'))+'"><label>'+T('others')+'</label><div class="chips" id="oc"></div><div class="row" style="margin-top:8px"><input id="gm" class="grow" maxlength="30" placeholder="'+esc(T('addPh'))+'" onkeydown="if(event.key===\'Enter\'){event.preventDefault();addOther()}"><button class="btn sm" style="padding:15px 18px" onclick="addOther()">+</button></div>')
 +'<button class="btn stick" onclick="saveGroup(\''+(id||'')+'\')">'+(g?T('save'):T('create'))+'</button>'+(g?'<button class="btn sec" style="color:var(--red)" onclick="delGroup(\''+id+'\')">🗑️ '+T('del')+'</button>':''))}
function pickEmoji(b){GF.emoji=b.dataset.e;vib(10);document.querySelectorAll('.eg button').forEach(x=>x.classList.toggle('on',x===b))}
function addOther(){const i=$('#gm'),v=i.value.trim();if(!v)return;GF.others.push(v);i.value='';vib(10);drawOthers();i.focus()}
function rmOther(k){GF.others.splice(k,1);drawOthers()}
function drawOthers(){$('#oc').innerHTML=GF.others.map((n,k)=>'<span class="chip on">'+av(n,n,28)+esc(n)+' <b onclick="rmOther('+k+')" style="padding:0 4px;cursor:pointer">×</b></span>').join('')}
function saveGroup(id){
 const name=$('#gn').value.trim();if(!name){toast(T('nameReq'));return}const emoji=GF.emoji||'💰',cur=$('#gc').value;
 if(id){const g=S.groups.find(x=>x.id===id);Object.assign(g,{name,emoji,cur})}
 else{const p=$('#gm').value.trim();if(p)GF.others.push(p);const me=$('#gme').value.trim()||T('me');
  const g={id:uid(),name,emoji,cur,members:[me].concat(GF.others).map(n=>({id:uid(),name:n.slice(0,30)})),expenses:[]};S.groups.push(g);S.cur=g.id;S.tab='exp'}
 vib(10);save();closeSheet();render()}
function delGroup(id){if(!confirm(T('delGroupQ')))return;S.groups=S.groups.filter(x=>x.id!==id);S.cur=null;save();closeSheet();render()}
function addMember(){const g=G(),v=$('#mn').value.trim();if(!v)return;g.members.push({id:uid(),name:v});vib(10);save();render();const i=$('#mn');if(i)i.focus()}
function delMember(id){const g=G();if(g.expenses.some(e=>e.payer===id||e.split.includes(id))){alert(T('memberUsed'));return}g.members=g.members.filter(m=>m.id!==id);save();render()}

/* ---- dépense ---- */
let XS;
function chipsRefresh(){document.querySelectorAll('[data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===XS.payer));document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',XS.split.has(b.dataset.s)));document.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===XS.cat))}
function pickPayer(id){XS.payer=id;vib(10);chipsRefresh()}
function togSplit(id){XS.split.has(id)?XS.split.delete(id):XS.split.add(id);vib(10);chipsRefresh()}
function allSplit(){XS.split=new Set(G().members.map(m=>m.id));chipsRefresh()}
function setCat(k){XS.cat=k;XS.manual=true;vib(10);chipsRefresh()}
function titleIn(){if(!XS.manual){XS.cat=guess($('#et').value);chipsRefresh()}}
function expForm(id){
 const g=G();if(!g.members.length){alert(T('noMem'));S.tab='mem';render();return}
 const e=id?g.expenses.find(x=>x.id===id):null;
 if(e&&e.tx){if(confirm(T('delExpQ'))){g.expenses=g.expenses.filter(x=>x.id!==id);save();render()}return}
 XS={payer:e?e.payer:g.members[0].id,split:new Set(e?e.split:g.members.map(m=>m.id)),cat:e?catOf(e):'o',manual:!!e};
 sheet(e?T('editExp'):T('addExp'),'<div class="amt"><input id="ea" inputmode="decimal" autocomplete="off" placeholder="0" value="'+(e?(e.amount/100).toFixed(2):'')+'"><span>'+esc(g.cur)+'</span></div>'
 +'<input id="et" maxlength="60" placeholder="'+esc(T('titlePh'))+'" value="'+esc(e?e.title:'')+'" oninput="titleIn()">'
 +'<div class="chips" style="margin-top:12px">'+Object.keys(CATS).map(k=>'<button type="button" class="chip cat" data-c="'+k+'" onclick="setCat(\''+k+'\')">'+CATS[k][0]+' '+T(CATS[k][1])+'</button>').join('')+'</div>'
 +'<label>'+T('paidBy')+'</label><div class="chips">'+g.members.map(m=>'<button type="button" class="chip" data-p="'+m.id+'" onclick="pickPayer(\''+m.id+'\')">'+av(m.id,m.name,28)+esc(m.name)+'</button>').join('')+'</div>'
 +'<label>'+T('splitAmong')+' <a href="#" onclick="event.preventDefault();allSplit()" style="color:var(--acc2)">('+T('allBtn')+')</a></label><div class="chips">'+g.members.map(m=>'<button type="button" class="chip" data-s="'+m.id+'" onclick="togSplit(\''+m.id+'\')">'+av(m.id,m.name,28)+esc(m.name)+'</button>').join('')+'</div>'
 +'<label>'+T('date')+'</label><input id="ed" type="date" value="'+(e?e.date:today())+'">'
 +'<button class="btn stick" onclick="saveExp(\''+(id||'')+'\')">✔ '+T('save')+'</button>'+(e?'<button class="btn sec" style="color:var(--red)" onclick="delExp(\''+id+'\')">🗑️ '+T('del')+'</button>':''));
 chipsRefresh();const a=$('#ea');if(a&&!e)a.focus()}
function saveExp(id){
 const g=G(),amount=toCents($('#ea').value),payer=XS.payer,split=g.members.map(m=>m.id).filter(i=>XS.split.has(i)),date=$('#ed').value||today(),cat=XS.cat,title=$('#et').value.trim()||T(CATS[cat][1]);
 if(!amount||!split.length){toast(T('need'));return}
 if(id)Object.assign(g.expenses.find(x=>x.id===id),{title,amount,payer,split,date,cat});else g.expenses.push({id:uid(),title,amount,payer,split,date,cat});
 vib(10);save();closeSheet();render()}
function delExp(id){if(!confirm(T('delExpQ')))return;const g=G();g.expenses=g.expenses.filter(x=>x.id!==id);save();closeSheet();render()}
function markPaid(i){const g=G(),t=settle(balances(g))[i];if(!t)return;g.expenses.push({id:uid(),title:T('refund'),amount:t.amount,payer:t.from,split:[t.to],date:today(),tx:1});vib(10);
 if(g.due&&!settle(balances(g)).some(x=>x.from===t.from))delete g.due[t.from];
 if(!settle(balances(g)).length){S.fx=1;save();award(['b3'])}else save();render()}
function summaryText(g){
 const b=balances(g),tr=settle(b),tot=total(g),bk=banker(g);
 let s=g.emoji+' '+g.name+'\n💰 '+T('total')+': '+money(tot,g.cur)+'\n📊 '+T('avgPer')+': '+money(Math.round(tot/Math.max(1,g.members.length)),g.cur)+'\n\n';
 g.members.forEach(m=>{const v=b[m.id]||0;s+=(v>0?'🟢':v<0?'🔴':'⚪')+' '+m.name+': '+(v>0?'+':'')+money(v,g.cur)+'\n'});
 s+='\n🔁 '+T('simplified')+'\n'+(tr.length?tr.map(t=>'👉 '+mName(g,t.from)+' '+T('pays')+' '+mName(g,t.to)+': '+money(t.amount,g.cur)+(dueOf(g,t.from)?' — '+T('before')+' '+sdate(dueOf(g,t.from)):'')).join('\n'):'🎉 '+T('allSettled'));
 if(bk)s+='\n\n🏦 '+T('banker')+': '+bk.m.name;
 return s+'\n\n'+T('app')+' — https://mouns00.github.io/qdq/'}
async function shareSummary(){
 const txt=summaryText(G());
 try{if(navigator.share){await navigator.share({title:T('app'),text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{const w=window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');if(w)return}catch(e){}
 try{await navigator.clipboard.writeText(txt);toast(T('copied'))}catch(e){prompt(T('copied'),txt)}}
function exportGroup(){
 const g=G();if(!g)return;const blob=new Blob([JSON.stringify({app:'qdq',v:1,group:g},null,1)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(g.name.replace(/[^\w\-]+/g,'_')||'groupe')+'.qdq.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const sid=x=>String(x).replace(/[^\w-]/g,'');
function importFile(){
 const i=document.createElement('input');i.type='file';i.accept='.json,application/json';
 i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{
  const j=JSON.parse(r.result),g=j.group;
  if(j.app!=='qdq'||!g||!Array.isArray(g.members)||!Array.isArray(g.expenses)||typeof g.name!=='string')throw 0;
  const ok=CURS.some(c=>c[1]===g.cur);
  const clean={id:sid(g.id||uid()),name:g.name.slice(0,40),emoji:String(g.emoji||'💰').slice(0,4),cur:ok?g.cur:'EUR',
   members:g.members.map(m=>({id:sid(m.id),name:String(m.name).slice(0,30)})),me:g.me?sid(g.me):undefined,due:Object.fromEntries(Object.entries(g.due&&typeof g.due==='object'?g.due:{}).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(v)).map(([k,v])=>[sid(k),v])),
   expenses:g.expenses.map(e=>({id:sid(e.id||uid()),title:String(e.title||'').slice(0,60),amount:Math.round(+e.amount)||0,payer:sid(e.payer),split:(e.split||[]).map(sid),date:String(e.date||today()).slice(0,10),cat:CATS[e.cat]?e.cat:undefined,tx:e.tx?1:undefined}))};
  const k=S.groups.findIndex(x=>x.id===clean.id);if(k>=0)S.groups[k]=clean;else S.groups.push(clean);
  S.cur=clean.id;S.tab='exp';save();render();toast(T('imported'))}catch(e){toast(T('bad'))}};r.readAsText(f)};
 i.click()}
if(typeof document!=='undefined'){
 load();render();
 if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}

/* Owner desktop layout only. No business data, API or authentication changes. */
(()=>{'use strict';
 const U=window.DPRO_UI, navHost=document.getElementById('nav'), app=document.getElementById('app'), side=document.querySelector('.topbar'), toggle=document.getElementById('owner-menu-toggle');
 if(!U||!navHost||!app||!side||!toggle)return;
 const oldNav=U.nav, items=[['dashboard','案件・報告一覧'],['inquiries','受付BOX'],['inquiryDetail','受付・案件化'],['cases','案件ボード'],['detail','案件詳細'],['reports','報告承認']];
 const extra=[['overview','ダッシュボード'],...(U.demo?[['receiptDemo','受付BOX']]:[]),['calendar','カレンダー'],['customers','顧客管理'],['properties','物件・現場管理'],['staff','スタッフ管理'],['settings','会社・事業所設定'],['actions','未完了・期限超過'],['quotes','見積管理'],['recurring','定期防除管理'],['reportsAll','報告書一覧']];
 let selected=U.demo&&U.qs.get('view')==='receiptDemo'&&!U.qs.has('r13cTour')?'receiptDemo':(['cases','detail','reports'].includes(U.qs.get('view'))&&!U.qs.has('r13cTour'))?U.qs.get('view'):(!U.qs.has('view')&&!U.qs.has('r13cTour'))?'overview':'dashboard';
 const heading=document.querySelector('#owner-dashboard-title h1');
 const labels=Object.fromEntries([...items,...extra]);
 function syncScreen(){
  const ready=!!window.PestOwnerAdmin?.isReady();
  document.body.dataset.ownerReady=String(ready);
  document.body.dataset.ownerScreen=ready?selected:'legacy';
  document.body.dataset.ownerScreenType=ready&&extra.some(([x])=>x===selected)?'admin':'legacy';
  if(heading){const title=ready?(labels[selected]||'ダッシュボード'):'ダッシュボード';if(heading.textContent!==title)heading.textContent=title;}
  const sections=Array.from(app.children).filter(e=>e.tagName==='SECTION');
  for(const section of sections){let kind='other';if(section===target('cases'))kind='cases';else if(section===target('detail'))kind='detail';else if(section===target('reports'))kind='reports';else if(section===target('inquiries'))kind='inquiries';else if(section===target('inquiryDetail'))kind='inquiryDetail';else if(section.matches('.grid.grid-3'))kind='summary';section.dataset.ownerSection=kind;}
 }
 const findHeading=(title)=>Array.from(app.querySelectorAll('section')).find(s=>s.querySelector('h2')?.textContent.trim()===title)||null;
 function target(key){switch(key){case'dashboard':return document.getElementById('owner-dashboard-title');case'inquiries':return document.getElementById('inquiries')?.closest('section');case'inquiryDetail':return document.getElementById('inquiry-detail');case'cases':return document.getElementById('r9-demo-cases')||findHeading('案件ボード');case'detail':return document.getElementById('detail');case'reports':return document.getElementById('r9-demo-reports')||document.getElementById('reports')?.closest('section');default:return null;}}
 function sync(){syncScreen();navHost.querySelectorAll('[data-owner-jump]').forEach(b=>{const k=b.dataset.ownerJump;b.hidden=extra.some(([x])=>x===k)?!window.PestOwnerAdmin?.isReady():!target(k);b.setAttribute('aria-current',k===selected?'location':'false');});}
 function closeMenu(){side.dataset.menuOpen='false';toggle.setAttribute('aria-expanded','false');}
 function select(key){if(window.PestOwnerAdmin?.isBusy?.())return;if(extra.some(([x])=>x===key)){if(!window.PestOwnerAdmin?.isReady())return;selected=key;sync();closeMenu();window.PestOwnerAdmin.show(key);return;}const t=target(key);if(!t)return;if(U.demo&&window.PestOwnerAdmin?.needsLegacyReload?.()){location.assign('owner.html?demo=1&view='+encodeURIComponent(key));return;}window.PestOwnerAdmin?.hide();selected=key;sync();closeMenu();t.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'});}
 U.nav=()=>{const t=document.createElement('template');t.innerHTML=oldNav();const n=t.content.querySelector('.nav');if(!n)return t.innerHTML;
 const support=n.querySelector('[data-r13-entry]');if(!support)return t.innerHTML;
 const links=document.createElement('div');links.className='owner-nav-scroll';const group=document.createElement('div');group.className='owner-nav-group';group.innerHTML='<p class="owner-nav-label">業務管理</p>';
 for(const [key,label] of [...extra,...items]){const b=document.createElement('button');b.type='button';b.dataset.ownerJump=key;b.textContent=label;b.hidden=extra.some(([x])=>x===key)?!window.PestOwnerAdmin?.isReady():!target(key);b.setAttribute('aria-current',key===selected?'location':'false');group.append(b);}
 links.append(group);const other=document.createElement('div');other.className='owner-nav-group';other.innerHTML='<p class="owner-nav-label">関連画面</p>';
 Array.from(n.children).forEach(e=>{if(e===support)return;if(e.matches('a[href^="owner.html"]')){e.remove();return;}other.append(e);});links.append(other);n.append(links,support);return t.innerHTML;};
 navHost.addEventListener('click',e=>{const b=e.target.closest('[data-owner-jump]');if(b){e.preventDefault();select(b.dataset.ownerJump);}});
 toggle.addEventListener('click',()=>{const open=side.dataset.menuOpen!=='true';side.dataset.menuOpen=String(open);toggle.setAttribute('aria-expanded',String(open));});
 const watch=new MutationObserver(()=>sync());watch.observe(app,{childList:true,subtree:true});
 const navWatch=new MutationObserver(()=>sync());navWatch.observe(navHost,{childList:true,subtree:true});
 document.addEventListener('pest-admin-ready',sync);closeMenu();sync();
})();

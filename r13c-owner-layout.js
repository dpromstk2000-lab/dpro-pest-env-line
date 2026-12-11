/* Owner desktop layout only. No business data, API or authentication changes. */
(()=>{'use strict';
 const U=window.DPRO_UI, navHost=document.getElementById('nav'), app=document.getElementById('app'), side=document.querySelector('.topbar'), toggle=document.getElementById('owner-menu-toggle');
 if(!U||!navHost||!app||!side||!toggle)return;
 const oldNav=U.nav, items=[['dashboard','ダッシュボード'],['inquiries','受付BOX'],['inquiryDetail','受付・案件化'],['cases','案件ボード'],['detail','案件詳細'],['reports','報告承認']];
 let selected='dashboard';
 const findHeading=(title)=>Array.from(app.querySelectorAll('section')).find(s=>s.querySelector('h2')?.textContent.trim()===title)||null;
 function target(key){switch(key){case'dashboard':return document.getElementById('owner-dashboard-title');case'inquiries':return document.getElementById('inquiries')?.closest('section');case'inquiryDetail':return document.getElementById('inquiry-detail');case'cases':return document.getElementById('r9-demo-cases')||findHeading('案件ボード');case'detail':return document.getElementById('detail');case'reports':return document.getElementById('r9-demo-reports')||document.getElementById('reports')?.closest('section');default:return null;}}
 function sync(){navHost.querySelectorAll('[data-owner-jump]').forEach(b=>{const k=b.dataset.ownerJump;b.hidden=!target(k);b.setAttribute('aria-current',k===selected?'location':'false');});}
 function closeMenu(){side.dataset.menuOpen='false';toggle.setAttribute('aria-expanded','false');}
 function select(key){const t=target(key);if(!t)return;selected=key;sync();closeMenu();t.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'});}
 U.nav=()=>{const t=document.createElement('template');t.innerHTML=oldNav();const n=t.content.querySelector('.nav');if(!n)return t.innerHTML;
 const support=n.querySelector('[data-r13-entry]');if(!support)return t.innerHTML;
 const links=document.createElement('div');links.className='owner-nav-scroll';const group=document.createElement('div');group.className='owner-nav-group';group.innerHTML='<p class="owner-nav-label">業務管理</p>';
 for(const [key,label] of items){const b=document.createElement('button');b.type='button';b.dataset.ownerJump=key;b.textContent=label;b.hidden=!target(key);b.setAttribute('aria-current',key===selected?'location':'false');group.append(b);}
 links.append(group);const other=document.createElement('div');other.className='owner-nav-group';other.innerHTML='<p class="owner-nav-label">関連画面</p>';
 Array.from(n.children).forEach(e=>{if(e===support)return;if(e.matches('a[href^="owner.html"]')){e.remove();return;}other.append(e);});links.append(other);n.append(links,support);return t.innerHTML;};
 navHost.addEventListener('click',e=>{const b=e.target.closest('[data-owner-jump]');if(b){e.preventDefault();select(b.dataset.ownerJump);}});
 toggle.addEventListener('click',()=>{const open=side.dataset.menuOpen!=='true';side.dataset.menuOpen=String(open);toggle.setAttribute('aria-expanded',String(open));});
 const watch=new MutationObserver(()=>sync());watch.observe(app,{childList:true,subtree:true});
 const navWatch=new MutationObserver(()=>sync());navWatch.observe(navHost,{childList:true,subtree:true});
 closeMenu();sync();
})();

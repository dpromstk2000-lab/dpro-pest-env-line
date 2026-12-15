/* Dashboard navigation only: reuse the authorized Owner menu; never write data. */
(()=>{'use strict';
 const panel=document.getElementById('pest-admin-panel'),nav=document.getElementById('nav'),U=window.DPRO_UI;
 if(!panel||!nav||!U||!document.body.classList.contains('pest-owner'))return;
 const routes=Object.freeze({
  '本日の訪問・次回予定':['calendar','カレンダーを開く'],
  '新規相談':[U.demo?'receiptDemo':'inquiries','受付BOXを開く'],
  '未完了案件':['cases','案件ボードを開く'],
  '期限超過':['actions','未完了・期限超過を開く'],
  '定期契約':['recurring','定期防除管理を開く'],
  '報告確認待ち':['reports','報告承認を開く']
 });
 const style=document.createElement('style');style.textContent=`
 #pest-admin-panel button.pest-kpi-link {position:relative;display:block;width:100%;min-width:0;text-align:left;font:inherit;color:inherit;cursor:pointer;white-space:normal;overflow-wrap:anywhere;}
 #pest-admin-panel button.pest-kpi-link:hover {border-color:#28734f;background:#f3faf5;}
 #pest-admin-panel button.pest-kpi-link:focus-visible {outline:3px solid #28734f;outline-offset:2px;}
 #pest-admin-panel button.pest-kpi-link:disabled {cursor:not-allowed;opacity:.65;}
 #pest-admin-panel .pest-kpi-hint {display:block;margin-top:8px;color:#17643b;font-size:.85rem;font-weight:600;}
 .pest-owner .pest-dashboard-return {display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:9px 15px;margin:0 0 12px;max-width:100%;border:1px solid #9cbba5;border-radius:8px;background:#eef7ef;color:#173e2a;font:inherit;font-weight:700;cursor:pointer;white-space:normal;text-align:left;}
 .pest-owner .pest-dashboard-return:hover {background:#dceee0;}
 .pest-owner .pest-dashboard-return:focus-visible {outline:3px solid #28734f;outline-offset:2px;}
 .pest-owner:has(.r13-tour:not([hidden])) .pest-dashboard-return {display:none;}
 @media print {.pest-owner .pest-dashboard-return {display:none!important;}}
 `;document.head.append(style);
 let todayPending=false,timer=0;
 function menu(key){return nav.querySelector('[data-owner-jump="'+key+'"]');}
 function clearToday(){todayPending=false;clearTimeout(timer);}
 const back=document.createElement('button');back.type='button';back.className='pest-dashboard-return';back.dataset.pestDashboardReturn='';back.textContent='← ダッシュボードに戻る';
 const app=document.getElementById('app'),heading=document.getElementById('owner-dashboard-title');
 function syncReturn(){
  const screen=document.body.dataset.ownerScreen,home=menu('overview');
  if(!window.PestOwnerAdmin?.isReady?.()||!home||home.hidden||!screen||screen==='overview'||screen==='legacy'){back.remove();return;}
  const legacy={cases:'#r9-demo-cases, [data-owner-section="cases"]',detail:'#detail',reports:'#r9-demo-reports, [data-owner-section="reports"]',inquiries:'[data-owner-section="inquiries"]',inquiryDetail:'#inquiry-detail'};
  const host=document.body.dataset.ownerScreenType==='admin'?panel:(legacy[screen]?app?.querySelector(legacy[screen]):heading);
  if(!host){back.remove();return;}
  if(back.parentElement!==host)host.prepend(back);
 }
 back.addEventListener('click',()=>{const home=menu('overview');if(!home||home.hidden||window.PestOwnerAdmin?.isBusy?.())return;clearToday();home.click();});
 function enhance(){
  syncReturn();
  if(document.body.dataset.ownerScreen==='overview'&&!panel.hidden){
   for(const kpi of panel.querySelectorAll('.admin-kpi')){
    const card=kpi.closest('.card');if(!card||card.matches('button'))continue;
    const label=card.querySelector('.muted')?.textContent.trim();if(!Object.hasOwn(routes,label))continue;
    const [key,hint]=routes[label],button=document.createElement('button');button.type='button';button.className=card.className+' pest-kpi-link';button.dataset.pestKpiTarget=key;
    while(card.firstChild)button.append(card.firstChild);
    const h=document.createElement('span');h.className='pest-kpi-hint';h.textContent=hint+' →';button.append(h);card.replaceWith(button);
   }
   for(const b of panel.querySelectorAll('button[data-pest-kpi-target]')){const m=menu(b.dataset.pestKpiTarget);b.disabled=!m||m.hidden;}
  }
  if(todayPending){
   if(document.body.dataset.ownerScreen!=='calendar'){clearToday();return;}
   const today=panel.querySelector('[data-admin-action="today"]'),day=panel.querySelector('[data-admin-action="mode"][data-id="day"]');
   if(today&&day&&!window.PestOwnerAdmin?.isBusy?.()){
    clearToday();today.click();panel.querySelector('[data-admin-action="mode"][data-id="day"]')?.click();
   }
  }
 }
 panel.addEventListener('click',ev=>{
  const b=ev.target.closest('button[data-pest-kpi-target]');if(!b||b.disabled||window.PestOwnerAdmin?.isBusy?.())return;
  const key=b.dataset.pestKpiTarget,m=menu(key);if(!m||m.hidden)return;
  clearToday();m.click();if(key==='calendar'&&document.body.dataset.ownerScreen==='calendar'){todayPending=true;timer=setTimeout(clearToday,5000);enhance();}
 });
 new MutationObserver(enhance).observe(panel,{childList:true,subtree:true});
 if(app)new MutationObserver(enhance).observe(app,{childList:true,subtree:true});
 new MutationObserver(enhance).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 new MutationObserver(enhance).observe(document.body,{attributes:true,attributeFilter:['data-owner-screen']});
 document.addEventListener('pest-admin-ready',enhance);enhance();
})();

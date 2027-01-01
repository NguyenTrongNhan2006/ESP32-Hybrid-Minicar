// Giao diện: bảng bên, điện thoại, nhật ký. Mọi số lấy từ mô hình và firmware đang chạy.
import {$,nf,clamp,PI} from './core.js';
import {A,setView,angle,focus,ANG,phase} from './view.js';
import {view,parts,applyView,MASS} from './car.js';
import {S,K,rpm,flt,ign} from './phys.js';
import {esp,pulse,level,relayOut,PIN,execNow} from './esp.js';
import {ph,net,arm,hold,slide,phoneStop} from './phone.js';
import {M,CHECK,WHY,sec,log,mark,hang,userStop,resume,wantMode,key,restart,go} from './ops.js';
import {pullCord} from './phys.js';
import {INFO,ORDER,WEIGHT,TWO,ESPEC,ECNC,GPIO} from './data.js';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}, T=(id,x)=>{const e=$(id);if(e&&e.textContent!==x)e.textContent=x}, P=(id,v)=>$(id).setAttribute('aria-pressed',!!v), rnd=(v,n)=>(Math.round(v/n)*n);
const seg=(id,L,f)=>{for(const [v,t] of L){const b=el('button','',t);b.dataset.v=v;b.onclick=()=>f(v);$(id).append(b)}}, mk=(id,v)=>{for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset.v==v)};
export const weight=WEIGHT(MASS),total=weight.reduce((a,b)=>a+b[1],0);K.m=Math.round(total*10)/10;
/* ---------- tab và góc nhìn ---------- */
export function tab(t,keep){A.tab=t;for(const b of $('tabs').children)b.setAttribute('aria-selected',b.dataset.t==t);for(const k of['run','car','eng','ele'])$('t-'+k).hidden=k!=t;if(!keep){if(t=='car'&&A.view!='hw')go2('hw');if(t=='eng'&&A.view!='eng')go2('eng');if(t=='run'&&(A.view=='hw'||A.view=='eng'))go2('chase');if(t=='ele'&&A.view=='eng')go2('chase')}}
export function go2(v){setView(v);mk('views',v);mk('angs','iso')}
export const views=v=>{go2(v);if(v=='hw')tab('car',1);else if(v=='eng')tab('eng',1);else if(A.tab=='car'||A.tab=='eng')tab('run',1)};
/* ---------- linh kiện ---------- */
export function pick(id){A.part=id;const c=$('info');c.textContent='';for(const b of $('pl').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.p==id);if(!id){c.append(el('p','m','Bấm vào một linh kiện trên xe hoặc trong danh sách.'));return}
  const [t,img,L]=INFO[id],h=el('div','sp');h.append(el('h3','',parts[id].n),el('span','tag '+(t=='doc'?'doc':'est'),t=='doc'?'Theo repo':'Estimated'));c.append(h);if(img){const i=el('img');i.src='assets/img/'+img+'.jpg';i.alt='Ảnh '+parts[id].n;c.append(i)}const u=el('ul','dot');for(const x of L)u.append(el('li','',x));c.append(u)}
/* ---------- dựng bảng ---------- */
export function build(dim){
  seg('views',[['chase','Theo xe'],['top','Từ trên'],['hw','Xem xe'],['eng','Máy xăng']],views);mk('views','chase');
  for(const b of $('tabs').children)b.onclick=()=>tab(b.dataset.t);
  seg('auto',[['1','Tự chạy 2 vòng'],['0','Tự lái']],v=>{restart(v=='1',v=='1'?'gas':M.mode);A.run=false;if(v=='0'){go();A.run=true}all()});
  seg('pm',[['gas','Máy xăng'],['ele','Motor điện']],v=>{if(!wantMode(v))flash('Chỉ đổi khi STOPPED, xe đứng yên và máy xăng đã tắt.');all()});
  for(const [k,t] of CHECK){const l=el('li','');l.id='c-'+k;l.append(el('span','',t),el('em',''));$('chk').append(l)}
  $('arm').onclick=()=>arm()||0;$('hold').onclick=()=>{if(ph.held)userStop();else hold()};$('stop').onclick=userStop;$('pull').onclick=()=>{if(S.v<.05)pullCord()};
  for(const [i,k] of[['iS','steer'],['iG','gas'],['iE','esc']])$(i).oninput=e=>{if(!M.auto)slide(k,+e.target.value)};$('iS').onchange=()=>{if(!M.auto)slide('steer',90)};
  const jam=v=>{const was=net.loss;net.loss=v;if(v>0&&!was){mark('bắt đầu nhiễu');log('Gây nhiễu Wi-Fi '+Math.round(v*100)+' %','bad')}else if(!v&&was)log('Hết nhiễu Wi-Fi')};
  $('f-jam').onclick=()=>{jam(net.loss>0?0:1);all()};$('iJ').oninput=e=>{jam(e.target.value/100);all()};
  $('f-es').onclick=()=>{esp.estop=esp.estop?0:1;if(esp.estop){mark('nhấn E-Stop');log('Nhấn E-Stop','bad')}else log('Nhả E-Stop, xe không tự chạy lại');all()};
  $('f-low').onclick=()=>{flt.low=!flt.low;if(flt.low){mark('pin yếu');log('Pin 3S tụt còn khoảng 9,3 V','bad')}else log('Đã thay pin đầy');all()};
  $('f-rel').onclick=()=>{flt.relay=!flt.relay;log(flt.relay?'Tiếp điểm relay bị dính: relay không còn ngắt được CDI':'Relay hoạt động lại',flt.relay?'bad':'');all()};$('f-hang').onclick=hang;
  $('f-brk').onclick=()=>{K.brake=!K.brake;all()};
  seg('modes',[['ext','Lắp xong'],['exp','Tách cụm'],['chas','Khung gầm'],['drive','Truyền động']],v=>{view.mode=v;if(A.view!='hw')go2('hw');setView('hw');mk('modes',v);mk('angs','iso')});mk('modes','ext');
  seg('angs',Object.entries(ANG).map(([k,a])=>[k,a[0]]),v=>{if(A.view!='hw')go2('hw');angle(v);mk('angs',v)});mk('angs','iso');
  $('wiresT').onclick=()=>{view.wires=!view.wires;applyView();all()};$('labT').onclick=()=>{A.lab=!A.lab;all()};$('swT').onclick=()=>{A.sw=!A.sw;if(A.sw&&A.view!='hw')go2('hw');all()};$('bump').onclick=()=>{if(A.view!='hw')go2('hw');A.bump=2.2};
  const mm=v=>Math.round(v*1000)+' mm';for(const [t,v] of[['Dài',mm(dim.l)],['Rộng',mm(dim.w)],['Cao, không anten',mm(dim.h)],['Trục cơ sở',mm(K.wb)],['Bánh',mm(dim.r*2)],['Nặng, ước tính',nf(K.m,1)+' kg']]){const d=el('div');d.append(el('dt','',t),el('dd','',v));$('dim').append(d)}
  for(const [g,L] of ORDER){$('pl').append(el('div','grpn',g));for(const id of L){const b=el('button','',parts[id].n);b.dataset.p=id;b.style.setProperty('--c',parts[id].c);b.onclick=()=>{pick(id);if(A.view=='hw')focus(id)};$('pl').append(b)}}
  const kv=(id,L,f=x=>x)=>{for(const [a,b] of L){const d=el('div');d.append(el('span','',a),el('b','',f(b)));$(id).append(d)}};kv('wt',weight,v=>nf(v,2)+' kg');{const d=el('div','tot');d.append(el('span','','Tổng'),el('b','',nf(total,1)+' kg'));$('wt').append(d)}kv('es',ESPEC);kv('ec',ECNC);
  for(const [a,b] of TWO){const l=el('li');l.append(el('b','',a),el('span','',b));$('ph5').append(l)}
  $('iA').oninput=e=>{A.eng.play=false;A.eng.a=e.target.value*PI/180;all()};$('ePlay').onclick=()=>{A.eng.play=!A.eng.play;all()};$('eSlow').onclick=()=>{A.eng.rate=Math.max(.1,A.eng.rate/1.6);A.eng.play=true;all()};$('eFast').onclick=()=>{A.eng.rate=Math.min(3.6,A.eng.rate*1.6);A.eng.play=true;all()};$('eFire').onclick=()=>{A.eng.fire=!A.eng.fire;all()};
  {const r=el('tr');for(const x of['GPIO','Nối tới','Đang xuất'])r.append(el('th','',x));$('io').append(r);for(const [k,n,t] of GPIO){const q=el('tr'),v=el('td','','');v.id='io-'+k;q.append(el('td','',n),el('td','',t),v);$('io').append(q)}}
  $('iX').oninput=e=>T('oX',e.target.value+' µs');$('iX').onchange=e=>{if(esp.st.state=='STOPPED'){execNow('SET ESCMAX '+e.target.value);log('SET ESCMAX '+e.target.value+': '+esp.st.message.split('\n')[0])}else{flash('SET chỉ nhận khi STOPPED.');e.target.value=esp.st.esc_max}};
  rail();pick(null);all()}
let fl=0;export const flash=x=>{$('tip').textContent=x;$('tip').hidden=false;fl=performance.now()+3200};
/* ---------- sơ đồ nguồn ---------- */
function rail(){const NS='http://www.w3.org/2000/svg',s=$('rail'),n=(t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)k=='style'?e.setAttribute('style',a[k]):e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;s.append(e);return e};
  const B=(x,y,w,h,c,t,id,q)=>{n('rect',{x,y,width:w,height:h,rx:7,style:'--c:'+c});n('text',{x:x+10,y:y+20},t);if(id)n('text',{x:x+10,y:y+40,class:'v',id:'r-'+id},'');if(q)n('text',{x:x+10,y:y+h-9,class:'q'},q)};
  n('path',{d:'M52 72 V212 M52 102 H104 M52 157 H104 M52 212 H104',style:'--c:#e5352b'});n('path',{d:'M214 102 H232',style:'--c:#1f8fff'});n('path',{d:'M214 157 H232',style:'--c:#ff8a2a'});n('path',{d:'M214 212 H232',style:'--c:#e0a400'});
  B(4,6,340,62,'#e5352b','Pin LiPo 3S 2200 mAh','bat');B(104,78,110,48,'#1f8fff','ESC 120 A','esc');B(232,78,112,48,'#1f8fff','Motor','mot');B(104,133,110,48,'#ff8a2a','Buck 2','b2');B(232,133,112,48,'#ff8a2a','Hai servo','srv');B(104,188,110,48,'#e0a400','Buck 1','b1');B(232,188,112,48,'#e0a400','ESP32, relay','mcu');
  n('path',{d:'M84 296 H112 M204 296 H232',style:'--c:#d63fb0',class:'ig',id:'r-p1'});B(4,272,80,48,'#d63fb0','Pin lửa','ib');B(112,272,92,48,'#d63fb0','Opto, relay','ig');B(232,272,112,48,'#d63fb0','CDI, bugi','cdi');n('text',{x:4,y:260,class:'q'},'Vùng đánh lửa, cách ly quang với pin 3S')}
/* ---------- cập nhật ---------- */
export function all(){mk('auto',M.auto?'1':'0');mk('pm',M.mode);$('man').hidden=$('manH').hidden=M.auto;P('f-jam',net.loss>0);P('f-es',esp.estop);P('f-low',flt.low);P('f-rel',flt.relay);P('f-brk',K.brake);P('wiresT',view.wires);P('labT',A.lab);P('swT',A.sw);P('fast',A.rate>1);P('eFire',A.eng.fire);$('iJ').value=Math.round(net.loss*100);T('oJ',Math.round(net.loss*100)+' %');T('ePlay',A.eng.play?'Tạm dừng':'Chạy');
  T('eNote',A.eng.fire?'Giống lúc RUNNING: relay hút, Opto Kill thông, CDI có điện.':'Giống lúc STOP: CDI mất điện, piston chỉ còn bơm hoà khí rồi dừng.');update(true)}
let ln=null,ll=0;
export function update(force){const s=esp.up?esp.st.state:'RESET',gas=M.mode=='gas';
  T('run',A.run?'Tạm dừng':M.st=='done'?'Chạy lại':M.st=='halt'&&M.auto?'Chạy tiếp':'Chạy');T('spd',nf(S.v*3.6,1));T('rpm',gas||S.we>1?rnd(rpm(),50).toFixed(0):rnd(S.wm*9.549,50).toFixed(0));
  const st=$('st');if(st.dataset.s!=s||force){st.dataset.s=s;st.textContent='';st.append(s=='RESET'?'Khởi động lại':s,el('small','','FSM trong ESP32'))}
  const act=M.st!='ready'&&M.st!='done';$('mode').dataset.m=act?(M.st=='swap'?'':M.mode):'';T('mode',!act?(M.st=='done'?'Xong hai vòng':'Chưa chạy'):M.st=='swap'?'Đang chuyển':gas?'Máy xăng':'Motor điện');
  if(A.tab=='run'){const d=clamp(S.dist-M.lapS,0,50),r=M.res;
    for(const m of['gas','ele']){const on=M.auto&&M.lap==(m=='gas'?1:2)&&!r[m],b=$('l-'+m),w=r[m]?100:on?d*2:0;b.dataset.on=r[m]||on?1:0;b.querySelector('i').style.width=w.toFixed(1)+'%';const q=b.querySelector('span'),x=r[m]?sec(r[m].T):on?nf(d,1)+' m':'';if(q.textContent!=x)q.textContent=x}
    const c=M.chk;$('l-swap').dataset.on=c?1:0;const sq=$('l-swap').querySelector('span'),sx=!c?'':M.res.gas&&c.ok&&M.st!='swap'?'đạt':'đang kiểm tra';if(sq.textContent!=sx)sq.textContent=sx;for(const [k] of CHECK){const l=$('c-'+k),y=c&&c.c[k];l.className=y?'y':'';const e=l.lastChild,t=y?sec(y):'';if(e.textContent!=t)e.textContent=t}
    const p=ph.status,ps=$('pst'),pn=ph.lost?'MẤT SÓNG':p?p.state:'CHƯA KẾT NỐI';T('pst',pn);ps.className=p&&!ph.lost?pn:'';T('pbat',p?nf(p.battery_mv/1000,2)+' V':'');T('plink',ph.link);$('arm').disabled=M.auto||!ph.canArm;$('hold').disabled=M.auto||!ph.canHold;T('hold',ph.held?'ĐANG GIỮ RUN':'GIỮ ĐỂ RUN');$('hold').classList.toggle('on',ph.held);$('pull').hidden=M.auto||!gas;$('pull').disabled=S.v>.05||S.on||!!S.pull;
    $('iS').disabled=M.auto||!ph.en;$('iG').disabled=M.auto||!ph.en||!gas;$('iE').disabled=M.auto||!ph.en||gas;for(const [i,o,k,u] of[['iS','oS','steer','°'],['iG','oG','gas',' %'],['iE','oE','esc',' %']]){if(+$(i).value!=ph.v[k])$(i).value=ph.v[k];T(o,ph.v[k]+u)}
    if(M.log!==ln||M.log[0]?.t!==ll||force){ln=M.log;ll=M.log[0]?.t;const u=$('log');u.textContent='';for(const x of M.log.slice(0,40)){const l=el('li'),t=el('time','',nf(x.t/1000,2));l.append(t,el('span',x.k,x.x));u.append(l)}if(!M.log.length)u.append(el('li','','')),u.firstChild.append(el('span'),el('span','','Chưa có sự kiện.'))}}
  const H=M.halt,hc=$('haltC');hc.hidden=!H;if(H){const k=[H.r,H.t,H.end,H.eng,A.run].join();if(hc.dataset.k!=k){hc.dataset.k=k;hc.textContent='';hc.append(el('h3','',H.r=='TASK_WDT'?'Dừng vì watchdog reset ESP32':'Dừng vì '+(WHY[H.r]||H.r)));const u=el('div','kv'),a=(x,y)=>{const d=el('div');d.append(el('span','',x),el('b','',y));u.append(d)};a('Từ lúc '+H.c.x+' tới khi ESP32 dừng',sec(H.t-H.c.t));if(H.on)a('Máy xăng mất lửa',H.eng?sec(H.eng-H.c.t):'…');a('Xe đứng yên',H.end?sec(H.end-H.c.t):'…');a('Quãng đường trôi',H.end?nf(H.D,2)+' m':'…');a('Tốc độ lúc xảy ra',nf(H.c.v*3.6,1)+' km/h');hc.append(u);if(M.auto)hc.append(el('p','s','Gỡ lỗi rồi bấm Chạy tiếp. Xe không tự chạy lại, phải ARM và RUN từ đầu.'))}}
  if(A.tab=='eng'){const d=Math.round(phase.deg)%360;T('oA',d+'° sau điểm chết trên');if(document.activeElement!=$('iA')||A.eng.play)$('iA').value=d;[...$('ph5').children].forEach((l,i)=>l.classList.toggle('on',i==phase.ph))}
  if(A.tab=='ele'){const g=ign(),D=Math.max(0,pulse(PIN.ESC)-1500)/500;T('r-bat',`${nf(S.V,2)} V, ${nf(S.Ib,1)} A, còn ${Math.round(S.soc*100)} %`);T('r-esc',nf(D*S.I,1)+' A vào');T('r-mot',rnd(S.wm*9.549,50)+' v/ph');T('r-b2','6,90 V');T('r-srv','6,90 V');T('r-b1','5,05 V');T('r-mcu',esp.up?'5,05 V':'đang reset');T('r-ib','riêng');T('r-ig',g.opto&&g.relay?'thông':g.opto?'relay ngắt':g.relay?'Opto ngắt':'ngắt cả hai');T('r-cdi',g.opto&&g.relay?'có điện':'mất điện');$('r-p1').style.opacity=g.opto&&g.relay?1:.3;
    for(const [k,,,u] of GPIO){let v;if(!esp.up)v='high-Z';else if(u=='µs')v=pulse(PIN[k])+' µs';else if(k=='BAT')v=nf(esp.adc/1000,2)+' V';else if(k=='ESTOP')v=esp.estop?'LOW':'HIGH';else v=(k=='RELAY'?relayOut():level(PIN[k]))?'HIGH':'LOW';T('io-'+k,v)}if(document.activeElement!=$('iX')&&+$('iX').value!=esp.st.esc_max)$('iX').value=esp.st.esc_max;if(document.activeElement!=$('iX'))T('oX',esp.st.esc_max+' µs')}
  const b=$('ban'),bad=H&&M.st!='ready',txt=bad?'Fail-safe: '+(H.r=='TASK_WDT'?'watchdog reset ESP32':WHY[H.r]||H.r):esp.hang&&esp.up?'ESP32 treo, xe giữ lệnh cũ':M.st=='done'?`Xong hai vòng: xăng ${sec(M.res.gas.T)}, điện ${sec(M.res.ele.T)}`:'';b.hidden=!txt||A.view=='eng'||A.view=='hw';if(txt)T('ban',txt);b.classList.toggle('ok',M.st=='done'&&!bad);$('warn').classList.toggle('on',!!bad&&!H.end||!!(esp.hang&&esp.up));
  const tip=$('tip');if(performance.now()>fl){const x=A.view=='hw'||A.view=='eng'?'':M.st=='ready'?'Bấm Chạy: xe tự ARM, kéo dây, chạy một vòng xăng rồi một vòng điện.':M.st=='halt'&&H&&H.end?(net.loss>.5||esp.estop||flt.low?'Gỡ lỗi trong mục Thử fail-safe, rồi bấm Chạy tiếp.':'Bấm Chạy tiếp để ARM lại.'):M.auto&&M.hint&&M.st!='lap'?M.hint:!M.auto&&M.st=='man'&&!ph.held?(ph.canHold?'Bấm GIỮ ĐỂ RUN.':'Bấm ARM trên điện thoại.'):!M.auto&&ph.en&&gas&&!S.on?'Kéo dây nổ máy, cần kéo hai lần.':'';if(tip.textContent!=x)tip.textContent=x;tip.hidden=!x}}

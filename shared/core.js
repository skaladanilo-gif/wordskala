/* Skala Games — núcleo compartilhado: salas online (Supabase), som, avisos e dicionário */
(function(){
const SG=window.SG={};
SG.CFG={url:'https://mfdluedkflpggaojxljx.supabase.co',key:'sb_publishable_KNfscIWZUAT4BpbI00KZbQ_pG2GiI7P'};
const $=SG.$=id=>document.getElementById(id);
SG.store={get(k,d){try{const v=localStorage.getItem('ws_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('ws_'+k,JSON.stringify(v))}catch(e){}}};
SG.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
SG.clone=o=>JSON.parse(JSON.stringify(o));
SG.RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
SG.COLORS=['#C6F833','#EDEDED','#F2B035','#7CC4FA','#FF8A65'];
SG.GAMES={wordskala:{name:'WordSkala',path:'/wordskala/'},conecta:{name:'Conecta',path:'/conecta/'}};
let ME=SG.store.get('id',null);if(!ME){ME=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);SG.store.set('id',ME)}
SG.ME=ME;
SG.SB=null;try{if(window.supabase)SG.SB=window.supabase.createClient(SG.CFG.url,SG.CFG.key,{auth:{persistSession:false}})}catch(e){}
SG.norm=w=>String(w||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'');
SG.initial=n=>SG.esc((n||'?').trim().charAt(0).toUpperCase()||'?');

/* ---------- som ---------- */
let AC=null;SG.muted=SG.store.get('muted',false);
const tone=SG.tone=(f,d=.08,type='square',v=.06,when=0)=>{if(SG.muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}};
SG.sfx={key:()=>tone(520,.05,'triangle',.08),lock:()=>{tone(170,.1,'square',.07);tone(85,.14,'sine',.14,.02)},tick:()=>tone(880,.035,'square',.04),warn:()=>tone(1250,.06,'square',.07),
  buzz:()=>{tone(110,.45,'sawtooth',.09);tone(117,.45,'sawtooth',.07)},point:()=>{tone(660,.08,'triangle',.08);tone(990,.12,'triangle',.08,.07)},
  count:n=>tone(n?440:880,n?.12:.3,'triangle',.1),win:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,'triangle',.08,i*.12)),draw:()=>tone(300+Math.random()*500,.03,'triangle',.035),
  join:()=>{tone(600,.08,'triangle',.07);tone(900,.1,'triangle',.07,.08)},error:()=>tone(200,.14,'square',.06),level:()=>[392,523,659].forEach((f,i)=>tone(f,.16,'triangle',.08,i*.09))};
SG.vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
SG.bindSound=(btn,path)=>{const sync=()=>{path.style.display=SG.muted?'none':'';btn.setAttribute('aria-label',SG.muted?'Ligar som':'Desligar som')};btn.onclick=()=>{SG.muted=!SG.muted;SG.store.set('muted',SG.muted);sync();SG.sfx.key()};sync()};

/* ---------- avisos ---------- */
let tT=0;SG.toast=m=>{const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(tT);tT=setTimeout(()=>t.hidden=true,2400)};
SG.modal=(h,cls)=>{const md=$('md');md.className='md '+(cls||'');md.innerHTML=h;$('ov').hidden=false;const f=md.querySelector('input')||md.querySelector('.btn.pri');f&&f.focus()};
SG.closeModal=keepForm=>{if(keepForm&&$('md').querySelector('form'))return;$('ov').hidden=true};
SG.modalOpen=()=>!$('ov').hidden;
SG.banner=(layer,msg,ok)=>{const b=document.createElement('div');b.className='banner'+(ok?' ok':'');b.textContent=msg;layer.querySelectorAll('.banner').forEach(x=>x.remove());layer.appendChild(b);setTimeout(()=>b.remove(),1900)};
SG.confetti=()=>{if(SG.RM)return;const c=$('conf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  const P=Array.from({length:170},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:Math.random()*6.28,s:5+Math.random()*8,c:['#C6F833','#EDEDED','#A6FF00','#EEFA4B','#8A8A8A'][Math.floor(Math.random()*5)]}));let f=0;
  (function fr(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.r+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++f<220)requestAnimationFrame(fr);else x.clearRect(0,0,c.width,c.height)})()};
SG.flyPoint=(from,toEl,label,done)=>{if(!toEl||SG.RM||!from){done&&done();return}const b=toEl.getBoundingClientRect();
  const f=document.createElement('div');f.className='fly';f.textContent=label||'+1';document.body.appendChild(f);const w=f.offsetWidth,h=f.offsetHeight;
  const an=f.animate([{transform:`translate(${from.x-w/2}px,${from.y-h/2}px) scale(.4)`,opacity:0},{transform:`translate(${from.x-w/2}px,${from.y-h/2-50}px) scale(1.15)`,opacity:1,offset:.3},{transform:`translate(${b.left+b.width/2-w/2}px,${b.top+b.height/2-h/2}px) scale(.6)`,opacity:.9}],{duration:900,easing:'cubic-bezier(.5,0,.2,1)'});
  an.onfinish=()=>{f.remove();done&&done()}};
SG.bump=el=>{if(!el)return;el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')};
SG.shake=el=>{if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};

/* ---------- dicionário (português + inglês), busca binária em lista ordenada ---------- */
const D=SG.dict={pt:null,en:null,loading:null,
  load(){if(this.loading)return this.loading;const get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.text()}).then(t=>t.split('\n'));
    this.loading=Promise.all([get('/dict/pt.txt').then(a=>this.pt=a),get('/dict/en.txt').then(a=>this.en=a).catch(()=>this.en=[])]).then(()=>true).catch(()=>{this.loading=null;return false});return this.loading},
  ready(){return !!this.pt},
  _lb(a,w){let lo=0,hi=a.length;while(lo<hi){const m=(lo+hi)>>1;if(a[m]<w)lo=m+1;else hi=m}return lo},
  _has(a,w){if(!a)return false;const i=this._lb(a,w);return a[i]===w},
  _pre(a,p){if(!a)return false;const i=this._lb(a,p);return i<a.length&&a[i].startsWith(p)},
  has(w){const n=SG.norm(w);return this._has(this.pt,n)||this._has(this.en,n)},
  hasPrefix(p,minLen){const n=SG.norm(p);for(const a of [this.pt,this.en]){if(!a)continue;let i=this._lb(a,n);while(i<a.length&&a[i].startsWith(n)){if(!minLen||a[i].length>=minLen)return true;i++;if(i>a.length)break}}return false}
};

/* ---------- salas: modo local ou online, estado com controle de versão ---------- */
SG.createRoom=function({game,R,onState,onLive}){
  const ro={MODE:null,S:null,VER:0,CODE:null};let OFF=0,RTT=1e9,ch=null,rtOk=false,pollT=0,lastPoll=0,queue=Promise.resolve();
  const SB=SG.SB;
  ro.now=()=>Date.now()+(ro.MODE==='online'?OFF:0);
  ro.meIdx=()=>ro.S?ro.S.players.findIndex(p=>p.id===ME):-1;
  ro.isMine=()=>ro.MODE==='local'||!!(ro.S&&ro.S.players[ro.S.turn]&&ro.S.players[ro.S.turn].id===ME);
  ro.isMe=i=>ro.MODE==='local'||!!(ro.S&&ro.S.players[i]&&ro.S.players[i].id===ME);
  ro.inGame=()=>ro.MODE==='local'||ro.meIdx()>=0;
  ro.live=()=>rtOk;
  const clock=(t0,t1,server)=>{const rtt=t1-t0;if(rtt<=RTT*1.5||rtt<400){RTT=Math.min(RTT,rtt);OFF=server-(t0+t1)/2}};
  async function rpc(fn,args){const t0=Date.now();const {data,error}=await SB.rpc(fn,args);const t1=Date.now();if(error)throw error;const r=Array.isArray(data)?data[0]:data;if(r&&r.server_ms)clock(t0,t1,+r.server_ms);return r}
  ro.act=(name,...a)=>{queue=queue.then(async()=>{
    if(!ro.S)return false;const n=R[name](SG.clone(ro.S),...a);if(!n)return false;
    if(ro.MODE==='local'){ro.S=n;ro.VER++;onState();return true}
    const back=ro.S,v=ro.VER;ro.S=n;onState();
    try{const r=await rpc('wordskala_update_room',{p_code:ro.CODE,p_version:v,p_state:n});
      if(!r){SG.toast('Essa sala não existe mais');return false}
      if(r.ok){if(r.version>ro.VER){ro.VER=r.version;ro.S=r.state}onState();return true}
      ro.VER=r.version;ro.S=r.state;onState();
      if(['join','leave','time','opt'].includes(name)){const m=R[name](SG.clone(ro.S),...a);if(m){const r2=await rpc('wordskala_update_room',{p_code:ro.CODE,p_version:ro.VER,p_state:m});if(r2&&r2.ok){ro.VER=r2.version;ro.S=r2.state;onState();return true}}}
      return false}
    catch(e){ro.S=back;onState();SG.toast('Sem conexão. Confira a internet e tente de novo.');return false}
  });return queue};
  const applyRemote=r=>{if(!r||r.version<=ro.VER)return;ro.VER=r.version;ro.S=r.state;onState()};
  ro.poll=async()=>{if(ro.MODE!=='online'||!ro.CODE)return;lastPoll=Date.now();try{const r=await rpc('wordskala_get_room',{p_code:ro.CODE});if(r)applyRemote(r)}catch(e){}};
  function connect(code){
    ro.CODE=code;rtOk=false;onLive&&onLive(false);
    if(ch){try{SB.removeChannel(ch)}catch(e){}}
    try{ch=SB.channel('sg-'+code).on('postgres_changes',{event:'UPDATE',schema:'public',table:'wordskala_rooms',filter:'code=eq.'+code},pl=>applyRemote(pl.new)).subscribe(st=>{rtOk=st==='SUBSCRIBED';onLive&&onLive(rtOk)})}catch(e){ch=null}
    clearInterval(pollT);pollT=setInterval(()=>{if(!rtOk||Date.now()-lastPoll>6000)ro.poll()},1200);
    history.replaceState(null,'',location.pathname+'?sala='+code);
  }
  ro.disconnect=()=>{clearInterval(pollT);if(ch){try{SB.removeChannel(ch)}catch(e){}}ch=null;ro.CODE=null;history.replaceState(null,'',location.pathname)};
  ro.local=state=>{ro.MODE='local';ro.VER=0;ro.S=state;onState()};
  ro.reset=()=>{if(ro.MODE==='online')ro.disconnect();ro.MODE=null;ro.S=null;ro.VER=0};
  ro.create=async(state)=>{let r;try{r=await rpc('wordskala_create_room',{p_state:state})}catch(e){throw new Error('Não consegui criar a sala. Confira a internet e tente de novo.')}
    ro.MODE='online';ro.S=r.state;ro.VER=r.version;connect(r.code);SG.sfx.join();onState()};
  ro.join=async(code,name)=>{let r;try{r=await rpc('wordskala_get_room',{p_code:code})}catch(e){throw new Error('Sem conexão. Confira a internet e tente de novo.')}
    if(!r)throw new Error('Não achei essa sala. Confira o código com quem criou.');
    const g=r.state.game||'wordskala';if(g!==game){location.href=SG.GAMES[g].path+'?sala='+code;return 'redirect'}
    ro.MODE='online';ro.S=r.state;ro.VER=r.version;connect(code);
    const inside=ro.S.players.some(p=>p.id===ME);onState();
    if(!inside&&ro.S.players.length>=5){SG.toast('A sala já tem 5 jogadores. Você vai assistir.');return}
    if(!inside&&ro.S.phase!=='lobby'){SG.toast('A partida já começou. Você vai assistir e entra na próxima.');return}
    await ro.act('join',ME,name);SG.sfx.join()};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ro.MODE==='online')ro.poll()});
  return ro;
};
/* reducers comuns de sala */
SG.roomReducers={
  join(s,id,name){const p=s.players.find(p=>p.id===id);if(p){if(p.name===name)return null;p.name=name;return s}
    if(s.players.length>=5||s.phase!=='lobby')return null;const used=s.players.map(p=>p.color);s.players.push(Object.assign({id,name,color:SG.COLORS.find(c=>!used.includes(c))||SG.COLORS[0]},s.newPlayer||{}));if(!s.host)s.host=id;return s},
  leave(s,id){if(s.phase!=='lobby'||!s.players.some(p=>p.id===id))return null;s.players=s.players.filter(p=>p.id!==id);if(s.host===id)s.host=s.players[0]?s.players[0].id:null;return s},
  time(s,t){if(s.phase!=='lobby')return null;s.time=t;return s},
  opt(s,k,v){if(s.phase!=='lobby')return null;s[k]=v;return s}
};

/* ---------- janela de nome / código ---------- */
SG.nameModal=function(kind,code,{gameName,onCreate,onJoin}){
  if(!SG.SB){SG.toast('O modo online não carregou. Confira a internet.');return}
  const myName=SG.store.get('myname','');
  SG.modal(`<h2>${kind==='create'?'Criar sala':'Entrar na sala'}</h2><p>${kind==='create'?`Sala de ${SG.esc(gameName)}. Você vira o anfitrião e recebe um código para mandar para a turma.`:'Peça o código de 4 letras para quem criou a sala.'}</p>
   <form id="fName"><label class="field"><span>Seu nome</span><input id="iName" maxlength="16" autocomplete="nickname" value="${SG.esc(myName)}" placeholder="Como a mesa te chama"></label>
   ${kind==='join'?`<label class="field"><span>Código da sala</span><input id="iCode" class="cd" maxlength="4" autocomplete="off" value="${SG.esc(code||'')}" placeholder="ABCD"></label>`:''}
   <div class="err" id="fErr"></div><div class="acts"><button type="button" class="btn ghost" data-act="close">Cancelar</button><button class="btn pri" id="fGo">${kind==='create'?'Criar sala':'Entrar'}</button></div></form>`);
  (kind==='join'&&!code?$('iCode'):$('iName')).focus();
  $('fName').onsubmit=async e=>{e.preventDefault();const nm=$('iName').value.trim();if(!nm){$('fErr').textContent='Coloque seu nome para a mesa saber quem é.';return}
    SG.store.set('myname',nm);$('fGo').disabled=true;$('fErr').textContent='';
    try{if(kind==='create'){await onCreate(nm);SG.closeModal()}else{const cd=$('iCode').value.trim().toUpperCase();if(!/^[A-Z]{4}$/.test(cd)){$('fErr').textContent='O código tem 4 letras.';$('fGo').disabled=false;return}const r=await onJoin(cd,nm);if(r!=='redirect')SG.closeModal()}}
    catch(err){$('fErr').textContent=err.message||'Não deu certo. Tente de novo.';$('fGo').disabled=false}};
};

/* ---------- tela da sala online ---------- */
SG.renderRoom=function(ro,{times,opts}){
  const S=ro.S;if(!S)return;const host=S.host===ME,mine=ro.meIdx()>=0,esc=SG.esc;
  $('rCode').textContent=ro.CODE;
  $('rPpl').innerHTML=S.players.map((p,i)=>`<div class="pp" style="--pc:${p.color};animation-delay:${i*40}ms"><span class="av">${SG.initial(p.name)}</span><span class="nm">${esc(p.name)} ${p.id===S.host?'<small>· anfitrião</small>':''}</span>${p.id===ME?'<span class="me">você</span>':''}</div>`).join('')+(S.players.length<5?`<div class="empty">${S.players.length<2?'Esperando pelo menos mais 1 jogador':`Cabem mais ${5-S.players.length}`}</div>`:'');
  $('rTime').innerHTML=times.map(v=>`<button aria-pressed="${S.time===v}" data-v="${v}" ${host?'':'disabled'}>${v}s</button>`).join('');
  $('rTime').querySelectorAll('button').forEach(b=>b.onclick=()=>{SG.store.set(ro.timeKey||'time',+b.dataset.v);ro.act('time',+b.dataset.v)});
  $('rTimeDs').textContent=host?$('rTimeDs').dataset.host:'Só o anfitrião muda as opções.';
  (opts||[]).forEach(o=>{const el=$(o.id);el.innerHTML=o.values.map(([v,l])=>`<button aria-pressed="${S[o.key]===v}" data-v="${JSON.stringify(v)}" ${host?'':'disabled'}>${l}</button>`).join('');
    el.querySelectorAll('button').forEach(b=>b.onclick=()=>ro.act('opt',o.key,JSON.parse(b.dataset.v)))});
  const ok=S.players.length>=2;$('rStart').disabled=!ok||!mine;$('rStart').textContent=ok?$('rStart').dataset.label:'Faltam jogadores';
  $('rSub').textContent=mine?'Mande o código ou o convite para a turma. Cada um entra pelo próprio celular.':'Você está assistindo esta sala.';
};
SG.copyInvite=(code,gameName)=>{const url=location.origin+location.pathname+'?sala='+code;const txt=`Bora jogar ${gameName}? Entra na sala ${code}: ${url}`;
  (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>SG.toast('Convite copiado. É só colar no grupo.'),()=>SG.toast('Código da sala: '+code))};
SG.liveDot=on=>{const l=$('live');if(!l)return;l.classList.toggle('on',on);l.lastChild.textContent=on?'Ao vivo':'Sincronizando'};

/* ---------- pódio de fim de jogo ---------- */
SG.podium=(rk,top,extra)=>{const esc=SG.esc,pod=[rk[1],rk[0],rk[2]].filter(Boolean),max=Math.max(1,top);
  return `<div class="pod">${pod.map((p,k)=>`<div class="c ${p.win?'w':''}"><span class="av" style="--pc:${p.color}">${SG.initial(p.name)}</span><span class="n">${esc(p.name)}</span><div class="col" style="height:${40+Math.max(0,p.score)/max*110}px;animation-delay:${[200,0,400][k]}ms">${p.score}</div></div>`).join('')}</div>
   <div class="rk">${rk.map((p,k)=>`<div><span class="pos">${k+1}º</span><span><b>${esc(p.name)}</b><span class="lt"> · ${esc(extra(p))}</span></span><span class="pt">${p.score}</span></div>`).join('')}</div>`};
})();

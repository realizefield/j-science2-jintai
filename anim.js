/* 動いて分かる図：断層・地震波・力の合成・斜面・滑車・振り子・浮力 */
(()=>{
if(/_(check|practice|nyushi)|index|drill/.test(location.pathname.split('/').pop()||'index'))return;
const css=`.an{margin:14px 4px;border:3px solid #f4a6bd;border-radius:18px;background:#fff;padding:10px;text-align:center}
.an h5{margin:0 0 6px;font-size:18px;color:#d6273a;font-weight:900}
.an canvas{width:100%;max-width:520px;height:auto;display:block;margin:0 auto;touch-action:pan-y}
.an .an-cap{margin:8px 0;background:#fde9ea;border-radius:14px;padding:8px 12px;font-weight:900;line-height:1.6;color:#222}
.an .an-cap.pop{animation:anpop .45s cubic-bezier(.2,1.6,.4,1)}
.an button{border:2px solid #d6273a;background:#fff;color:#d6273a;border-radius:999px;min-height:42px;padding:4px 14px;margin:3px;font-weight:900;cursor:pointer}
.an button.on{background:#d6273a;color:#fff}
.an label{display:block;font-weight:700;font-size:14px}.an input[type=range]{width:80%;accent-color:#d6273a}
.an .an-flow{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;margin:6px 0;font-weight:900}.an .fc{border:3px solid;border-radius:12px;padding:3px 9px;font-size:14px;background:#fff;animation:anpop .5s cubic-bezier(.2,1.6,.4,1)}
.ch .ez,.ch.ez-on .nm{display:none}.ch.ez-on .ez{display:inline}
.ch.go .rw .ln{stroke-dasharray:1;animation:chl .4s var(--d) both}.ch.go .rw .hdp,.ch.go .rw .nm,.ch.go .rw .ez{animation:chp .4s calc(var(--d) + .3s) both}.ch.go .pd{animation:chp .5s 3.9s both}
.ch.go.sel .rw .ln{animation-delay:calc(var(--d)/3)}.ch.go.sel .rw .hdp,.ch.go.sel .rw .nm,.ch.go.sel .rw .ez{animation-delay:calc(var(--d)/3 + .3s)}.ch.go.sel .pd{animation-delay:1.3s}
.ch .rw .hdp,.ch .rw .nm,.ch .rw .ez,.ch .pd{transform-box:fill-box;transform-origin:center}
.ch.sel [data-n]:not(.on):not(.hd){opacity:.15}.ch .hd{cursor:pointer}.ch .hd.on rect{stroke-width:6}
.ch.hide .key{cursor:pointer}.ch.hide span.key{background:#d6273a;color:#d6273a;border-radius:6px}.ch.hide span.key.see{background:none;color:inherit}
.ch rect.mask{cursor:pointer}.ch .hd:focus:not(:focus-visible){outline:none}
.ch .an-flow .fc,.ch .an-flow .ar{animation:anpop .5s cubic-bezier(.2,1.6,.4,1) both}
.ez4{margin-top:14px;border-top:3px dashed #f4a6bd;padding-top:10px}.an .ez4 .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.an .ez4 .z{border-width:4px;border-radius:16px;margin:0;padding:8px 2px;color:#222}.an .ez4 .z small{display:block;font-size:12px}.an .ez4 .z b{display:block;font-size:22px;border-radius:8px}.an .ez4.cover .z:not(.see) b{background:#d6273a;color:#d6273a!important}
@keyframes chl{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes chp{from{transform:scale(0);opacity:0}}
@keyframes anpop{from{transform:scale(.6);opacity:.2}}`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
const RED='#d6273a',BLUE='#1f6fd1',GRN='#1d8a52',GLD='#e8a317',INK='#24222b';
function text(c,s,x,y,size=13,col=INK,al='center'){c.font=`900 ${size}px sans-serif`;c.textAlign=al;c.textBaseline='middle';c.lineWidth=3.5;c.strokeStyle='#fff';c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)}
function arrow(c,x1,y1,x2,y2,col,w=4){const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return;const h=Math.min(11,L*.6);c.strokeStyle=c.fillStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2-Math.cos(a)*h*.8,y2-Math.sin(a)*h*.8);c.stroke();c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-h*Math.cos(a-.45),y2-h*Math.sin(a-.45));c.lineTo(x2-h*Math.cos(a+.45),y2-h*Math.sin(a+.45));c.fill()}
function line(c,p,col,w=2,dash){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.stroke();c.setLineDash([])}
function poly(c,p,fill,st){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=fill;c.fill();if(st){c.strokeStyle=st;c.lineWidth=1.5;c.stroke()}}
function circle(c,x,y,r,fill,st,w=2){c.beginPath();c.arc(x,y,r,0,7);if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=w;c.stroke()}}
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};

/* 共通の枠 */
function card(title,H,build){
  const d=document.createElement('div');d.className='an';
  d.innerHTML=`<h5>▶ 動いて分かる：${title}</h5><div class="an-top"></div><canvas></canvas><div class="an-cap" aria-live="polite"></div><div class="an-ctl"></div>`;
  const cv=d.querySelector('canvas'),c=cv.getContext('2d'),cap=d.querySelector('.an-cap'),ctl=d.querySelector('.an-ctl'),top=d.querySelector('.an-top');
  const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=360*dpr;cv.height=H*dpr;c.scale(dpr,dpr);
  const s={t:0,play:true,vis:false,last:0,msg:''};
  const api={c,s,top,ctl,
    say(m){if(m!==s.msg){s.msg=m;cap.textContent=m;cap.classList.remove('pop');void cap.offsetWidth;cap.classList.add('pop')}},
    button(label,fn,box){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>fn(b);(box||ctl).appendChild(b);return b},
    choose(list,fn){const bs=list.map((l,i)=>api.button(l,()=>{bs.forEach((x,j)=>x.classList.toggle('on',i===j));s.t=0;fn(i)},top));bs[0].classList.add('on')},
    slider(label,min,max,val,fn){const l=document.createElement('label');l.textContent=label;const r=document.createElement('input');Object.assign(r,{type:'range',min,max,value:val,step:'any'});r.oninput=()=>{fn(+r.value);frame(0)};l.appendChild(r);ctl.prepend(l);return r}};
  const draw=build(api);
  const frame=dt=>{c.clearRect(0,0,360,H);draw(dt,s.t)};
  const pb=api.button('⏸ 止める',b=>{s.play=!s.play;b.textContent=s.play?'⏸ 止める':'▶ 動かす'});api.button('↻ はじめから',()=>{s.t=0;s.play=true;pb.textContent='⏸ 止める';frame(0)});
  api.pause=()=>{s.play=false;pb.textContent='▶ 動かす'};
  d._an={api,frame};
  const loop=now=>{if(!d.isConnected)return;if(s.vis){const dt=Math.min(.05,(now-(s.last||now))/1000);if(s.play)s.t+=dt;frame(s.play?dt:0)}s.last=now;requestAnimationFrame(loop)};
  new IntersectionObserver(e=>s.vis=e[0].isIntersecting).observe(d);requestAnimationFrame(loop);frame(0);
  return d}

const ANIM={
history:()=>{let v=0;const names=[['A・B・C層が海底に積もる','地層がかたむく','断層ができる','隆起して、地表が侵食される','沈降して、D・E層が積もる'],['A・B・C層が海底に積もる','地層がかたむく','隆起して、地表が侵食される','沈降して、D・E層が積もる','断層ができる']];
  let api,pick=[],order=[];
  const d=card('地層の断面から歴史を読む',300,a=>{api=a;const c=a.c;const DUR=2.4;
    return(dt,t)=>{const n=names[v].length,T=Math.min(t,n*DUR-.001),step=Math.floor(T/DUR),f=ease((T%DUR)/(DUR*.75));
      const P=k=>{const i=names[v].findIndex(x=>x.startsWith(k));return step>i?1:step<i?0:f};
      const dep=P('A・B'),tilt=P('地層が'),flt=P('断層'),ero=P('隆起'),de=P('沈降'),sl=.2*tilt,G=290;
      const sea=(step===0)||(names[v][step].startsWith('沈降'));
      c.fillStyle=sea?'#cfe8fa':'#f2f9ff';c.fillRect(0,0,360,G);if(sea)text(c,'海',24,20,15,BLUE);else circle(c,330,28,14,'#ffd34d');
      const surf=x=>165+7*Math.sin(x/28)+3*Math.sin(x/11);
      const band=(y0,y1,col,lab,lx)=>{poly(c,[[-60,y0+sl*-240],[420,y0+sl*240],[420,y1+sl*240],[-60,y1+sl*-240]],col,'#7a6a50');if(lab)text(c,lab,lx,(y0+y1)/2+sl*(lx-180),15)};
      const old=(dx,dy)=>{const ox=v===0?dx:0,oy=v===0?dy:0;c.save();if(ero>0){c.beginPath();const k=x=>-80+(surf(x)+80)*ero;c.moveTo(-60-ox,k(-60)-oy);for(let x=-50;x<=420;x+=10)c.lineTo(x-ox,k(x)-oy);c.lineTo(420-ox,500);c.lineTo(-60-ox,500);c.clip()}
        const h=[ease(dep*3),ease(dep*3-1),ease(dep*3-2)];
        if(h[0]>0)band(330-100*h[0],420,'#b59ac4');if(dep>.9)text(c,'A',320,255+sl*140,15);if(h[1]>0)band(230-35*h[1],230,'#f6d98c',dep>.9?'B':'',320);if(h[2]>0)band(195-85*h[2],195,'#9fbf8f',dep>.9?'C':'',320);c.restore()};
      const neu=()=>{if(de<=0)return;c.save();c.beginPath();c.moveTo(-60,surf(-60));for(let x=-50;x<=420;x+=10)c.lineTo(x,surf(x));c.lineTo(420,-100);c.lineTo(-60,-100);c.clip();
        const a1=Math.min(1,de*2),a2=Math.max(0,de*2-1);c.fillStyle='#d9a679';c.fillRect(-60,180-45*a1,500,45*a1+10);if(a2>0){c.fillStyle='#e6dccb';c.fillRect(-60,135-30*a2,500,30*a2)}
        c.restore();if(de>.5)text(c,'D',320,148,15);if(de>.95)text(c,'E',320,120,15);
        const pts=[];for(let x=0;x<=360;x+=6)pts.push([x,surf(x)]);line(c,pts,RED,2.5,[6,4]);text(c,'不整合面',52,surf(52)+13,12,RED)};
      const scene=(dx,dy)=>{old(dx,dy);if(v===1)neu()};
      c.save();c.beginPath();c.rect(0,0,360,G);c.clip();
      const F=[[235,-100],[135,500]];
      const side=(left,dx,dy)=>{c.save();c.translate(dx,dy);c.beginPath();(left?[[-100,-100],F[0],F[1],[-100,500]]:[F[0],[500,-100],[500,500],F[1]]).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();scene(dx,dy);c.restore()};
      if(flt>0){side(false,0,0);side(true,-5*flt,30*flt)}else scene(0,0);
      if(v===0)neu();
      if(flt>.3){const y0=v===0&&de>0?surf(195):20;line(c,[[235-(y0+100)/6,y0],[135+(500-G)/6,G]],INK,3);text(c,'断層',160,G-16,13,RED)}
      c.restore();c.fillStyle='#fff';c.fillRect(0,G,360,10);
      a.say(`${'①②③④⑤'[step]} ${names[v][step]}`+(step===n-1&&f>.9?(v===0?'。断層はD層を切っていない → 断層は不整合より前！':'。断層はE層まで切っている → 断層はいちばん後！'):''))}});
  const quiz=document.createElement('div');d.appendChild(quiz);
  const show=t=>{api.s.t=t;api.pause();d._an.frame(0)};
  function ask(){pick=[];order=names[v].map((_,i)=>i).sort(()=>Math.random()-.5);
    quiz.innerHTML='<p style="font-weight:900;margin:12px 0 6px">&lt;練習&gt; この断面ができた順に、古いものからタップしなさい。</p><div></div><p aria-live="polite" style="font-weight:900;line-height:1.7"></p>';
    const box=quiz.children[1],res=quiz.children[2];show(99);api.say('この断面を見て考えよう。');
    order.forEach(i=>{api.button(names[v][i],b=>{if(b.classList.contains('on'))return;b.classList.add('on');pick.push(i);b.textContent='①②③④⑤'[pick.length-1]+' '+names[v][i];
      if(pick.length===order.length){const ok=pick.every((x,j)=>x===j);res.textContent=ok?'🎉 正解！':'おしい！ 正しい順は：'+names[v].map((x,j)=>'①②③④⑤'[j]+x).join(' → ');
        api.button('▶ 動きで確かめる',()=>{api.s.t=0;api.s.play=true},res);api.button('つぎの問題',()=>{v=1-v;ask()},res)}},box)});
    api.button('やり直す',ask,box)}
  api.choose(['例1','例2'],i=>{v=i;quiz.innerHTML='';api.button('✏️ 順番の練習問題',ask,quiz);api.s.play=true});
  api.button('✏️ 順番の練習問題',ask,quiz);return d},

digest:()=>{const d=document.createElement('div');d.className='an ch';
  const Y='#d08a00',R='#d6273a',G='#1d8a52',C=[Y,R,G],X=[118,214,310];
  const rows=[['だ液',64,0,'アミラーゼ'],['胃液',106,1,'ペプシン'],['胆汁',148,2,'酵素なし（細かくする）'],['すい液',190,0,'アミラーゼ'],['',220,1,'トリプシン'],['',250,2,'リパーゼ'],['腸液',292,0,'腸の消化酵素'],['',322,1,'腸の消化酵素']];
  const ROUTE=[['小腸の壁の消化酵素などで分解 → ブドウ糖','柔毛の毛細血管','肝門脈','肝臓（蓄える）→ 全身'],['アミノ酸まで分解','柔毛の毛細血管','肝門脈','肝臓 → 全身'],['脂肪酸・モノグリセリドに分解','柔毛で吸収し、再び脂肪に','リンパ管','首のつけ根の静脈 → 全身']];
  const tx=(x,y,s,sz,col,extra='')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="900" fill="${col}" text-anchor="middle" dominant-baseline="middle" ${extra}>${s}</text>`;
  const halo='stroke="#fff" stroke-width="4" paint-order="stroke"';
  let g=`<rect x="1" y="1" width="358" height="428" rx="10" fill="#fff" stroke="#24222b" stroke-width="1.5"/>`+tx(28,22,'〔暗記〕',12,'#24222b');
  ['デンプン','たんぱく質','脂肪'].forEach((n,i)=>{g+=`<g class="hd" data-n="${i}" role="button" tabindex="0"><rect x="${X[i]-42}" y="8" width="84" height="30" rx="15" fill="#fff" stroke="${C[i]}" stroke-width="3"/>${tx(X[i],24,n,14,C[i])}</g><line class="col" data-n="${i}" x1="${X[i]}" y1="38" x2="${X[i]}" y2="${i<2?360:340}" stroke="${C[i]}" stroke-width="2.5"/>`});
  rows.forEach(([n,y,i,e],k)=>{const x2=X[i]-2;g+=(n?tx(28,y,n,15,'#24222b'):'')+`<g class="rw" data-n="${i}" style="--d:${k*.45}s"><path class="ln" pathLength="1" d="M54 ${y}H${x2-9}" stroke="${C[i]}" stroke-width="5"/><path class="hdp" d="M${x2} ${y}l-13-8v16z" fill="${C[i]}"/><g class="nm">${tx(78,y-11,i+1,15,C[i],halo)}</g><g class="ez">${tx(i?(i>1?166:122):86,y-11,`<tspan class="key">${e}</tspan>`,k===2?11:12,C[i],halo)}</g></g>`});
  g+=`<path d="M118 360v12M112 366l6 8 6-8M214 360v12M208 366l6 8 6-8M310 340v14M278 354h64M278 354v18M342 354v18" stroke="#24222b" stroke-width="2" fill="none"/>`;
  [[118,82,'ブドウ糖',0],[210,76,'アミノ酸',1],[278,56,'脂肪酸',2],[336,42,'',2]].forEach(([x,w,n,i],k)=>{if(k<3)g+=`<g class="pd" data-n="${i}"><rect x="${x-w/2}" y="376" width="${w}" height="34" fill="#fff" stroke="${C[i]}" stroke-width="2.5"/>${tx(x,394,`<tspan class="key">${n}</tspan>`,14,'#24222b')}</g>`});
  g+=`<g class="pd" data-n="2"><rect x="308" y="376" width="48" height="46" fill="#fff" stroke="${G}" stroke-width="2.5"/>${tx(332,388,'<tspan class="key">モノグリ</tspan>',10.5,'#24222b')}${tx(332,400,'<tspan class="key">セリド</tspan>',10.5,'#24222b')}${tx(332,413,'(グリセリン)',8,'#555')}</g>`;
  d.innerHTML=`<h5>▶ 動いて覚える：消化液と消化されるもの</h5><div><button type="button" class="b-ez">酵素名を出す</button><button type="button" class="b-sh">🟥 かくして覚える</button><button type="button" class="b-re">↻ もう一度</button></div><svg viewBox="0 0 360 430" style="width:100%;max-width:520px">${g}</svg><div class="an-cap">「<b style="font-size:22px;color:#d6273a">1,2,3　1,2,3　1,2</b>」と覚えましょう！<br>すい液は、3つすべてに働きます。上の食べ物をタップ！</div><div class="an-flow"></div>`;
  const $=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)],flow=$('.an-flow'),cap=$('.an-cap'),first=cap.innerHTML;
  const play=()=>{$$('rect.mask').forEach(m=>m.remove());d.classList.remove('go');void d.offsetWidth;d.classList.add('go')};
  const pick=i=>{d.classList.add('sel');$$('[data-n]').forEach(e=>e.classList.toggle('on',+e.dataset.n===i));play();
    cap.textContent=['デンプン：だ液・すい液・腸液が働き、ブドウ糖になる。','たんぱく質：胃液・すい液・腸液が働き、アミノ酸になる。','脂肪：胆汁・すい液が働き、脂肪酸とモノグリセリドになる。胆汁に消化酵素はない。'][i];
    flow.innerHTML=ROUTE[i].map((s,j)=>(j?'<span style="animation-delay:'+(1.2+j*.6)+'s" class="ar">→</span>':'')+`<span class="fc" style="border-color:${C[i]};animation-delay:${1.2+j*.6}s"><span class="key">${s}</span></span>`).join('')};
  $$('.hd').forEach(h=>{h.onclick=()=>pick(+h.dataset.n);h.onkeydown=e=>{if(e.key==='Enter')h.onclick()}});
  $('.b-ez').onclick=e=>{e.target.textContent=d.classList.toggle('ez-on')?'番号にもどす':'酵素名を出す';e.target.classList.toggle('on');d.classList.remove('go');mask()};
  const mask=()=>{$$('rect.mask').forEach(m=>m.remove());$$('.key.see').forEach(k=>k.classList.remove('see'));if(!d.classList.contains('hide'))return;$$('tspan.key').forEach(k=>{const t=k.parentNode,b=t.getBBox();if(!b.width)return;const m=document.createElementNS('http://www.w3.org/2000/svg','rect');Object.entries({x:b.x-2,y:b.y,width:b.width+4,height:b.height,rx:4,fill:'#d6273a',class:'mask'}).forEach(([n,v])=>m.setAttribute(n,v));m.onclick=ev=>{ev.stopPropagation();m.remove()};t.after(m)})};
  $('.b-sh').onclick=e=>{e.target.classList.toggle('on');d.classList.remove('go');if(d.classList.toggle('hide')){d.classList.add('ez-on');$('.b-ez').textContent='番号にもどす';$('.b-ez').classList.add('on')}mask()};
  $('.b-re').onclick=()=>{d.classList.remove('sel');$$('.on[data-n]').forEach(e=>e.classList.remove('on'));flow.innerHTML='';cap.innerHTML=first;play()};
  d.addEventListener('click',e=>{const k=e.target.closest('.key');if(k&&d.classList.contains('hide'))k.classList.toggle('see')});
  {const Z=[['アミラーゼ','だ液・すい液','デンプン',Y],['ペプシン','胃液','たんぱく質',R],['トリプシン','すい液','たんぱく質',R],['リパーゼ','すい液','脂肪',G]];
  const box=document.createElement('div');box.className='ez4';
  box.innerHTML='<h5>★ 覚える消化酵素はこの4つ</h5><div class="grid">'+Z.map(z=>`<button type="button" class="z" style="border-color:${z[3]}"><small>${z[1]} → ${z[2]}</small><b style="color:${z[3]}">${z[0]}</b></button>`).join('')+'</div><p>※胆汁には消化酵素が<b>ありません</b>（脂肪を細かくする）。</p><button type="button" class="hid">酵素名をかくして言ってみる</button><button type="button" class="test">✏️ 消化酵素テスト</button><div class="qa" aria-live="polite"></div>';
  d.appendChild(box);
  const hid=box.querySelector('.hid'),qa=box.querySelector('.qa');
  hid.onclick=()=>{hid.classList.toggle('on',box.classList.toggle('cover'));box.querySelectorAll('.z').forEach(z=>z.classList.remove('see'))};
  box.querySelectorAll('.z').forEach(z=>z.onclick=()=>z.classList.toggle('see'));
  const E4=['アミラーゼ','ペプシン','トリプシン','リパーゼ'],N=['デンプン','たんぱく質','脂肪'];
  const QS=[['だ液にふくまれ、デンプンを分解する消化酵素は？','アミラーゼ',E4],['胃液にふくまれ、たんぱく質を分解する消化酵素は？','ペプシン',E4],['すい液にふくまれ、デンプンを分解する消化酵素は？','アミラーゼ',E4],['すい液にふくまれ、たんぱく質を分解する消化酵素は？','トリプシン',E4],['すい液にふくまれ、脂肪を分解する消化酵素は？','リパーゼ',E4],['ペプシンが分解するのは？','たんぱく質',N],['リパーゼが分解するのは？','脂肪',N],['アミラーゼが分解するのは？','デンプン',N],['消化酵素をふくまない消化液は？','胆汁',['だ液','胃液','胆汁','すい液']]];
  const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
  box.querySelector('.test').onclick=()=>{box.classList.add('cover');hid.classList.add('on');box.querySelectorAll('.z').forEach(z=>z.classList.remove('see'));let queue=mix(QS),done=0;
    const next=()=>{if(!queue.length){qa.innerHTML='<p class="an-cap pop">🎉 全問クリア！ 消化酵素はバッチリです。</p>';return}
      const [q,ans,ch]=queue[0];qa.innerHTML=`<p><small>クリア ${done}／${QS.length}</small><br><b>${q}</b></p><div></div><p class="r" style="font-weight:900"></p>`;const r=qa.querySelector('.r');let answered=false;
      mix(ch).forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>{if(answered)return;answered=true;const ok=c===ans;queue.shift();if(ok)done++;else queue.push([q,ans,ch]);b.classList.add('on');r.textContent=ok?'🎉 正解！':`おしい！ 正解は「${ans}」。あとでもう一度出ます。`;setTimeout(next,ok?900:2200)};qa.querySelector('div').appendChild(b)})};
    next()};}
  d._an={api:{pause(){},s:{}},frame(){}};
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){play();o.disconnect()}}).observe(d);
  return d},

fault:()=>card('断層のでき方',270,a=>{const c=a.c;let k=0;a.choose(['正断層','逆断層','横ずれ断層'],i=>k=i);
  const cols=['#f6d98c','#c9a26b','#9fbf8f','#b59ac4'];
  return(dt,t)=>{const u=t%6,p=ease((u-1.6)/.7),shake=(u>1.6&&u<2.4)?Math.sin(u*90)*3:0;c.save();c.translate(shake,0);
    if(k<2){const dir=k===0?1:-1,dx=-18*p*dir,dy=40*p*dir;
      const layers=(clipPts,ox,oy)=>{c.save();c.translate(ox,oy);c.beginPath();clipPts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();cols.forEach((col,i)=>{c.fillStyle=col;c.fillRect(0,80+i*40,360,40)});line(c,[[0,80],[360,80]],GRN,7);c.restore()};
      layers([[212,70],[340,70],[340,240],[136,240]],0,0);
      layers([[20,70],[212,70],[136,240],[20,240]],dx,dy);
      line(c,[[215,62],[136,240]],RED,3,[7,5]);text(c,'断層面',236,56,13,RED);
      text(c,'上盤（うわばん）',85+dx,125+dy,14);text(c,'下盤（したばん）',272,150,14);
      if(dir>0){arrow(c,60,30,14,30,BLUE,7);arrow(c,300,30,346,30,BLUE,7);text(c,'引っぱる力',180,24,15,BLUE)}else{arrow(c,14,30,62,30,BLUE,7);arrow(c,346,30,298,30,BLUE,7);text(c,'おし合う力',180,24,15,BLUE)}
      if(p>.05)arrow(c,188+dx-8,116+dy,188+dx-8-22*dir,116+dy+48*dir,RED,5);
    }else{const m=38*p;
      const half=(y,off)=>{c.save();c.beginPath();c.rect(20+off,y,320,95);c.clip();c.fillStyle='#cfe3b8';c.fillRect(0,y,400,95);c.fillStyle='#8d8d95';c.fillRect(160+off,y,30,95);line(c,[[175+off,y],[175+off,y+95]],'#fff',2,[8,8]);c.restore()};
      half(40,m);half(135,-m);line(c,[[10,135],[350,135]],RED,3,[7,5]);text(c,'断層',335,123,13,RED);
      arrow(c,60,70,120,70,RED,5);arrow(c,300,200,240,200,RED,5);text(c,'上から見た図（道路が横にずれる）',180,252,14)}
    c.restore();
    if(u>1.6&&u<2.6)text(c,'ガガッ！ 地震発生',180,k<2?256:22,20,RED);
    a.say(u<1.6?['岩石が左右に引っぱられています…','岩石が両側からおされています…','岩石に横向きの力がかかっています…'][k]:['正断層：引っぱられて、上盤が「ずり下がる」。','逆断層：おされて、上盤が「ずり上がる」。','横ずれ断層：向こう側の地面が右へずれる（右横ずれ）。'][k])}}),

wave:()=>card('地震の波の伝わり方（P波とS波）',420,a=>{const c=a.c,F=[50,206],S=2,VP=7,VS=4;
  const st=[['A地点',50],['B地点',170],['C地点',310]].map(([n,x])=>{const d=Math.hypot(x-F[0],86-F[1])/S;return{n,x,d,tp:d/VP,ts:d/VS}});
  return(dt,t)=>{const T=(t*4)%46;
    c.fillStyle='#e8f4fd';c.fillRect(0,0,360,86);c.fillStyle='#e9d3a8';c.fillRect(0,86,360,140);
    c.save();c.beginPath();c.rect(0,86,360,140);c.clip();circle(c,...F,T*VP*S,'rgba(31,111,209,.12)',BLUE,4);circle(c,...F,T*VS*S,'rgba(214,39,58,.2)',RED,6);c.restore();
    line(c,[[0,86],[360,86]],GRN,5);line(c,[F,[50,86]],INK,1.5,[4,4]);
    text(c,'✸',...F,30,RED);text(c,'震源',F[0]+30,F[1]+4,14);text(c,'震央',50,100,13);
    st.forEach(o=>{const amp=T>o.ts?4:T>o.tp?1.2:0,j=amp*Math.sin(t*60);c.fillStyle='#fff';c.fillRect(o.x-11+j,62,22,22);poly(c,[[o.x-15+j,62],[o.x+j,50],[o.x+15+j,62]],RED);text(c,o.n,o.x,36,13)});
    text(c,`地震発生から ${Math.floor(T)} 秒`,230,215,14);
    st.forEach((o,i)=>{const y=262+i*56,X=s=>50+s*6.6;text(c,o.n,4,y,12,INK,'left');
      const pts=[];for(let s=0;s<=Math.min(T,45);s+=.12){const m=s>o.ts?18*Math.max(.35,1-(s-o.ts)/25):s>o.tp?5:0;pts.push([X(s),y+m*Math.sin(s*9.7)*(.7+.3*Math.sin(s*23))])}
      if(pts.length>1)line(c,pts,INK,1.2);
      if(T>o.tp){line(c,[[X(o.tp),y-22],[X(o.tp),y+22]],BLUE,2);text(c,'P',X(o.tp)+8,y-18,13,BLUE)}
      if(T>o.ts){line(c,[[X(o.ts),y-22],[X(o.ts),y+22]],RED,2);text(c,'S',X(o.ts)+8,y-18,13,RED);text(c,`初期微動継続時間 ${(o.ts-o.tp).toFixed(0)}秒`,354,y+23,11,RED,'right')}});
    const A=st[0],C=st[2];
    a.say(T<A.tp?'地震発生！ 速いP波（青）と、おそいS波（赤）が同時に出発。':T<A.ts?'A地点にP波が到着：カタカタと小さなゆれ（初期微動）。':T<C.tp?'遅れてS波が到着：ユサユサと大きなゆれ（主要動）。':T<C.ts?'C地点にもP波が到着。震源から遠いほど、おそく届きます。':'震源から遠いほど、初期微動継続時間は長くなります。')}}),

compose:()=>card('力の合成（平行四辺形）',260,a=>{const c=a.c;let ang=90,auto=true;a.slider('2つの力の角度を変える',0,180,90,v=>{ang=v;auto=false;a.s.t=9});
  return(dt,t)=>{const O=[110,200],k=30,r=ang*Math.PI/180,p=auto?ease((t%6)/1.5):1,q=auto?ease((t%6-1.8)/1.2):1;
    const A=[O[0]+4*k,O[1]],B=[O[0]+3*k*Math.cos(r),O[1]-3*k*Math.sin(r)],C=[A[0]+B[0]-O[0],B[1]];
    if(q>0){line(c,[A,[A[0]+(C[0]-A[0])*q,A[1]+(C[1]-A[1])*q]],'#999',2,[6,5]);line(c,[B,[B[0]+(C[0]-B[0])*q,C[1]]],'#999',2,[6,5])}
    arrow(c,...O,O[0]+4*k*p,O[1],BLUE,5);arrow(c,...O,O[0]+(B[0]-O[0])*p,O[1]+(B[1]-O[1])*p,GRN,5);
    const R=Math.sqrt(25+24*Math.cos(r)),rp=auto?ease((t%6-3.2)/1):1;if(rp>0)arrow(c,...O,O[0]+(C[0]-O[0])*rp,O[1]+(C[1]-O[1])*rp,RED,7);
    circle(c,...O,6,INK);text(c,'力A 4N',A[0],A[1]+18,14,BLUE);text(c,'力B 3N',B[0]-6,B[1]-14,14,GRN);if(rp>.9)text(c,`合力 ${R.toFixed(1)}N`,C[0]+12,C[1]-16,17,RED);
    text(c,`角度 ${Math.round(ang)}°`,320,238,14);
    a.say(rp<.9?'2つの力を2辺にして、平行四辺形をかくと…':'対角線が「合力」。角度が小さいほど合力は大きくなります。')}}),

slope:()=>card('斜面上の力の分解',270,a=>{const c=a.c;let deg=30,auto=true;a.slider('斜面の角度を変える',10,60,30,v=>{deg=v;auto=false});
  return(dt,t)=>{if(auto)deg=32+18*Math.sin(t*.8);const r=deg*Math.PI/180,L=260,x0=40,y0=235,x1=x0+L*Math.cos(r),y1=y0-L*Math.sin(r);
    poly(c,[[x0,y0],[x1,y0],[x1,y1]],'#e9d3a8',INK);
    const u=[Math.cos(r),-Math.sin(r)],n=[-Math.sin(r),-Math.cos(r)],P=[x0+u[0]*150+n[0]*20,y0+u[1]*150+n[1]*20];
    c.save();c.translate(...P);c.rotate(-r);c.fillStyle='#ffd9a0';c.fillRect(-24,-20,48,40);c.strokeStyle=INK;c.strokeRect(-24,-20,48,40);c.restore();
    const W=9*10,s=W*Math.sin(r),h=W*Math.cos(r),Ps=[P[0]-u[0]*s,P[1]-u[1]*s],Ph=[P[0]-n[0]*h,P[1]-n[1]*h],G=[P[0],P[1]+W];
    line(c,[Ps,G,Ph],'#888',2,[5,4]);arrow(c,...P,...G,INK,5);arrow(c,...P,...Ps,RED,5);arrow(c,...P,...Ph,BLUE,5);circle(c,...P,4,INK);
    text(c,'重力 10N',G[0]+40,G[1],13);text(c,`斜面に平行 ${(10*Math.sin(r)).toFixed(1)}N`,70,30,14,RED);text(c,`斜面に垂直 ${(10*Math.cos(r)).toFixed(1)}N`,70,52,14,BLUE);text(c,`${Math.round(deg)}°`,x0+44,y0-10,14);
    a.say('斜面が急になるほど、斜面に平行な分力（すべらせる力）が大きくなります。')}}),

pulley:()=>card('定滑車と動滑車',300,a=>{const c=a.c;let k=0;a.choose(['定滑車','動滑車'],i=>k=i);
  const wheel=(x,y,ang)=>{circle(c,x,y,26,'#dfe6ee',INK,3);line(c,[[x-22*Math.cos(ang),y-22*Math.sin(ang)],[x+22*Math.cos(ang),y+22*Math.sin(ang)]],INK,2);circle(c,x,y,4,INK)};
  const box=(x,y)=>{c.fillStyle='#ffd9a0';c.fillRect(x-28,y,56,42);c.strokeStyle=INK;c.strokeRect(x-28,y,56,42);text(c,'6N',x,y+21,16)};
  return(dt,t)=>{const h=ease((t%6)/4),up=h*50;c.fillStyle='#999';c.fillRect(20,8,240,10);
    if(!k){const wy=200-up,hy=130+up;wheel(130,60,h*4);line(c,[[130,18],[130,60]],INK,3);line(c,[[104,60],[104,wy]],INK,2.5);line(c,[[156,60],[156,hy]],INK,2.5);box(104,wy);text(c,'✊',156,hy+8,28);arrow(c,190,hy-10,190,hy+40,RED,6);text(c,'6N',212,hy+14,16,RED)}
    else{const py=200-up,hy=130-up*2;wheel(130,py,-h*4);line(c,[[104,18],[104,py]],INK,2.5);line(c,[[156,py],[156,hy]],INK,2.5);c.beginPath();c.arc(130,py,26,0,Math.PI);c.stroke();line(c,[[130,py],[130,py+30]],INK,3);box(130,py+30);text(c,'✊',156,hy,28);arrow(c,190,hy+30,190,hy-10,RED,6);text(c,'3N',212,hy+10,16,RED)}
    const lift=30*h,pull=lift*(k?2:1),F=k?3:6;text(c,`おもりが上がる ${lift.toFixed(0)}cm`,352,235,13,BLUE,'right');text(c,`ひもを引く ${pull.toFixed(0)}cm`,352,255,13,RED,'right');text(c,`仕事 ${F}N×${(pull/100).toFixed(2)}m＝${(F*pull/100).toFixed(1)}J`,352,282,14,INK,'right');
    a.say(k?'動滑車：力は半分の3N。そのかわり、引く長さは2倍！':'定滑車：力の向きを変えるだけ。力も引く長さも同じ。')}}),

pendulum:()=>card('振り子の運動',300,a=>{const c=a.c;let L=1,m=0;a.choose(['長さ100cm','長さ25cm'],i=>L=i?.25:1);
  const b=a.button('おもり：軽い',b=>{m=1-m;b.textContent='おもり：'+(m?'重い':'軽い')},a.top);
  return(dt,t)=>{const T=2*Math.PI*Math.sqrt(L/9.8),ph=2*Math.PI*t/T,th=.5*Math.cos(ph),len=L*170+30,O=[140,20],x=O[0]+len*Math.sin(th),y=O[1]+len*Math.cos(th);
    c.fillStyle='#999';c.fillRect(100,10,80,10);line(c,[[O[0],O[1]],[O[0],O[1]+len+20]],'#bbb',1,[4,4]);
    c.beginPath();c.arc(...O,len,Math.PI/2-.5,Math.PI/2+.5);c.strokeStyle='#ccc';c.stroke();line(c,[O,[x,y]],INK,2);circle(c,x,y,m?18:11,RED,INK);
    const v=-Math.sin(ph);if(Math.abs(v)>.1)arrow(c,x,y+26,x+v*46,y+26,BLUE,4);
    const pe=Math.cos(ph)**2;[['位置エネルギー',pe,GRN],['運動エネルギー',1-pe,BLUE]].forEach(([n,val,col],i)=>{const X=270+i*54;c.fillStyle='#eee';c.fillRect(X,60,28,160);c.fillStyle=col;c.fillRect(X,220-160*val,28,160*val);text(c,n.slice(0,2),X+14,236,13,col);text(c,'エネルギー',X+14,252,9,col)});
    text(c,`1往復 約${T.toFixed(1)}秒`,140,282,18,RED);
    a.say(pe>.85?'はしでは一瞬止まる：位置エネルギーが最大。':pe<.15?'いちばん下：速さも運動エネルギーも最大。':'1往復の時間は「長さ」で決まり、おもりの重さでは変わりません。')}}),

buoyancy:()=>card('浮力',300,a=>{const c=a.c;let dep=0,auto=true;const r=a.slider('おもりを沈める深さを変える',0,140,0,v=>{dep=v;auto=false});
  return(dt,t)=>{if(auto){dep=140*ease((t%8)/5);r.value=dep}const W=120,top=50+dep,h=60,frac=Math.max(0,Math.min(1,(top+h-W)/h)),F=2*frac,read=5-F;
    c.fillStyle='rgba(31,111,209,.18)';c.fillRect(30,W,230,170);line(c,[[30,90],[30,290],[260,290],[260,90]],INK,3);line(c,[[30,W],[260,W]],BLUE,2);
    c.fillStyle='#eee';c.fillRect(115,4,60,30);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(115,4,60,30);text(c,read.toFixed(1)+'N',145,19,17,RED);line(c,[[145,34],[145,top]],INK,2);
    c.fillStyle='#c9ccd3';c.fillRect(115,top,60,h);c.strokeRect(115,top,60,h);
    const pr=y=>Math.max(0,y-W)*.22;[top+12,top+h-10].forEach(y=>{const l=pr(y);if(l>2){arrow(c,113-l,y,113,y,BLUE,3);arrow(c,177+l,y,177,y,BLUE,3)}});
    [130,160].forEach(x=>{if(pr(top)>2)arrow(c,x,top-pr(top),x,top,BLUE,3);if(pr(top+h)>2)arrow(c,x,top+h+pr(top+h),x,top+h,BLUE,3)});
    if(F>.05)arrow(c,145,top+h/2+20,145,top+h/2+20-F*28,RED,7);
    text(c,'重さ 5.0N',312,130,14);text(c,`浮力 ${F.toFixed(1)}N`,312,165,17,RED);text(c,'ばねばかり',312,200,12);text(c,`5.0−${F.toFixed(1)}＝${read.toFixed(1)}N`,312,218,13);
    a.say(frac===0?'空気中では、ばねばかりは 5.0N。':frac<1?'水に入った体積が大きいほど、浮力が大きくなります。':'全部沈むと、深くしても浮力は変わりません（上下の水圧の差が同じ）。')}}),

lung:()=>card('肺の模型（呼吸のしくみ）',310,a=>{const c=a.c;let p=0,auto=true;const r=a.slider('ゴム膜を引っぱる',0,1,0,v=>{p=v;auto=false});
  return(dt,t)=>{if(auto){p=.5-.5*Math.cos(t*1.4);r.value=p}const inh=auto?Math.sin(t*1.4)>0:p>.5,mv=auto&&Math.abs(Math.sin(t*1.4))>.15;
    const mem=(x,title)=>{text(c,title,x,14,14)};
    mem(92,'模型');mem(272,'体の中');
    c.fillStyle='#eef6fc';c.beginPath();c.moveTo(30,230);c.lineTo(30,100);c.quadraticCurveTo(30,62,92,62);c.quadraticCurveTo(154,62,154,100);c.lineTo(154,230);c.quadraticCurveTo(92,230+80*p-14,30,230);c.fill();c.strokeStyle=INK;c.lineWidth=2.5;c.beginPath();c.moveTo(30,230);c.lineTo(30,100);c.quadraticCurveTo(30,62,92,62);c.quadraticCurveTo(154,62,154,100);c.lineTo(154,230);c.stroke();
    c.beginPath();c.moveTo(30,230);c.quadraticCurveTo(92,216+80*p,154,230);c.strokeStyle=RED;c.lineWidth=5;c.stroke();
    const my=223+40*p;line(c,[[92,my],[92,my+22]],INK,3);circle(c,92,my+27,5,INK);
    line(c,[[92,34],[92,100],[64,128]],'#888',6);line(c,[[92,100],[120,128]],'#888',6);
    [64,120].forEach(x=>{c.beginPath();c.ellipse(x,150+10*p,13+13*p,22+18*p,0,0,7);c.fillStyle='#f7a8b8';c.fill();c.strokeStyle=RED;c.lineWidth=2;c.stroke()});
    text(c,'ゴム風船＝肺',92,205,11);text(c,'ゴム膜＝横隔膜',92,296,12,RED);text(c,'ガラス管＝気管',136,40,11);
    line(c,[[272,32],[272,100],[250,125]],'#888',8);line(c,[[272,100],[294,125]],'#888',8);
    [[245,-1],[299,1]].forEach(([x])=>{c.beginPath();c.ellipse(x,155+8*p,18+10*p,42+16*p,0,0,7);c.fillStyle='#f7a8b8';c.fill();c.strokeStyle=RED;c.lineWidth=2;c.stroke()});
    [-1,1].forEach(d=>[110,135,160,185].forEach(y=>{c.beginPath();c.moveTo(272+d*30,y-12*p-8);c.quadraticCurveTo(272+d*(62+12*p),y-10*p,272+d*(58+12*p),y+22-14*p);c.strokeStyle='#b9a98a';c.lineWidth=5;c.stroke()}));
    c.beginPath();c.moveTo(205,232);c.quadraticCurveTo(272,170+70*p,339,232);c.strokeStyle='#a0522d';c.lineWidth=7;c.stroke();
    text(c,'ろっ骨',335,95,11);text(c,'横隔膜',272,250,12,RED);
    if(mv){const [y1,y2]=inh?[30,62]:[62,30];arrow(c,72,y1,72,y2,BLUE,5);arrow(c,252,y1,252,y2,BLUE,5);arrow(c,190,inh?225:255,190,inh?255:225,RED,6)}
    a.say(inh?'吸う：ゴム膜（横隔膜）が下がる → 中の体積が大きくなり、気圧が下がる → 空気が入って肺がふくらむ。':'はく：横隔膜が上がる → 中の体積が小さくなり、気圧が上がる → 空気が出て肺がしぼむ。')}}),

pressure:()=>card('低気圧・高気圧と気流（北半球）',430,a=>{const c=a.c;let H=0;a.choose(['低気圧','高気圧'],i=>H=i);
  return(dt,t)=>{const O=[180,112],col=H?BLUE:RED;text(c,'平面図（上から見た図）',8,12,13,INK,'left');
    c.fillStyle='#eef7ea';c.fillRect(0,24,360,184);[30,56,82].forEach((r,i)=>{circle(c,...O,r,null,'#777',1.2);text(c,String(H?1020-i*4:996+i*4),O[0]+r*.72,O[1]-r*.72,10,'#555')});
    for(let k=0;k<6;k++)for(let j=0;j<3;j++){const u=((t*.16+j/3)%1),rr=H?14+u*78:92-u*78,sw=H?u*1.6:u*1.6,th=k*Math.PI/3+(H?sw:-sw);
      const at=(uu)=>{const R=H?14+uu*78:92-uu*78,T=k*Math.PI/3+(H?uu*1.6:-uu*1.6);return[O[0]+R*Math.cos(T),O[1]+R*Math.sin(T)]};const A=at(u),B=at(Math.min(1.08,u+.17));arrow(c,...A,...B,col,4)}
    if(!H){for(let i=0;i<6;i++){const q=i*1.05-t*.5;circle(c,O[0]+17*Math.cos(q),O[1]+17*Math.sin(q),11,'rgba(255,255,255,.85)')}}
    text(c,H?'高':'低',...O,26,col);
    text(c,'立面図（横から見た図）',8,222,13,INK,'left');c.fillStyle=H?'#d8edfb':'#dfe4ea';c.fillRect(0,234,360,170);c.fillStyle='#9ccb86';c.fillRect(0,388,360,16);
    if(!H){const y=268;[[150,y],[180,y-10],[212,y],[165,y+8],[196,y+8]].forEach(([x,yy],i)=>circle(c,x+Math.sin(t+i)*3,yy,22,'#fff','#aab',1))}else{circle(c,318,262,17,'#ffd34d')}
    for(let j=0;j<4;j++){const u=(t*.3+j/4)%1;[-14,14].forEach(dx=>{const y=H?290+u*75:370-u*75;arrow(c,180+dx,y,180+dx,y+(H?18:-18),col,4)});
      [-1,1].forEach(d=>{const x=H?180+d*(25+u*110):180+d*(155-u*110);arrow(c,x,378,x+(H?d:-d)*22,378,col,4)})}
    text(c,H?'下降気流':'上昇気流',92,320,17,col);text(c,H?'高':'低',180,396,16,col);
    a.say(H?'高気圧：下降気流。雲が消えて晴れやすい。風は時計回りにふき出す。':'低気圧：上昇気流。空気が冷えて雲ができ、雨になりやすい。風は反時計回りにふきこむ。')}}),

front:()=>card('寒冷前線・温暖前線と雲の動き',450,a=>{const c=a.c;let w=0;a.choose(['寒冷前線','温暖前線'],i=>w=i);
  const cloud=(x,y,r)=>{[[-r,3,r*.8],[0,-3,r],[r,3,r*.8]].forEach(([dx,dy,rr])=>circle(c,x+dx,y+dy,rr,'#fff','#99a3ad',1))};
  return(dt,t)=>{const u=(t%14)/14,A=200,xf=w?-20+u*400:-10+u*390,G=384;
    text(c,'平面図（上から見た図）　西 ←　→ 東',8,12,13,INK,'left');c.fillStyle='#eef7ea';c.fillRect(0,24,360,130);
    c.fillStyle='rgba(31,111,209,.28)';if(w)c.fillRect(xf,24,Math.min(150,360),130);else c.fillRect(xf-38,24,44,130);
    const fc=w?RED:BLUE;line(c,[[xf,24],[xf,154]],fc,4);
    for(let y=40;y<150;y+=28){if(w){c.beginPath();c.arc(xf,y,9,-Math.PI/2,Math.PI/2);c.fillStyle=RED;c.fill()}else poly(c,[[xf,y-10],[xf+13,y],[xf,y+10]],BLUE)}
    arrow(c,xf+18,166,xf+52,166,fc,4);text(c,'雨の範囲',w?xf+80:xf-30,44,11,BLUE);
    if(w){text(c,'暖気',xf-50,90,15,RED);text(c,'寒気',xf+60,90,15,BLUE)}else{text(c,'寒気',xf-60,90,15,BLUE);text(c,'暖気',xf+55,90,15,RED)}
    circle(c,A,135,5,INK);text(c,'A地点',A+28,137,11);line(c,[[A,142],[A,G]],INK,1,[3,5]);
    text(c,'立面図（断面）',8,188,13,INK,'left');c.fillStyle='#d8edfb';c.fillRect(0,200,360,G-200);
    c.save();c.beginPath();c.rect(0,200,360,G-200);c.clip();
    c.fillStyle='#fde3dc';c.fillRect(0,200,360,200);
    if(w){c.beginPath();c.moveTo(xf,G);c.lineTo(xf+330,G-125);c.lineTo(760,G-150);c.lineTo(760,G);c.closePath();c.fillStyle='#bcd7f5';c.fill();line(c,[[xf,G],[xf+330,G-125]],RED,3);
      [[30,24,14],[68,36,17],[108,50,16]].forEach(([d,h,r])=>cloud(xf+d,G-h-20,r));cloud(xf+160,G-92,13);cloud(xf+200,G-108,11);[235,275,310].forEach((d,i)=>line(c,[[xf+d,G-138-i*12],[xf+d+22,G-146-i*12]],'#fff',4));
      text(c,'乱層雲',xf+55,G-92,11);text(c,'高層雲',xf+170,G-118,11);text(c,'巻層雲・巻雲',xf+262,G-176,11);
      for(let x=xf+10;x<xf+125;x+=14){const o=(t*40+x)%16;line(c,[[x,G-32+o],[x-2,G-25+o]],BLUE,1.5)}
      for(let j=0;j<4;j++){const q=(t*.22+j/4)%1,x=xf-40+q*250,y=q*250<40?G-14:G-14-(q*250-40)*.38;arrow(c,x,y,x+24,y-(q*250<40?0:9),RED,4)}
      text(c,'暖気',xf-55,G-60,15,RED);text(c,'寒気',xf+190,G-30,15,BLUE);
    }else{c.beginPath();c.moveTo(xf,G);c.bezierCurveTo(xf-4,G-60,xf-60,G-90,xf-200,G-112);c.lineTo(-400,G-130);c.lineTo(-400,G);c.closePath();c.fillStyle='#bcd7f5';c.fill();
      c.beginPath();c.moveTo(xf,G);c.bezierCurveTo(xf-4,G-60,xf-60,G-90,xf-200,G-112);c.strokeStyle=BLUE;c.lineWidth=3;c.stroke();
      const g=Math.sin(t*3)*2;[[xf-14,296,17],[xf+2,276,20],[xf-6,252,20],[xf+12,232+g,22],[xf-22,230,16],[xf+38,226,14]].forEach(([x,y,r])=>cloud(x,y,r));text(c,'積乱雲',xf+56,252,12);
      for(let x=xf-36;x<xf+6;x+=9){const o=(t*70+x*3)%34;line(c,[[x,312+o],[x-3,321+o]],BLUE,2)}
      if(Math.sin(t*5)>.93)text(c,'⚡',xf-4,318,24,GLD);
      for(let j=0;j<3;j++){const q=(t*.35+j/3)%1;arrow(c,xf+34-q*22,G-14-q*80,xf+27-q*22,G-36-q*80,RED,4)}
      arrow(c,xf-80,G-22,xf-40,G-22,BLUE,6);text(c,'寒気',xf-70,G-52,15,BLUE);text(c,'暖気',xf+75,G-50,15,RED);}
    c.restore();c.fillStyle='#9ccb86';c.fillRect(0,G,360,10);circle(c,A,G,5,INK);
    const passed=xf>A,rain=w?(xf<A&&A-xf<135):(A>xf-38&&A<xf+8);
    const info=w?[passed?'暖かい':'すずしい',passed?'南寄りの風':'東寄りの風',rain?'弱い雨が長く':passed?'雨がやむ':xf+340>A?'雲がふえる':'晴れ']:[passed?'気温が下がる':'暖かい',passed?'北寄りの風':'南寄りの風',rain?'強いにわか雨・雷':passed?'天気は回復へ':'晴れ・くもり'];
    c.fillStyle='#fff';c.fillRect(8,404,344,38);c.strokeStyle=INK;c.lineWidth=1;c.strokeRect(8,404,344,38);text(c,'A地点の様子：'+info.join('／'),180,423,12);
    a.say(w?(passed?'温暖前線が通過：気温が上がり、雨がやみます。':rain?'前線が近づき、乱層雲から弱い雨が広い範囲で長く降ります。':'暖気が寒気の上にゆるやかにはい上がり、先に高い雲が現れます。'):(passed?'寒冷前線が通過：気温が急に下がり、北寄りの風に変わります。':rain?'積乱雲がかかり、せまい範囲に強い雨。雷や突風も。':'寒気が暖気の下にもぐりこみ、暖気を急におし上げます。'))}})
};

/* <練習> 計算問題（数字は毎回変わる） */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const DRILL={
chisou:[()=>{const h=rnd(6,12)*10,z=rnd(5,30);return{q:`標高${h}mの地点でボーリング調査をすると、地表から深さ${z}mに火山灰の層の上面がありました。この上面の標高は何mですか。`,a:h-z,u:'m',e:`標高＝地表の標高−深さ＝${h}−${z}＝${h-z}m`}},
  ()=>{const h=rnd(5,9)*10,z=rnd(5,20),h2=h+rnd(1,4)*5;return{q:`地層が水平な地域があります。標高${h}mのX地点では深さ${z}mにかぎ層があります。標高${h2}mのY地点では、深さ何mにありますか。`,a:h2-(h-z),u:'m',e:`かぎ層の標高は ${h}−${z}＝${h-z}m。水平なのでY地点でも同じ。深さ＝${h2}−${h-z}＝${h2-h+z}m`}},
  ()=>{const v=rnd(1,4),m=rnd(2,9)*v;return{q:`海底に1年で${v}mmずつ土砂が積もるとします。厚さ${m}mの地層ができるには何年かかりますか。`,a:m*1000/v,u:'年',e:`${m}m＝${m*1000}mm。${m*1000}÷${v}＝${m*1000/v}年`}}],
jishin:[()=>{const t=rnd(5,30),v=rnd(5,8);return{q:`P波の速さが${v}km/sのとき、震源から${v*t}kmの地点にP波が届くのは、地震発生の何秒後ですか。`,a:t,u:'秒',e:`時間＝距離÷速さ＝${v*t}÷${v}＝${t}秒`}},
  ()=>{const k=rnd(3,20),d=k*8;return{q:`P波が8km/s、S波が4km/sで伝わるとき、震源から${d}kmの地点の初期微動継続時間は何秒ですか。`,a:k,u:'秒',e:`S波 ${d}÷4＝${d/4}秒、P波 ${d}÷8＝${d/8}秒。差は ${k}秒`}},
  ()=>{const k=rnd(3,8),n=rnd(2,4);return{q:`震源から${k*10}kmの地点の初期微動継続時間は${k}秒でした。初期微動継続時間が${k*n}秒の地点は、震源から何kmですか。`,a:k*10*n,u:'km',e:`初期微動継続時間は震源からの距離に比例。${n}倍なので ${k*10}×${n}＝${k*10*n}km`}}],
shigoto:[()=>{const f=rnd(2,20),m=rnd(2,9);return{q:`${f}Nの力で物体を力の向きに${m}m動かしました。仕事は何Jですか。`,a:f*m,u:'J',e:`仕事＝力×距離＝${f}×${m}＝${f*m}J`}},
  ()=>{const w=rnd(2,20)*2,h=rnd(1,5)*10;return{q:`重さ${w}Nの物体を、動滑車1個で${h}cm持ち上げます。ひもは何cm引きますか。（滑車の重さと摩擦は考えない）`,a:h*2,u:'cm',e:`動滑車では力は半分の${w/2}N、引く長さは2倍の ${h*2}cm`}},
  ()=>{const p=rnd(2,15),s=rnd(2,10);return{q:`${p*s}Jの仕事を${s}秒で行いました。仕事率は何Wですか。`,a:p,u:'W',e:`仕事率＝仕事÷時間＝${p*s}÷${s}＝${p}W`}}],
furyoku:[()=>{const w=rnd(20,60)/10,f=rnd(5,18)/10,r=Math.round((w-f)*10)/10;return{q:`空気中で${w.toFixed(1)}Nを示す物体を水に沈めると、ばねばかりは${r.toFixed(1)}Nになりました。浮力は何Nですか。`,a:f,u:'N',e:`浮力＝空気中の値−水中の値＝${w.toFixed(1)}−${r.toFixed(1)}＝${f}N`}},
  ()=>{const v=rnd(1,9)*100;return{q:`体積${v}cm³の物体をすべて水に沈めました。浮力は何Nですか。（水1cm³は1g、100gにはたらく重力を1Nとする）`,a:v/100,u:'N',e:`おしのけた水は${v}g。浮力＝${v}÷100＝${v/100}N`}}]};
function drill(kind){
  const d=document.createElement('div');d.className='an';d.innerHTML='<h5>✏️ &lt;練習&gt; 次の計算をしなさい</h5><p class="q" style="font-weight:700;line-height:1.8;text-align:left"></p><input inputmode="decimal" aria-label="答え" style="font-size:20px;width:8em;text-align:right;padding:6px 10px;border:2px solid #d6273a;border-radius:10px"> <b class="u"></b><div><button type="button">答え合わせ</button><button type="button">つぎの問題</button></div><div class="an-cap" aria-live="polite" hidden></div><p class="sc" style="margin:4px 0;font-size:13px"></p>';
  const [ok,next]=d.querySelectorAll('button'),inp=d.querySelector('input'),res=d.querySelector('.an-cap');let n=0,p,right=0,total=0,done=false;
  const make=()=>{const g=DRILL[kind];p=g[n++%g.length]();d.querySelector('.q').textContent=p.q;d.querySelector('.u').textContent=p.u;inp.value='';res.hidden=true;done=false};
  ok.onclick=()=>{const t=inp.value.normalize('NFKC').replace(/[,\s]/g,'');res.hidden=false;res.classList.remove('pop');void res.offsetWidth;res.classList.add('pop');
    if(t===''||isNaN(+t)){res.textContent='数字を入れてください。';return}
    const good=Math.abs(+t-p.a)<1e-6;if(!done){done=true;total++;if(good)right++}
    res.textContent=(good?'🎉 正解！　':'もう一度考えてみよう。解き方：')+p.e;d.querySelector('.sc').textContent=`正解 ${right}／${total}問`};
  next.onclick=make;inp.onkeydown=e=>{if(e.key==='Enter')ok.onclick()};make();return d}
window.GM_DRILL=drill;
window.GM_ANIM=ANIM;
const units=[...document.querySelectorAll('.unit,.unit-card')];
const head=u=>(u.querySelector('.unit-header,.unit-title')||{textContent:''}).textContent;
const file=location.pathname.split('/').pop();
function mount(key,u){if(!u||u.querySelector('.an[data-k="'+key+'"]'))return;const d=ANIM[key]();d.dataset.k=key;const after=u.querySelector('.mt-btn')||u.querySelector('.unit-header,.unit-title');after?after.after(d):u.prepend(d)}
const by=(re)=>units.find(u=>re.test(head(u)))||units.find(u=>re.test(u.textContent));
const dm=(kind,u,end)=>{if(!u)return;const d=drill(kind);end?(u.querySelector('.unit-body')||u).appendChild(d):(u.querySelector('.mt-btn')||u.querySelector('.unit-header,.unit-title')).after(d)};
if(/^chisou1?\.html/.test(file)){mount('history',by(/大地の変動/));mount('fault',by(/大地の変動/));dm('chisou',by(/柱状図/),1)}
if(/^jishin1?\.html/.test(file))dm('jishin',units.find(u=>/計算/.test(head(u))),1);
if(/^shigoto_ch/.test(file))dm('shigoto',units.find(u=>/仕事とは/.test(head(u))),1);
if(/^furyoku_ch/.test(file))dm('furyoku',units[0],1);
if(/^jishin1?\.html/.test(file))mount('wave',by(/地震波|地震の観測/));
if(/^gouryoku_ch/.test(file)){mount('compose',by(/力の合成/));mount('slope',by(/斜面上/))}
if(/^shigoto_ch/.test(file))mount('pulley',by(/定滑車と動滑車/));
if(/^undou_ch/.test(file)&&units.length&&!document.querySelector('.an[data-k="pendulum"]')){const d=ANIM.pendulum();d.dataset.k='pendulum';const q=units.find(u=>/入試/.test(head(u)));q?q.before(d):units[units.length-1].after(d)}
if(/^furyoku_ch/.test(file))mount('buoyancy',units[0]);
const at=re=>units.find(u=>re.test(head(u)));
if(/^jintai_ch01/.test(file))mount('digest',at(/消化・消化管/));
if(/^jintai_ch02/.test(file))mount('lung',at(/肺の模型/));
if(/^tenki2_ch02/.test(file))mount('pressure',at(/高気圧と低気圧/));
if(/^tenki2_ch03/.test(file))mount('front',at(/寒冷前線と温暖前線/));
})();

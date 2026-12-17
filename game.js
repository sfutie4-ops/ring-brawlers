(()=>{var ca=[["Fish slap","Something fishy\u2026","#6fdbff",1,1.15],["Banana","Don\u2019t slip!","#ffd447",2.25,1.3],["Heart","Much love!","#ff5693",0,.72],["Blee!","Bleeeeh!","#ffbf4a",0,.6],["Tomato","Boooo!","#ff4932",-1.4,.92],["Pie toss","Dessert\u2019s ready!","#fff1d6",.12,1.32],["LOL","That was hilarious!","#60d3ff",0,.62],["Crown","Your Majesty.","#ffe78a",0,1.15],["Fireball","Too hot to handle!","#ff7730",0,.26],["Snowball","Chill out!","#b8ebff",2,1.35],["Zap","Shocking move!","#ffe433",0,.25],["Rose","For you!","#fd466c",.85,1.1],["Coffee","Wake up!","#f9c691",0,.86],["Mischief","Just as planned\u2026","#c766ff",0,.66],["Boo!","Did I scare you?","#ccd6ff",0,.81],["Respect","Well played!","#ffc845",0,.68]],af=[9,3,11,6,5,4,13,15,10,8,14,2,0,1,12,7],lf=i=>{let e=new Image;return e.src=i,e},fm=lf("taunts.png"),of=lf("impacts.webp"),{min:ls,max:Br,sin:jn,cos:dm,PI:Ln}=Math;function Hn(i,e=!1){let t=document.createElement("i");return t.className=e?"portrait":"sticker",t.setAttribute("aria-hidden","true"),t.style.backgroundPosition=i%4*100/3+"% "+Math.floor(i/4)*100/(e?2:3)+"%",t}function cf(i){let e=document.querySelector("#reactions"),t=e.getContext("2d"),n,s=()=>{cancelAnimationFrame(n),e.hidden=!0};function r(o,a){s();let l=document.querySelector(o==="w"?"#white .portrait":"#black .portrait"),c=document.querySelector(o==="w"?"#black .portrait":"#white .portrait");if(!l||!c||document.body.classList.contains("film"))return;let h=o==="w"?1:-1,u=innerWidth,f=innerHeight,d=ls(2,devicePixelRatio),g=ls(102,Br(62,u*.11),f*.19);e.hidden=!1,e.width=u*d,e.height=f*d,t.setTransform(d,0,0,d,0,0);let _=K=>{let O=K.getBoundingClientRect();return[O.x+O.width/2,O.y+O.height/2]},[m,p]=_(l),[y,M]=_(c),[,,v,T,E]=ca[a],R=[2,7,11,15].includes(a),C=matchMedia("(prefers-reduced-motion: reduce)").matches,b=a===8||a===10,x=C?1:b?620:a===14?1150:920,w=ls(f*.24,Br(60,Math.abs(y-m)*.26),p-g*.65),L=performance.now();C||l.animate([{transform:"none"},{transform:"rotate("+-h*18+"deg) scale(.87)"},{transform:"translateX("+8*h+"px) scale(1.16)"},{transform:"none"}],{duration:380}),i(b?700:330,b?110:880,.22,.055);let D=!1;function N(K,O,Q,re=0,ee=1,pe=1,ye=-1,G=a){let ce=ye>=0&&of.naturalWidth>0,de=ce?of:fm;de.naturalWidth&&(t.save(),t.translate(K,O),t.rotate(re),t.scale(pe,1),t.globalAlpha=ee,!ce&&ye>=0&&(Q*=.57),t.drawImage(de,192*(ce?ye:G%4),192*(ce?a:Math.floor(G/4)),192,192,-Q/2,-Q/2,Q,Q),t.restore())}function H(K){let O=b?K*K:K,Q=jn(K*Ln),re=a===14?jn(K*Ln*4)*Q*24:a===10?jn(K*Ln*8)*Q*20:a===2?10*jn(K*Ln*3)*Q:0;return[m+(y-m)*O,p+(M-p)*O-4*w*E*K*(1-K)+re]}function k(K){if(document.body.classList.contains("film")||document.querySelector("dialog[open]")||u!==innerWidth||f!==innerHeight)return s();let O=Br(0,K-L),Q=ls(1,O/x),re=jn(Ln*Q);if(t.clearRect(0,0,u,f),Q<1){let[ee,pe]=H(Q);for(let G=11;G>=1;G--){let ce=Q-G*.014;if(ce<0)continue;let[de,z]=H(ce),te=1-G/12;a===2||a===11||a===14?G%3===0&&N(de,z+jn(G+O*.007)*14,g*te*.46,G*.25,te,1,-1,a===11?2:a):(t.globalAlpha=te*.8,t.fillStyle=G%3?v:"#fff9ce",t.beginPath(),t.arc(de,z+jn(G*4+O*.012)*G*1.2,Br(.2,te*g*(b?.17:.085)),0,2*Ln),t.fill(),t.globalAlpha=1)}let ye=a===0?.58*(2*Q-1)+jn(6*Ln*Q)*.2:a===8?-.16*re:T*2*Ln*Q+.2*jn(Q*Ln*4);N(ee,pe,g*(.55+.56*re+.3*Q),ye*h,1,a===0||a===8?h:1)}else{if(!D){D=!0;let de=[260,550,784,430,192,142,620,990,180,560,1200,690,355,214,390,660][a];i(de,R?de*1.5:de*.35,.21,.073,b?"triangle":"sine"),C||c.animate(R?[{transform:"none"},{transform:"translateY(-12px) scale(1.18)"},{transform:"none"}]:[0,1,-.72,.53,-.25,0].map(z=>({transform:"translateX("+h*z*9+"px) rotate("+z*h*18+"deg)"})),{duration:450})}let ee=(O-x)/1020;if(ee>=1)return s();let pe=(R?1.1:.83)*g*(1-(1-ee)**4),ye=ls(1,(1-ee)*5),G=Br(g*.77,ls(u-g*.77,y)),ce=M-pe;if(!C&&[0,1,4,5,8,9,2,11].includes(a))for(let de=0;de<13;de++){let z=Ln*2*de/13,te=(1+de%3*.23)*g,B=y+dm(z)*te*ee,F=M+(jn(z)-1.2)*te*ee+(R?0:g*1.7*ee*ee);R?N(B,F,g*.25*(1-ee),z*.16,ye,1,-1,2):(t.globalAlpha=ye,t.fillStyle=de%2?v:"#fff3cd",t.beginPath(),t.ellipse(B,F,5*(1-ee),9*(1-ee),z-Ln/2,0,2*Ln),t.fill(),t.globalAlpha=1)}N(G,C?M-g*.8:ce,g*1.8,0,ye,a===0||a===8?h:1,C?3:ls(11,Math.floor(ee*12)))}n=requestAnimationFrame(k)}n=requestAnimationFrame(k)}return{play:r,clear:s}}var Uc=["Lion","Dragon","Fox","Owl","Panther","Wolf","Rabbit","Panda","Bear","Serpent","Pirate cat","Frog"],cs=i=>document.getElementById(i),ha=i=>Array.from(String(i||"").replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim()).slice(0,16).join("");function hf(i,e,t,n){let s=cs("profile"),r=cs("nickname"),o=cs("heroGrid"),a=cs("heroForm"),l=e("players",{}),c=m=>m==="b"&&i()==="cpu"?"cpu":m,h=m=>{if(i()==="online")return ECON.seat(m);let p=c(m),y=l[p],M=y?.icon;return{icon:Uc[M]&&Number.isInteger(M)?M:{w:0,b:5,cpu:1}[p],name:ha(y?.name)||{w:i()==="cpu"?"You":"Player 1",b:"Player 2",cpu:"Ember"}[p]}},u,f;function d(m){let p=document.createElement("button"),y=h(m);p.type="button",p.className="badge",p.dataset.seat=m,p.title="Edit name and avatar",p.setAttribute("aria-label","Edit "+(c(m)==="cpu"?"CPU":m==="w"?"White":"Black")+" profile, "+y.name);let M=document.createElement("strong");M.textContent=y.name;let v=document.createElement("span");return v.textContent="\u270E",p.append(Hn(y.icon,!0),M,v),p.onclick=()=>_(m),p}function g(){let m=cs("heroPreview"),p=document.createElement("strong");p.textContent=ha(r.value)||h(u).name;let y=document.createElement("small");y.textContent=Uc[f],m.replaceChildren(Hn(f,!0),p,y);for(let[M,v]of Array.from(o.children).entries())v.setAttribute("aria-pressed",f===M)}function _(m){if(i()==="online")return ECON.badge(m);n()||(u=m,f=h(m).icon,cs("seat").textContent=c(m)==="cpu"?"CPU \xB7 Black":m==="w"?"White":"Black",r.value=ha(l[c(m)]?.name),r.placeholder=h(m).name,r.setCustomValidity(""),g(),s.showModal())}r.oninput=()=>{r.setCustomValidity(""),g()};for(let[m,p]of Uc.entries()){let y=document.createElement("button");y.type="button",y.title=p,y.setAttribute("aria-label",p),y.append(Hn(m,!0)),y.onclick=()=>{f=m,g()},o.append(y)}return a.onsubmit=m=>{m.preventDefault();let p=ha(r.value);if(!p&&r.value){r.setCustomValidity("Enter a name or leave blank for the default."),r.reportValidity();return}l[c(u)]={name:p,icon:f},t("players",l);for(let y of document.querySelectorAll("button[data-seat]"))y.dataset.seat===u&&y.replaceWith(d(u));s.close()},cs("cancelProfile").onclick=()=>s.close(),{get:h,badge:d,close:()=>s.close()}}var Ws=class{constructor(e,t=Date.now()){this.initial=e*1e3,this.left={w:this.initial,b:this.initial},this.reserve=3e5,this.turn="w",this.stamp=t,this.started=this.paused=this.moving=this.ended=!1,this.flag=null}tick(e=Date.now()){let t=Math.max(0,e-this.stamp);if(this.stamp=Math.max(this.stamp,e),!(this.ended||this.moving)){if(this.paused){let n=Math.min(this.reserve,t);t-=n,this.reserve-=n,this.reserve||(this.paused=!1)}this.started&&!this.paused&&(this.left[this.turn]=Math.max(0,this.left[this.turn]-t),this.left[this.turn]||(this.flag=this.turn,this.ended=!0))}}start(e){this.tick(e),this.started=!0}pause(e){return this.tick(e),this.ended||this.moving||!this.reserve?!1:(this.paused=!0,!0)}resume(e){this.tick(e),this.paused=!1}move(e){return this.tick(e),this.ended||this.paused||this.moving?!1:(this.started=this.moving=!0,!0)}ready(e,t){this.tick(t),this.turn=e,this.moving=!1}get elapsed(){return 2*this.initial-this.left.w-this.left.b}};function hi(i){let e=Math.max(0,Math.ceil(i/1e3));return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Fc(i){let e={w:0,b:0},t={p:1,n:3,b:3,r:5,q:9};for(let n of i)n.captured&&(e[n.color]+=t[n.captured]);return e}var tt=i=>document.querySelector(i),Bc=(i,e)=>{try{return JSON.parse(localStorage.getItem("eclipse."+i))??e}catch{return e}},Oc=(i,e)=>{try{localStorage.setItem("eclipse."+i,JSON.stringify(e))}catch{}},uf=[1,3,5,10,15,30],pm=["Your move!","Is that your plan?","Better guard that king.","I saw that coming.","Catch me if you can!","One more move\u2026","Nice move!","Good game!"],mm=[["Patience. I\u2019m counting squares.","I\u2019ve got a move in mind."],["Just the first part.","You\u2019ll see soon enough."],["My king likes a little danger.","How safe is yours?"],["Then you know what comes next.","I\u2019ll have to be sneakier."],["You\u2019re running out of squares.","My knights love a chase."],["Make it count.","That\u2019s all it takes."],["Thanks. Your turn to surprise me.","You\u2019re keeping me sharp."],["Good game!","Rematch?"]],ff=i=>i[Math.floor(Math.random()*i.length)];function kc(i,e){return{kind:i,bank:new Ws(e*60),messages:[],result:null,points:{w:0,b:0},turn:"w"}}var Or=i=>i==="w"?"White":"Black";function gm(i,e){let t=i.board().flat().filter(s=>s&&s.type!=="k"),n=t.filter(s=>s.color===e);return!n.length||i.isInsufficientMaterial()?!0:n.length===1&&["b","n"].includes(n[0].type)&&t.length===1}function df({mode:i,board:e,reset:t,refresh:n,stop:s,menu:r,busy:o,sound:a,skip:l}){let c=tt("#menu"),h=tt("#lounge"),u=tt("#break"),f=tt("#bubble"),d=Bc("minutes",10);uf.includes(d)||(d=10);let g=hf(i,Bc,Oc,o),_=cf(a),m={cpu:kc("cpu",d),local:kc("local",d),online:kc("online",d)},p=()=>m[i()],y=null,M,v,T="w",E=z=>Bc("record."+z,{w:0,b:0,d:0});function R(){h.open&&h.close()}function C(){R(),g.close(),_.clear(),f.hidden=!0,clearTimeout(M),clearTimeout(v)}function b(z){let te=z.result;return te.winner==="d"?"Draw":Or(te.winner)+" wins"}function x(z,te,B){if(z.result)return;z.bank.ended=!0,z.result={winner:te,reason:B};z.kind==="online"&&ECON.ended(te,B);let F=E(z.kind);F[te]++,Oc("record."+z.kind,F),s(),C(),c.open&&c.close(),o()&&l(),n();for(let j of["mode","level","help","scores","demo","reset"])tt("#"+j).disabled=!1;a(te==="d"?240:392,790,.48,.09),k(!0)}function w(){y&&(y.tick(),y.paused?tt("#reserve").textContent=hi(y.reserve):D());let z=p();if(!z)return;let te=z.bank;if(te.tick(),te.flag&&!z.result&&(z.kind!=="online"||ECON.flagOk(te.flag))){let F=te.flag==="w"?"b":"w",j=gm(e(),F);x(z,j?"d":F,j?"Time \xB7 No mating material":"Time expired")}for(let F of["w","b"]){let j=tt("#watch-"+F);if(!j)continue;let V=hi(te.left[F]);j.textContent!==V&&(j.textContent=V),j.classList.toggle("low",te.left[F]<=3e4)}let B=tt("#elapsed");B&&(B.textContent=hi(Math.floor(te.elapsed/1e3)*1e3))}function L(z=p()?.bank){!z||o()||(w(),z.pause()&&(y=z,C(),tt("#reserve").textContent=hi(z.reserve),u.showModal()))}function D(){y&&(y.resume(),y=null,u.close(),p()&&(tt("#pause").disabled=!p().bank.reserve),i()==="rush"&&(tt("#undo").disabled=!tt("#undo").textContent.includes("Score")&&!N()))}let N=()=>!0;tt("#resume").onclick=D,u.oncancel=z=>{z.preventDefault(),D()},tt("#pause").onclick=()=>L();function H(z,te){let B=p();if(B){B.points=Fc(z),B.turn=te;for(let F of["w","b"]){let j=tt(F==="w"?"#white":"#black"),V=B.kind==="online"?ECON.tag(F):B.kind==="cpu"&&F==="b"?j.querySelector("small").textContent:Or(F);j.innerHTML='<div class="seatName"></div><div class="identity">'+V+'</div><div class="tally"><strong id="watch-'+F+'">'+hi(B.bank.left[F])+"</strong><b>"+B.points[F]+(B.points[F]===1?" pt":" pts")+"</b></div>",j.querySelector(".seatName").append(g.badge(F)),j.classList.toggle("active",!B.result&&te===F)}tt("#pause").disabled=!!B.result||!B.bank.reserve,B.result&&(tt("#call").innerHTML=b(B)+"<small>"+B.result.reason+"</small>",tt("#undo").disabled=!0),h.open&&Q()}}function k(z=!1){let te=p(),B=E(te.kind),F=te.points,j=e().history({verbose:!0}),V={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B"},ie=xe=>j.filter(me=>me.color===xe&&me.captured).map(me=>V[me.captured]).join("")||"\u2014",P=z?b(te):"Scores";r(P,te.kind==="online"?ECON.endButtons():[[te.result?"Play again":"New game",K],["Close"]]);let _e=c.querySelector("h2"),he=document.createElement("section");he.className="scorecard",he.innerHTML="<p>"+(te.result?.reason||"Game in progress")+' \xB7 <span id="elapsed">'+hi(Math.floor(te.bank.elapsed/1e3)*1e3)+'</span></p><div class="scoregrid"><b>White</b><small>Captures</small><b>Black</b><strong>'+F.w+"</strong><span>points</span><strong>"+F.b+'</strong><b class="captured">'+ie("w")+'</b><span>taken</span><b class="captured">'+ie("b")+'</b></div><p class="pieces">\u265F 1\u3000\u265E 3\u3000\u265D 3\u3000\u265C 5\u3000\u265B 9</p><small>'+(te.kind==="cpu"?"vs CPU":te.kind==="online"?"Online \xB7 your rated record":"2 players")+' \xB7 all games</small><div class="scoregrid totals"><b>'+B.w+"</b><b>"+B.d+"</b><b>"+B.b+"</b><span>White wins</span><span>Draws</span><span>Black wins</span></div>";for(let[xe,me]of["w","b"].entries()){let Ce=he.querySelectorAll(".scoregrid:first-of-type b")[xe],be=document.createElement("span");be.className="playerLabel",be.textContent=g.get(me).name,Ce.replaceChildren(Hn(g.get(me).icon,!0),be,Or(me))}_e.after(he),c.querySelector("button").classList.add("gold"),te.kind==="online"&&ECON.decorate(he)}tt("#scores").onclick=()=>k();function K(){let z=p(),te=z.bank.initial/6e4;r("New game",[["Start game",()=>{d=te,Oc("minutes",d),C(),tt("#draft").value="",s(),m[i()]=kc(i(),d),e().reset(),t()}],["Cancel"]]);let B=document.createElement("section");B.className="setup",B.innerHTML="<small>Minutes per player</small><div></div><p>Your clock starts when you select a piece. Move animations are free. Both players share five minutes of pause time.</p>"+(z.bank.started&&!z.result?'<p class="warn">Starting over ends this game without scoring it.</p>':"");let F=B.querySelector("div"),j=document.createElement("header");j.className="seats",j.append(g.badge("w"),g.badge("b")),B.prepend(j);for(let V of uf){let ie=document.createElement("button");ie.textContent=V+" min",ie.setAttribute("aria-pressed",V===te),ie.onclick=()=>{te=V;for(let P of F.children)P.setAttribute("aria-pressed",P===ie)},F.append(ie)}c.querySelector("button").classList.add("gold"),c.querySelector("h2").after(B)}let O=(z,te)=>g.get(te).name;function Q(){let z=p(),te=tt("#feed");if(z){if(te.replaceChildren(),!z.messages.length){let B=document.createElement("p");B.textContent=z.kind==="cpu"?"Playful replies from the CPU are scripted.":z.kind==="online"?"Live chat with your opponent. Keep it friendly!":"Chat on this device. Choose your side before sending.",te.append(B)}for(let B of z.messages){let F=document.createElement("div"),j=document.createElement("b");j.append(Hn(g.get(B.c).icon,!0),document.createTextNode(O(z,B.c)+" \xB7 "+(z.kind==="cpu"&&B.c==="b"?"CPU":Or(B.c)))),F.className=B.c+(B.taunt?" shout":""),F.append(j),B.icon>=0&&F.append(Hn(B.icon)),F.append(document.createTextNode(B.body)),te.append(F)}te.scrollTop=te.scrollHeight}}function re(z,te,B,F,j=-1){if(z.messages.push({c:te,body:B,taunt:F,icon:j}),z.messages.length>60&&z.messages.shift(),z===p()){if(h.open){Q();return}j>=0&&_.play(te,j),clearTimeout(M),f.hidden=!1,f.className=te+(F?" shout":""),f.textContent=O(z,te)+"  \xB7  "+B,j>=0&&f.prepend(Hn(j)),f.getAnimations().forEach(V=>V.cancel()),f.animate([{opacity:0,transform:"translate(-50%,10px) scale(.91)"},{opacity:1,transform:"translate(-50%,0) scale(1)"}],{duration:220}),M=setTimeout(()=>f.hidden=!0,j>=0?2e3:F?3200:4200)}}function ee(z,te=-1,B=-1){let F=p(),j=z.trim().slice(0,140);if(!F||!j)return;let V=te>=0||B>=0;if(V&&R(),re(F,F.kind==="online"?ECON.me():T,j,V,B),F.kind==="online"&&ECON.chat(j,te,B),te>=0&&(a(496,682,.16,.05),a(811,572,.24,.03)),F.kind==="cpu"){let _e=function(){if(p()===F){if(o()||c.open||tt("#profile").open){v=setTimeout(_e,250);return}re(F,"b",P,V,ie)}};clearTimeout(v);let ie=B>=0?af[B]:-1,P=ie>=0?ca[ie][1]:V?ff(mm[te]):/\b(hello|hi|hey|glhf)\b/i.test(j)?"Hello! Good luck.":/\b(gg|good game)\b/i.test(j)?"Good game!":F.result?"Another round?":e().inCheck()?"That king needs a way out.":ff(["I\u2019m watching the center.","Your move, strategist.","This board has a few surprises left.","I\u2019ll let my pieces answer."]);v=setTimeout(_e,V?2200:690)}}function pe(z){T=z;for(let te of tt("#authors").children)te.setAttribute("aria-pressed",te.dataset.side===z)}for(let z of tt("#authors").children)z.onclick=()=>pe(z.dataset.side);function ye(z){if(!(!p()||o())){f.hidden=!0,tt("#authors").hidden=i()==="cpu"||i()==="online";for(let te of tt("#authors").children){let B=te.dataset.side,F=g.get(B),j=document.createElement("span");j.textContent=Or(B)+" \xB7 "+F.name,te.replaceChildren(Hn(F.icon,!0),j)}pe(i()==="cpu"?"w":i()==="online"?ECON.me():e().turn()),tt("#chatTitle").textContent=z?"Taunts":"Match chat",tt("#feed").hidden=tt("#sendForm").hidden=z,tt("#emotes").hidden=!z,tt("#emotes details").open=!1,tt("#chatToggle").textContent=z?"Open chat":"Quick taunts",tt("#chatToggle").onclick=()=>ye(!z),h.open||h.showModal(),Q()}}tt("#talk").onclick=()=>ye(!1),tt("#taunt").onclick=()=>ye(!0),tt("#closeChat").onclick=R,tt("#sendForm").onsubmit=z=>{z.preventDefault(),ee(tt("#draft").value),tt("#draft").value=""};for(let[z,te]of pm.entries()){let B=document.createElement("button");B.textContent=te,B.onclick=()=>ee(te,z),tt("#quips").append(B)}for(let[z,[te,B]]of ca.entries()){let F=document.createElement("button");F.title=B,F.append(Hn(z),document.createTextNode(te)),F.onclick=()=>ee(B,-1,z),tt("#emoteGrid").append(F)}function G(){C(),tt("#draft").value="";let z=p()?.bank;z?.started&&!z.ended&&z.pause()}function ce(){p()?.bank.resume()}function de(){let z=p();if(z&&e().isGameOver()){z.points=Fc(e().history({verbose:!0}));let te=e().isCheckmate();x(z,te?e().turn()==="w"?"b":"w":"d",te?"Checkmate":e().isStalemate()?"Stalemate":e().isThreefoldRepetition()?"Repetition":e().isInsufficientMaterial()?"Insufficient material":"Draw")}}return{incoming:(c_,b_,t_,j_)=>{let z=p();z&&(re(z,c_,b_,t_,j_),t_&&j_<0&&(a(496,682,.16,.05),a(811,572,.24,.03)))},finish:(w_,r_)=>{let z=p();z&&x(z,w_,r_)},fresh:q_=>{m.online=kc("online",q_)},restart:q_=>{d=q_,Oc("minutes",d),C(),tt("#draft").value="",s(),m[i()]=kc(i(),d),e().reset(),t()},bank:()=>p()?.bank,state:()=>p(),scores:k,record:E,pulse:w,leave:G,arrive:ce,commit:de,hud:H,newGame:K,pause:L,resume:D,closeChat:R,setRushReserve:z=>N=z,paused:()=>!!y,over:()=>!!p()?.result,ready:()=>{let z=p().bank;z.moving&&!z.ended&&z.ready(e().turn())},undo:()=>p().bank.ready(e().turn()),start:()=>{p()&&p().bank.start()},move:()=>(w(),p()?.bank.move()??!0),controls:z=>{z||g.close();for(let te of["scores","taunt","talk","pause"])tt("#"+te).disabled=!z}}}function _m(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function xm(i,e,t,n,s){let r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function vm(...i){let[e,...t]=i,n=e;for(let s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function ym(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function Mm(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Xs(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Xs.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}Mm(Xs,Error);function zc(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Xs.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=zc("",r.line.toString().length," "),c=t[s.line-1],h=s.line===a.line?a.column:c.length+1,u=h-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+zc("",s.column-1," ")+zc("",u,"^")}else e+=`
 at `+o}return e};Xs.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function o(c){return t[c.type](c)}function a(c){var h=c.map(o),u,f;if(h.sort(),h.length>0){for(u=1,f=1;u<h.length;u++)h[u-1]!==h[u]&&(h[f]=h[u],f++);h.length=f}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function bm(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:aa},r=aa,o="[",a='"',l="]",c=".",h="O-O-O",u="O-O",f="0-0-0",d="0-0",g="$",_="{",m="}",p=";",y="(",M=")",v="1-0",T="0-1",E="1/2-1/2",R="*",C=/^[a-zA-Z]/,b=/^[^"]/,x=/^[0-9]/,w=/^[.]/,L=/^[a-zA-Z1-8\-=]/,D=/^[+#]/,N=/^[!?]/,H=/^[^}]/,k=/^[^\r\n]/,K=/^[ \t\r\n]/,O=nn("tag pair"),Q=Pt("[",!1),re=Pt('"',!1),ee=Pt("]",!1),pe=nn("tag name"),ye=gn([["a","z"],["A","Z"]],!1,!1),G=nn("tag value"),ce=gn(['"'],!0,!1),de=nn("move number"),z=gn([["0","9"]],!1,!1),te=Pt(".",!1),B=gn(["."],!1,!1),F=nn("standard algebraic notation"),j=Pt("O-O-O",!1),V=Pt("O-O",!1),ie=Pt("0-0-0",!1),P=Pt("0-0",!1),_e=gn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),he=gn(["+","#"],!1,!1),xe=nn("suffix annotation"),me=gn(["!","?"],!1,!1),Ce=nn("NAG"),be=Pt("$",!1),I=nn("brace comment"),S=Pt("{",!1),W=gn(["}"],!0,!1),se=Pt("}",!1),ue=nn("rest of line comment"),le=Pt(";",!1),Ee=gn(["\r",`
`],!0,!1),Se=nn("variation"),Pe=Pt("(",!1),Je=Pt(")",!1),we=nn("game termination marker"),Be=Pt("1-0",!1),He=Pt("0-1",!1),Xe=Pt("1/2-1/2",!1),Oe=Pt("*",!1),ot=nn("whitespace"),je=gn([" ","	","\r",`
`],!1,!1),mt=function(X,J){return ym(X,J)},q=function(X){return Object.fromEntries(X)},Ie=function(X,J){return[X,J]},fe=function(X,J){return{root:X,marker:J}},ge=function(X,J){return vm(_m(X),...J.flat())},De=function(X,J,Z,ve,Ue){return xm(X,J,Z,ve,Ue)},Ne=function(X){return X},et=function(X){return X.replace(/[\r\n]+/g," ")},Tt=function(X){return X.trim()},zt=function(X){return X},ut=function(X,J){return{result:X,comment:J}},ne=e.peg$currPos|0,Yt=[{line:1,column:1}],cn=ne,rs=e.peg$maxFailExpected||[],Ae=e.peg$silentFails|0,ci;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function Pt(X,J){return{type:"literal",text:X,ignoreCase:J}}function gn(X,J,Z){return{type:"class",parts:X,inverted:J,ignoreCase:Z}}function Hs(){return{type:"end"}}function nn(X){return{type:"other",description:X}}function os(X){var J=Yt[X],Z;if(J)return J;if(X>=Yt.length)Z=Yt.length-1;else for(Z=X;!Yt[--Z];);for(J=Yt[Z],J={line:J.line,column:J.column};Z<X;)i.charCodeAt(Z)===10?(J.line++,J.column=1):J.column++,Z++;return Yt[X]=J,J}function Ur(X,J,Z){var ve=os(X),Ue=os(J),ze={source:n,start:{offset:X,line:ve.line,column:ve.column},end:{offset:J,line:Ue.line,column:Ue.column}};return ze}function Ve(X){ne<cn||(ne>cn&&(cn=ne,rs=[]),rs.push(X))}function Ic(X,J,Z){return new Xs(Xs.buildMessage(X,J),X,J,Z)}function aa(){var X,J,Z;return X=ne,J=Lc(),Z=Y(),X=mt(J,Z),X}function Lc(){var X,J,Z;for(X=ne,J=[],Z=la();Z!==t;)J.push(Z),Z=la();return Z=$e(),X=q(J),X}function la(){var X,J,Z,ve,Ue,ze,Dt;return Ae++,X=ne,$e(),i.charCodeAt(ne)===91?(J=o,ne++):(J=t,Ae===0&&Ve(Q)),J!==t?($e(),Z=Nc(),Z!==t?($e(),i.charCodeAt(ne)===34?(ve=a,ne++):(ve=t,Ae===0&&Ve(re)),ve!==t?(Ue=A(),i.charCodeAt(ne)===34?(ze=a,ne++):(ze=t,Ae===0&&Ve(re)),ze!==t?($e(),i.charCodeAt(ne)===93?(Dt=l,ne++):(Dt=t,Ae===0&&Ve(ee)),Dt!==t?X=Ie(Z,Ue):(ne=X,X=t)):(ne=X,X=t)):(ne=X,X=t)):(ne=X,X=t)):(ne=X,X=t),Ae--,X===t&&Ae===0&&Ve(O),X}function Nc(){var X,J,Z;if(Ae++,X=ne,J=[],Z=i.charAt(ne),C.test(Z)?ne++:(Z=t,Ae===0&&Ve(ye)),Z!==t)for(;Z!==t;)J.push(Z),Z=i.charAt(ne),C.test(Z)?ne++:(Z=t,Ae===0&&Ve(ye));else J=t;return J!==t?X=i.substring(X,ne):X=J,Ae--,X===t&&(J=t,Ae===0&&Ve(pe)),X}function A(){var X,J,Z;for(Ae++,X=ne,J=[],Z=i.charAt(ne),b.test(Z)?ne++:(Z=t,Ae===0&&Ve(ce));Z!==t;)J.push(Z),Z=i.charAt(ne),b.test(Z)?ne++:(Z=t,Ae===0&&Ve(ce));return X=i.substring(X,ne),Ae--,J=t,Ae===0&&Ve(G),X}function Y(){var X,J,Z;return X=ne,J=oe(),$e(),Z=at(),Z===t&&(Z=null),$e(),X=fe(J,Z),X}function oe(){var X,J,Z,ve;for(X=ne,J=ke(),J===t&&(J=null),Z=[],ve=ae();ve!==t;)Z.push(ve),ve=ae();return X=ge(J,Z),X}function ae(){var X,J,Z,ve,Ue,ze,Dt,Gn;if(X=ne,$e(),$(),$e(),J=Te(),J!==t){for(Z=Le(),Z===t&&(Z=null),ve=[],Ue=Fe();Ue!==t;)ve.push(Ue),Ue=Fe();for(Ue=$e(),ze=ke(),ze===t&&(ze=null),Dt=[],Gn=Ge();Gn!==t;)Dt.push(Gn),Gn=Ge();X=De(J,Z,ve,ze,Dt)}else ne=X,X=t;return X}function $(){var X,J,Z,ve,Ue,ze;for(Ae++,X=ne,J=[],Z=i.charAt(ne),x.test(Z)?ne++:(Z=t,Ae===0&&Ve(z));Z!==t;)J.push(Z),Z=i.charAt(ne),x.test(Z)?ne++:(Z=t,Ae===0&&Ve(z));if(i.charCodeAt(ne)===46?(Z=c,ne++):(Z=t,Ae===0&&Ve(te)),Z!==t){for(ve=$e(),Ue=[],ze=i.charAt(ne),w.test(ze)?ne++:(ze=t,Ae===0&&Ve(B));ze!==t;)Ue.push(ze),ze=i.charAt(ne),w.test(ze)?ne++:(ze=t,Ae===0&&Ve(B));J=[J,Z,ve,Ue],X=J}else ne=X,X=t;return Ae--,X===t&&(J=t,Ae===0&&Ve(de)),X}function Te(){var X,J,Z,ve,Ue,ze;if(Ae++,X=ne,J=ne,i.substr(ne,5)===h?(Z=h,ne+=5):(Z=t,Ae===0&&Ve(j)),Z===t&&(i.substr(ne,3)===u?(Z=u,ne+=3):(Z=t,Ae===0&&Ve(V)),Z===t&&(i.substr(ne,5)===f?(Z=f,ne+=5):(Z=t,Ae===0&&Ve(ie)),Z===t&&(i.substr(ne,3)===d?(Z=d,ne+=3):(Z=t,Ae===0&&Ve(P)),Z===t))))if(Z=ne,ve=i.charAt(ne),C.test(ve)?ne++:(ve=t,Ae===0&&Ve(ye)),ve!==t){if(Ue=[],ze=i.charAt(ne),L.test(ze)?ne++:(ze=t,Ae===0&&Ve(_e)),ze!==t)for(;ze!==t;)Ue.push(ze),ze=i.charAt(ne),L.test(ze)?ne++:(ze=t,Ae===0&&Ve(_e));else Ue=t;Ue!==t?(ve=[ve,Ue],Z=ve):(ne=Z,Z=t)}else ne=Z,Z=t;return Z!==t?(ve=i.charAt(ne),D.test(ve)?ne++:(ve=t,Ae===0&&Ve(he)),ve===t&&(ve=null),Z=[Z,ve],J=Z):(ne=J,J=t),J!==t?X=i.substring(X,ne):X=J,Ae--,X===t&&(J=t,Ae===0&&Ve(F)),X}function Le(){var X,J,Z;for(Ae++,X=ne,J=[],Z=i.charAt(ne),N.test(Z)?ne++:(Z=t,Ae===0&&Ve(me));Z!==t;)J.push(Z),J.length>=2?Z=t:(Z=i.charAt(ne),N.test(Z)?ne++:(Z=t,Ae===0&&Ve(me)));return J.length<1?(ne=X,X=t):X=J,Ae--,X===t&&(J=t,Ae===0&&Ve(xe)),X}function Fe(){var X,J,Z,ve,Ue;if(Ae++,X=ne,$e(),i.charCodeAt(ne)===36?(J=g,ne++):(J=t,Ae===0&&Ve(be)),J!==t){if(Z=ne,ve=[],Ue=i.charAt(ne),x.test(Ue)?ne++:(Ue=t,Ae===0&&Ve(z)),Ue!==t)for(;Ue!==t;)ve.push(Ue),Ue=i.charAt(ne),x.test(Ue)?ne++:(Ue=t,Ae===0&&Ve(z));else ve=t;ve!==t?Z=i.substring(Z,ne):Z=ve,Z!==t?X=Ne(Z):(ne=X,X=t)}else ne=X,X=t;return Ae--,X===t&&Ae===0&&Ve(Ce),X}function ke(){var X;return X=Ke(),X===t&&(X=Ye()),X}function Ke(){var X,J,Z,ve,Ue;if(Ae++,X=ne,i.charCodeAt(ne)===123?(J=_,ne++):(J=t,Ae===0&&Ve(S)),J!==t){for(Z=ne,ve=[],Ue=i.charAt(ne),H.test(Ue)?ne++:(Ue=t,Ae===0&&Ve(W));Ue!==t;)ve.push(Ue),Ue=i.charAt(ne),H.test(Ue)?ne++:(Ue=t,Ae===0&&Ve(W));Z=i.substring(Z,ne),i.charCodeAt(ne)===125?(ve=m,ne++):(ve=t,Ae===0&&Ve(se)),ve!==t?X=et(Z):(ne=X,X=t)}else ne=X,X=t;return Ae--,X===t&&(J=t,Ae===0&&Ve(I)),X}function Ye(){var X,J,Z,ve,Ue;if(Ae++,X=ne,i.charCodeAt(ne)===59?(J=p,ne++):(J=t,Ae===0&&Ve(le)),J!==t){for(Z=ne,ve=[],Ue=i.charAt(ne),k.test(Ue)?ne++:(Ue=t,Ae===0&&Ve(Ee));Ue!==t;)ve.push(Ue),Ue=i.charAt(ne),k.test(Ue)?ne++:(Ue=t,Ae===0&&Ve(Ee));Z=i.substring(Z,ne),X=Tt(Z)}else ne=X,X=t;return Ae--,X===t&&(J=t,Ae===0&&Ve(ue)),X}function Ge(){var X,J,Z,ve;return Ae++,X=ne,$e(),i.charCodeAt(ne)===40?(J=y,ne++):(J=t,Ae===0&&Ve(Pe)),J!==t?(Z=oe(),Z!==t?($e(),i.charCodeAt(ne)===41?(ve=M,ne++):(ve=t,Ae===0&&Ve(Je)),ve!==t?X=zt(Z):(ne=X,X=t)):(ne=X,X=t)):(ne=X,X=t),Ae--,X===t&&Ae===0&&Ve(Se),X}function at(){var X,J,Z;return Ae++,X=ne,i.substr(ne,3)===v?(J=v,ne+=3):(J=t,Ae===0&&Ve(Be)),J===t&&(i.substr(ne,3)===T?(J=T,ne+=3):(J=t,Ae===0&&Ve(He)),J===t&&(i.substr(ne,7)===E?(J=E,ne+=7):(J=t,Ae===0&&Ve(Xe)),J===t&&(i.charCodeAt(ne)===42?(J=R,ne++):(J=t,Ae===0&&Ve(Oe))))),J!==t?($e(),Z=ke(),Z===t&&(Z=null),X=ut(J,Z)):(ne=X,X=t),Ae--,X===t&&(J=t,Ae===0&&Ve(we)),X}function $e(){var X,J;for(Ae++,X=[],J=i.charAt(ne),K.test(J)?ne++:(J=t,Ae===0&&Ve(je));J!==t;)X.push(J),J=i.charAt(ne),K.test(J)?ne++:(J=t,Ae===0&&Ve(je));return Ae--,J=t,Ae===0&&Ve(ot),X}if(ci=r(),e.peg$library)return{peg$result:ci,peg$currPos:ne,peg$FAILED:t,peg$maxFailExpected:rs,peg$maxFailPos:cn};if(ci!==t&&ne===i.length)return ci;throw ci!==t&&ne<i.length&&Ve(Hs()),Ic(rs,cn<i.length?i.charAt(cn):null,cn<i.length?Ur(cn,cn+1):Ur(cn,cn))}var fa=0xffffffffffffffffn;function Vc(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function pf(i,e){return i*e&fa}function Sm(i){return function(){let e=BigInt(i&fa),t=BigInt(i>>64n&fa),n=pf(Vc(pf(e,5n),7n),9n);return t^=e,e=(Vc(e,24n)^t^t<<16n)&fa,t=Vc(t,37n),i=t<<64n|e,n}}var pa=Sm(0xa187eb39cdcaed8f31c4b365b102e01en),wm=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>pa()))),Tm=Array.from({length:8},()=>pa()),Em=Array.from({length:16},()=>pa()),Gc=pa(),$t="w",xn="b",Rt="p",Kc="n",da="b",zr="r",Di="q",Ut="k",Hc="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",qs=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,h=Vt(r),u=Vt(o);this.color=n,this.piece=s,this.from=h,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let f in Ze)Ze[f]&a&&(this.flags+=hs[f]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(hs.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(hs.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(hs.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(hs.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(hs.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(hs.BIG_PAWN)>-1}},Ht=-1,hs={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var Ze={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Yc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Am={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Cm={...Yc,...Am},qe={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Wc={b:[16,32,17,15],w:[-16,-32,-17,-15]},mf={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Pm=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Rm=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Im={p:1,n:2,b:4,r:8,q:16,k:32},Lm="pnbrqkPNBRQK",gf=[Kc,da,zr,Di],Nm=7,Dm=6,Um=1,Fm=0,ua={[Ut]:Ze.KSIDE_CASTLE,[Di]:Ze.QSIDE_CASTLE},Li={w:[{square:qe.a1,flag:Ze.QSIDE_CASTLE},{square:qe.h1,flag:Ze.KSIDE_CASTLE}],b:[{square:qe.a8,flag:Ze.QSIDE_CASTLE},{square:qe.h8,flag:Ze.KSIDE_CASTLE}]},Bm={b:Um,w:Dm},qc="--";function us(i){return i>>4}function Vr(i){return i&15}function xf(i){return"0123456789".indexOf(i)!==-1}function Vt(i){let e=Vr(i),t=us(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function kr(i){return i===$t?xn:$t}function Om(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(xf(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function km(i,e){let t=i.from,n=i.to,s=i.piece,r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let h=e[l].from,u=e[l].to,f=e[l].piece;s===f&&t!==h&&n===u&&(r++,us(t)===us(h)&&o++,Vr(t)===Vr(h)&&a++)}return r>0?o>0&&a>0?Vt(t):a>0?Vt(t).charAt(1):Vt(t).charAt(0):""}function Ni(i,e,t,n,s,r=void 0,o=Ze.NORMAL){let a=us(n);if(s===Rt&&(a===Nm||a===Fm))for(let l=0;l<gf.length;l++){let c=gf[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|Ze.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function _f(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Rt:(e=e.toLowerCase(),e==="o"?Ut:e)}function Xc(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var ui=class{_board=new Array(128);_turn=$t;_header={};_kings={w:Ht,b:Ht};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Hc,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Ht,b:Ht},this._turn=$t,this._castling={w:0,b:0},this._epSquare=Ht,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Cm},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:a,error:l}=Om(e);if(!a)throw new Error(l)}let r=s[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(xf(l))o+=parseInt(l,10);else{let c=l<"a"?$t:xn;this._put({type:l.toLowerCase(),color:c},Vt(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=Ze.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=Ze.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=Ze.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=Ze.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Ht:qe[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=qe.a8;o<=qe.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===$t?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==qe.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[$t]&Ze.KSIDE_CASTLE&&(s+="K"),this._castling[$t]&Ze.QSIDE_CASTLE&&(s+="Q"),this._castling[xn]&Ze.KSIDE_CASTLE&&(s+="k"),this._castling[xn]&Ze.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==Ht)if(e)r=Vt(this._epSquare);else{let o=this._epSquare+(this._turn===$t?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Rt){this._makeMove({color:c,from:l,to:this._epSquare,piece:Rt,captured:Rt,flags:Ze.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=Vt(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return wm[s][r][e]}_epKey(){return this._epSquare===Ht?0n:Tm[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return Em[e]}_computeHash(){let e=0n;for(let t=qe.a8;t<=qe.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Gc),e}_updateSetup(e){this._history.length>0||(e!==Hc?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Hc)}get(e){return this._board[qe[e]]}findPiece(e){let t=[];for(let n=qe.a8;n<=qe.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(Vt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(Lm.indexOf(e.toLowerCase())===-1||!(n in qe))return!1;let s=qe[n];if(e==Ut&&!(this._kings[t]==Ht||this._kings[t]==s))return!1;let r=this._board[s];return r&&r.type===Ut&&(this._kings[r.color]=Ht),this._set(s,{type:e,color:t}),e===Ut&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(qe[e]),t&&t.type===Ut&&(this._kings[t.color]=Ht),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[qe.e1]?.type===Ut&&this._board[qe.e1]?.color===$t,t=this._board[qe.e8]?.type===Ut&&this._board[qe.e8]?.color===xn;(!e||this._board[qe.a1]?.type!==zr||this._board[qe.a1]?.color!==$t)&&(this._castling.w&=-65),(!e||this._board[qe.h1]?.type!==zr||this._board[qe.h1]?.color!==$t)&&(this._castling.w&=-33),(!t||this._board[qe.a8]?.type!==zr||this._board[qe.a8]?.color!==xn)&&(this._castling.b&=-65),(!t||this._board[qe.h8]?.type!==zr||this._board[qe.h8]?.color!==xn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Ht)return;let e=this._epSquare+(this._turn===$t?-16:16),t=this._epSquare+(this._turn===$t?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==kr(this._turn)||this._board[t]?.type!==Rt){this._hash^=this._epKey(),this._epSquare=Ht;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Rt;n.some(s)||(this._hash^=this._epKey(),this._epSquare=Ht)}_attacked(e,t,n){let s=[];for(let r=qe.a8;r<=qe.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],a=r-t;if(a===0)continue;let l=a+119;if(Pm[l]&Im[o.type]){if(o.type===Rt){if(a>0&&o.color===$t||a<=0&&o.color===xn)if(n)s.push(Vt(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(Vt(r));continue}else return!0;let c=Rm[l],h=r+c,u=!1;for(;h!==t;){if(this._board[h]!=null){u=!0;break}h+=c}if(!u)if(n){s.push(Vt(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,qe[e],!0):this._attacked(this._turn,qe[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(kr(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,qe[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,s=0;for(let r=qe.a8;r<=qe.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===da&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[da]===1||e[Kc]===1))return!0;if(n===e[da]+2){let r=0,o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let s=this._moves({square:t,piece:n});return e?s.map(r=>new qs(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=kr(a),c=qe.a8,h=qe.h1,u=!1;if(s)if(s in qe)c=h=qe[s],u=!0;else return[];for(let d=c;d<=h;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===l)continue;let{type:g}=this._board[d],_;if(g===Rt){if(r&&r!==g)continue;_=d+Wc[a][0],this._board[_]||(Ni(o,a,d,_,Rt),_=d+Wc[a][1],Bm[a]===us(d)&&!this._board[_]&&Ni(o,a,d,_,Rt,void 0,Ze.BIG_PAWN));for(let m=2;m<4;m++)_=d+Wc[a][m],!(_&136)&&(this._board[_]?.color===l?Ni(o,a,d,_,Rt,this._board[_].type,Ze.CAPTURE):_===this._epSquare&&Ni(o,a,d,_,Rt,Rt,Ze.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,p=mf[g].length;m<p;m++){let y=mf[g][m];for(_=d;_+=y,!(_&136);){if(!this._board[_])Ni(o,a,d,_,g);else{if(this._board[_].color===a)break;Ni(o,a,d,_,g,this._board[_].type,Ze.CAPTURE);break}if(g===Kc||g===Ut)break}}}}if((r===void 0||r===Ut)&&(!u||h===this._kings[a])){if(this._castling[a]&Ze.KSIDE_CASTLE){let d=this._kings[a],g=d+2;!this._board[d+1]&&!this._board[g]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d+1)&&!this._attacked(l,g)&&Ni(o,a,this._kings[a],g,Ut,void 0,Ze.KSIDE_CASTLE)}if(this._castling[a]&Ze.QSIDE_CASTLE){let d=this._kings[a],g=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d-1)&&!this._attacked(l,g)&&Ni(o,a,this._kings[a],g,Ut,void 0,Ze.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let f=[];for(let d=0,g=o.length;d<g;d++)this._makeMove(o[d]),this._isKingAttacked(a)||f.push(o[d]),this._undoMove();return f}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(qc,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===Vt(r[o].from)&&e.to===Vt(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&Ze.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new qs(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=kr(t);if(this._push(e),e.flags&Ze.NULL_MOVE){t===xn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Ht;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&Ze.EP_CAPTURE&&(this._turn===xn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Ut){if(this._kings[t]=e.to,e.flags&Ze.KSIDE_CASTLE){let s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&Ze.QSIDE_CASTLE){let s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=Li[t].length;s<r;s++)if(e.from===Li[t][s].square&&this._castling[t]&Li[t][s].flag){this._castling[t]^=Li[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=Li[n].length;s<r;s++)if(e.to===Li[n][s].square&&this._castling[n]&Li[n][s].flag){this._castling[n]^=Li[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&Ze.BIG_PAWN){let s;t===xn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Rt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Rt&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Ht}else this._epSquare=Ht;e.piece===Rt?this._halfMoves=0:e.flags&(Ze.CAPTURE|Ze.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===xn&&this._moveNumber++,this._turn=n,this._hash^=Gc}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new qs(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Gc;let n=this._turn,s=kr(n);if(t.flags&Ze.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&Ze.EP_CAPTURE){let r;n===xn?r=t.to-16:r=t.to+16,this._set(r,{type:Rt,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(Ze.KSIDE_CASTLE|Ze.QSIDE_CASTLE)){let r,o;t.flags&Ze.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],s=!1;for(let f in this._header)this._header[f]&&n.push(`[${f} "${this._header[f]}"]`+e),s=!0;s&&this._history.length&&n.push(e);let r=f=>{let d=this._comments[this.fen()];if(typeof d<"u"){let g=f.length>0?" ":"";f=`${f}${g}{${d}}`}return f},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let f=o.pop();if(!f)break;if(!this._history.length&&f.color==="b"){let d=`${this._moveNumber}. ...`;l=l?`${l} ${d}`:d}else f.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(f,this._moves({legal:!0})),this._makeMove(f)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(f,d){for(let g of d.split(" "))if(g){if(f+g.length>t){for(;c();)f--;n.push(e),f=0}n.push(g),f+=g.length,n.push(" "),f++}return c()&&f--,f},u=0;for(let f=0;f<a.length;f++){if(u+a[f].length>t&&a[f].includes("{")){u=h(u,a[f]);continue}u+a[f].length>t&&f!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),u=0):f!==0&&(n.push(" "),u++),n.push(a[f]),u+=a[f].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Yc[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Yc[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let s=bm(e);this.reset();let r=s.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&Ze.KSIDE_CASTLE)n="O-O";else if(e.flags&Ze.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&Ze.NULL_MOVE)return qc;if(e.piece!==Rt){let s=km(e,t);n+=e.piece.toUpperCase()+s}e.flags&(Ze.CAPTURE|Ze.EP_CAPTURE)&&(e.piece===Rt&&(n+=Vt(e.from)[0]),n+="x"),n+=Vt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=Xc(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==qc)return{color:this._turn,from:0,to:0,piece:"k",flags:Ze.NULL_MOVE};let s=_f(n),r=this._moves({legal:!0,piece:s});for(let f=0,d=r.length;f<d;f++)if(n===Xc(this._moveToSan(r[f],r)))return r[f];if(t)return null;let o,a,l,c,h,u=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(u=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(u=!0))),s=_f(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let f=0,d=r.length;f<d;f++)if(l){if((!o||o.toLowerCase()==r[f].piece)&&qe[l]==r[f].from&&qe[c]==r[f].to&&(!h||h.toLowerCase()==r[f].promotion))return r[f];if(u){let g=Vt(r[f].from);if((!o||o.toLowerCase()==r[f].piece)&&qe[c]==r[f].to&&(l==g[0]||l==g[1])&&(!h||h.toLowerCase()==r[f].promotion))return r[f]}}else if(n===Xc(this._moveToSan(r[f],r)).replace("x",""))return r[f];return null}ascii(){let e=`   +------------------------+
`;for(let t=qe.a8;t<=qe.h1;t++){if(Vr(t)===0&&(e+=" "+"87654321"[us(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===$t?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=qe.a8;n<=qe.h1;n++)this._board[n]==null?t.push(null):t.push({square:Vt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in qe){let t=qe[e];return(us(t)+Vr(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?n.push(new qs(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[Ut,Di])t[s]!==void 0&&(t[s]?this._castling[e]|=ua[s]:this._castling[e]&=~ua[s]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[Ut]===void 0||t[Ut]===n[Ut])&&(t[Di]===void 0||t[Di]===n[Di])}getCastlingRights(e){return{[Ut]:(this._castling[e]&ua[Ut])!==0,[Di]:(this._castling[e]&ua[Di])!==0}}moveNumber(){return this._moveNumber}};var ei=[{fen:"8/5Q2/7k/5K2/8/8/8/8 w - - 23 70",line:["f7g6"]},{fen:"2k5/R7/4R3/8/8/3K4/2P5/8 w - - 5 54",line:["e6e8"]},{fen:"5R1B/8/8/8/B3k3/8/2PPK3/8 w - - 13 37",line:["a4c6"]},{fen:"7k/8/R7/8/P6P/8/2K5/6R1 w - - 1 40",line:["a6h6"]},{fen:"3Q2R1/5k2/8/8/8/4K2N/p7/8 w - - 0 54",line:["h3g5"]},{fen:"8/1Q6/6P1/7k/5Q2/8/2K5/8 w - - 15 68",line:["b7h7"]},{fen:"8/8/5Q2/1P6/6k1/2P5/4P1BP/3K2NR w - - 5 40",line:["g2f3"]},{fen:"1k6/8/PP2R3/7P/3N1N2/8/1K6/8 w - - 7 69",line:["e6e8"]},{fen:"1n6/p7/4p3/8/3kP3/1P1P4/2QR1P2/2K3N1 w - - 1 28",line:["g1f3"]},{fen:"2k4r/4R3/8/7p/1p6/5K2/R2P1P2/2B5 w - - 1 24",line:["a2a8"]},{fen:"2R5/8/5P1N/8/2p1k3/6P1/1Q2K3/5B2 w - - 2 40",line:["f1g2"]},{fen:"6k1/2Q5/7K/1B3P1P/P3PP2/8/P7/7N w - - 5 71",line:["c7g7"]},{fen:"4k3/3b1p2/pP1B4/8/4p3/6P1/4PK2/5B1R w - - 3 31",line:["h1h8"]},{fen:"8/7p/2pQ1p1k/2P1p2P/6P1/4P1bP/8/7K w - - 0 31",line:["d6f6"]},{fen:"r1b1k1n1/1p4pr/p2Q3p/2p5/P1P2p2/2P5/4N1PP/RBB2K1R w - - 1 18",line:["b1g6"]},{fen:"r1b2r1k/pppp1pRp/7Q/8/1n2p3/1PPP4/P3K3/RNB2BN1 w - - 1 15",line:["h6h7"]},{fen:"2nqkb1r/p1pp3p/4pP2/8/5N2/4P3/PrPP2PP/RNBQK2R w KQk - 0 10",line:["d1h5"]},{fen:"rn2k1nr/5pp1/1P2B3/6Bp/p1P5/b5P1/PP2N3/2KR3R w kq - 0 15",line:["d1d8"]},{fen:"8/4k3/R7/7p/8/6K1/1R6/8 w - - 7 41",line:["b2b7","e7d8","a6a8"]},{fen:"1Q6/8/B1k5/5K2/3P4/8/R5P1/8 w - - 5 46",line:["a6b5","c6d5","b8d8"]},{fen:"7k/8/P7/7K/8/8/3N3Q/8 w - - 7 71",line:["h5g6","h8g8","h2b8"]},{fen:"2Q5/6R1/1k6/8/8/6PP/8/6K1 w - - 13 49",line:["g7b7","b6a5","c8a8"]},{fen:"8/8/8/3P4/1P5k/4Q3/1B2K3/8 w - - 11 56",line:["b2f6","h4h5","e3g5"]},{fen:"Q7/2k5/8/3P1ppP/P7/2N2P2/2RK4/8 w - - 2 40",line:["c3b5","c7d7","c2c7"]},{fen:"8/5k2/8/p5QP/P3P3/8/3RK2P/8 w - - 3 32",line:["d2d7","f7f8","g5d8"]},{fen:"6k1/2B5/8/7P/P1P5/8/5P2/1Q3K2 w - - 21 62",line:["b1g6","g8h8","c7e5"]},{fen:"3n2k1/4Q3/8/4P3/P1P3N1/P3K3/7P/8 w - - 1 36",line:["g4f6","g8h8","e7f8"]},{fen:"8/3p1p2/8/2p2k2/1R6/8/Q2BPK2/5BN1 w - - 2 22",line:["a2f7","f5e5","d2f4"]},{fen:"2bk2n1/8/2B2p2/8/8/B7/P1PN1P2/3QK1N1 w - - 1 19",line:["d2c4","c8d7","d1d7"]},{fen:"7k/8/3p2P1/8/PK6/8/3NQPB1/2B3N1 w - - 0 26",line:["c1b2","h8g8","e2e8"]},{fen:"2r3k1/2p4N/1p2K1p1/p4n2/1B6/1P2PP2/P2Q2P1/R6R w - - 1 27",line:["h7f6","g8g7","h1h7"]},{fen:"5br1/4k1pp/1p3p2/2p2n2/5P2/2P1P1P1/1P1Q1K1P/R1B3NR w - - 5 17",line:["a1a7","e7e8","d2d7"]},{fen:"4k1n1/8/7p/2B1pQ2/5P2/2P3KN/7P/5q1R w - - 0 22",line:["f5e6","e8d8","c5b6"]},{fen:"1n6/5k1B/7P/3p4/1B5P/1P2P3/2PP1K2/3Q1R2 w - - 1 31",line:["d1h5","f7f6","h5f5"]},{fen:"rnbr2k1/2pp3N/pp4p1/7Q/2P2P2/4K3/P1PP2PP/R1B2B1R w - - 0 15",line:["h5g6","g8h8","c1b2"]},{fen:"rnb3nr/pp1p2pp/8/5p1k/3P4/2PQ1P1N/qP2K1PP/R1B2B1R w - - 0 14",line:["d3f5","g7g5","f5g5"]}],$c=[{fen:"8/8/5K2/p2P3k/P7/8/8/6Q1 w - - 15 74",line:["g1g5"]},{fen:"R3Q3/8/8/8/8/6K1/8/5k2 w - - 22 78",line:["a8a1"]},{fen:"6Q1/8/8/8/8/5K2/7k/8 w - - 1 76",line:["g8g2"]},{fen:"1Qr1kbn1/4pp2/3p4/6p1/4b3/6P1/2PP1P1P/2B1K1N1 w - - 1 16",line:["b8c8"]},{fen:"8/1Q6/8/8/8/8/7k/5K2 w - - 19 70",line:["b7g2"]},{fen:"r2n1b1r/pp5p/2p4p/4p3/4Pk2/1P1P4/P1P1K3/RN2Q1N1 w - - 0 17",line:["e1h4"]},{fen:"Q1q1kbnr/2p1pp2/7p/3pP1pP/P5P1/4P3/4K3/R5Nb w k - 1 17",line:["a8c8"]},{fen:"r1bqkb2/p2pp3/p1p2p2/8/6Qr/4P3/PPPP1PP1/RNB2K2 w q - 0 13",line:["g4g6"]},{fen:"6k1/8/7Q/8/RP6/2PP1P2/5B1P/3Q1K1R w - - 1 30",line:["d1b3"]},{fen:"7n/8/7p/4N2k/P1p2P2/2P3P1/5R2/1K6 w - - 5 34",line:["f2h2"]},{fen:"R7/8/7k/8/8/P6P/8/3K2R1 w - - 3 54",line:["a8h8"]},{fen:"rn2kbnr/pp2ppp1/3p3p/8/7P/1b3P2/2QPP1P1/RNB1KBN1 w Qkq - 0 10",line:["c2c8"]},{fen:"3k2nr/1n3p2/1N3p2/7p/8/B2pP2N/P1QK1P1P/5B1R w - - 0 19",line:["c2c8"]},{fen:"1n3b2/6p1/2p2p2/r2pk3/3N3Q/2PPPPP1/1B3K2/1N6 w - - 1 21",line:["h4f4"]},{fen:"1nbqk2r/2pppp2/8/6b1/3P2P1/2P5/r3P2R/RN2KBN1 w Qk - 0 14",line:["h2h8"]},{fen:"2K5/k7/8/6Q1/5P2/8/8/8 w - - 5 54",line:["g5a5"]},{fen:"3k1b2/R5p1/8/2p1p2r/8/1b2K3/3B4/1N3QN1 w - - 1 27",line:["f1f8"]},{fen:"2r1kbnr/p3pppp/Q7/2p5/8/5P2/PPP3K1/RNB3NR w k - 1 11",line:["a6c8"]},{fen:"8/8/8/1P2R3/8/8/4RK1k/8 w - - 4 34",line:["e5h5"]},{fen:"3R4/k7/5R2/8/4B1p1/2P5/8/4K1N1 w - - 1 29",line:["d8a8"]},{fen:"k7/7R/8/8/3KR3/P6P/8/8 w - - 30 68",line:["e4e8"]},{fen:"7k/p2p1ppp/B7/5p2/3P1P1P/8/PrPNQ3/R4RK1 w - - 0 19",line:["e2e8"]},{fen:"rn3bn1/p3p3/2p2k2/1p1p3B/3P4/3Q4/PPP5/1RB1K1Nr w - - 0 18",line:["d3g6"]},{fen:"5k2/5pp1/8/p5Q1/2B5/1P6/2K2P1B/8 w - - 0 26",line:["g5d8"]},{fen:"8/1p1bk2p/n1p1p2B/p2p4/3P2PR/PP3Q2/2P1P3/R2K4 w - - 5 24",line:["f3f8"]},{fen:"7Q/8/8/8/8/3K4/8/2k5 w - - 9 79",line:["h8a1"]},{fen:"1Q6/7R/k7/8/7B/1P4P1/4P3/5B1K w - - 11 34",line:["h7a7"]},{fen:"1Rn1k2r/8/8/2p1N1Bp/8/3P4/1PP1PP1P/3QKR2 w - - 1 21",line:["b8c8"]},{fen:"k4b2/p6r/5p1p/7P/3p2Q1/3K2P1/8/6N1 w - - 0 27",line:["g4c8"]},{fen:"r2k4/p1p2R2/np6/3p4/8/N7/PPPK4/R1B4Q w - - 0 19",line:["h1h8"]},{fen:"3k3r/p4b1p/3K2pn/8/7P/P7/4P1P1/RR6 w - - 1 25",line:["b1b8"]},{fen:"R1b4k/5Q2/1p6/6p1/5P2/8/5K2/5B2 w - - 1 30",line:["a8c8"]},{fen:"8/Q7/8/P4K1k/8/P7/8/8 w - - 7 75",line:["a7h7"]},{fen:"2Q5/8/8/8/8/5K2/8/5k2 w - - 1 75",line:["c8c1"]},{fen:"7k/5p1p/R3p2P/2p5/5P2/1P3N2/1Kb5/8 w - - 1 28",line:["a6a8"]},{fen:"8/8/5B2/3N1Q2/6P1/5N2/5K2/3k4 w - - 12 40",line:["f5b1"]},{fen:"8/8/8/4Q3/3K1P1k/8/5N2/8 w - - 3 59",line:["e5g5"]},{fen:"6k1/8/8/6N1/3B1P1K/3PP1P1/8/2R5 w - - 3 50",line:["c1c8"]},{fen:"3k4/R7/8/2Q5/4p2p/2P4P/7R/4K1N1 w - - 1 23",line:["c5f8"]},{fen:"r3k3/p3pp2/b6R/3p4/1p3KB1/8/3PP3/1NBQ2N1 w q - 1 21",line:["h6h8"]},{fen:"k7/8/2P2P2/1N4Q1/5P2/8/7P/2K5 w - - 1 48",line:["g5g8"]},{fen:"1nb2knr/5ppp/2p5/p3p3/P3P3/N3BP1N/R1P2KB1/3Q4 w - - 0 16",line:["d1d8"]},{fen:"6Q1/8/k7/P7/2K5/8/8/8 w - - 1 56",line:["g8a8"]},{fen:"rn2kbnr/p3pppp/2pp4/1b5P/5PQ1/4P1P1/PP1P4/1RB1K1NR w Kkq - 0 10",line:["g4c8"]},{fen:"4k3/7Q/3P4/8/8/8/8/7K w - - 8 77",line:["h7e7"]},{fen:"8/5p2/k2b4/8/2K1n1B1/1N2B3/1P6/8 w - - 2 37",line:["g4c8"]},{fen:"8/8/8/P3RP2/R7/7n/6N1/1K1k4 w - - 5 49",line:["a4d4"]},{fen:"4r3/2R4p/6p1/8/1K1k1p2/7P/PP4P1/4R3 w - - 1 35",line:["c7d7"]},{fen:"5k2/8/4Q1R1/2p5/6P1/r1P3P1/3P1P2/2B1KB2 w - - 3 26",line:["g6g8"]},{fen:"1n1q1k2/8/b1pp1B2/8/p1B1p3/8/1PN2K2/6R1 w - - 1 26",line:["g1g8"]},{fen:"2b1kbn1/3nppp1/2Q5/8/8/2P3N1/1R1K4/1NB5 w - - 1 18",line:["c6c8"]},{fen:"8/8/8/3Q4/8/6K1/8/5k2 w - - 25 79",line:["d5d1"]},{fen:"1nbqk3/r1ppppn1/pp4pQ/8/PP5P/3P1P2/2P1P1P1/RN2KBNR w KQ - 1 12",line:["h6h8"]},{fen:"R1Q5/7n/5pp1/1N1kp3/8/3P1PP1/8/4KBR1 w - - 0 26",line:["c8c4"]},{fen:"6k1/8/6K1/4p3/5p2/1R6/4P3/8 w - - 0 32",line:["b3b8"]},{fen:"6n1/5R2/2k5/R1p5/2B5/8/2N5/2K5 w - - 1 31",line:["a5a6"]},{fen:"8/8/5k2/8/7P/4K3/Q4PQ1/8 w - - 17 77",line:["g2g5"]},{fen:"2bqkb1r/rpppp1p1/p7/P6N/6n1/1P4P1/2QPPP1P/RNB1KB1R w K - 1 13",line:["c2g6"]},{fen:"r1r2k2/pppb4/4p1QR/2P3B1/8/1P4P1/P1P1PP2/R3KB2 w Q - 1 16",line:["h6h8"]},{fen:"6k1/8/7K/8/8/6P1/8/4Q3 w - - 35 68",line:["e1e8"]},{fen:"8/3Q4/8/7k/5K2/8/8/8 w - - 7 57",line:["d7h7"]},{fen:"5k2/Q7/2p5/p7/P1P4R/8/8/1N2K3 w - - 1 39",line:["h4h8"]},{fen:"5k2/2Q5/R7/5Bp1/4p3/6P1/1P1PN3/1NB1K3 w - - 2 22",line:["a6a8"]},{fen:"7r/4n3/5kpp/3B1p2/1P3P2/B3P1P1/3PNK1P/1N5R w - - 1 23",line:["a3b2"]},{fen:"4k3/2Qn3R/1p6/8/8/1PP5/4K3/1N3B2 w - - 1 24",line:["c7c8"]},{fen:"8/8/8/4B3/2P2P1k/5K2/2P1R3/8 w - - 6 52",line:["e2h2"]},{fen:"1n6/5k1p/r1p4B/1p2p3/4pNQ1/8/2PP4/1N4K1 w - - 1 23",line:["g4e6"]},{fen:"rnb2k1r/pp2npp1/2p1p2p/2b5/1BP1P3/5P2/P1P3PP/R2QKBNR w KQ - 2 10",line:["d1d8"]},{fen:"6Q1/8/8/7k/3P3P/8/5K2/1N6 w - - 1 35",line:["g8g5"]},{fen:"1k6/8/P7/3Q4/8/8/3N3K/8 w - - 15 79",line:["d5b7"]},{fen:"4kb1r/3ppppp/8/1RpB4/1P6/2P5/3PPP1P/1N2K1NR w Kk - 0 13",line:["b5b8"]},{fen:"1Qb1kb1r/4pppp/8/1p5P/5rn1/7N/2PKP3/7R w k - 0 16",line:["b8c8"]},{fen:"8/8/8/4Q3/8/K7/8/1k6 w - - 10 70",line:["e5b2"]},{fen:"1n2k1n1/5R2/7r/1p1p3p/1Q1P4/5P2/4P1P1/2B1KB2 w - - 1 22",line:["b4f8"]},{fen:"8/8/2Q5/5Pk1/8/6K1/PPP4P/4R3 w - - 11 38",line:["c6g6"]},{fen:"2B3R1/5k2/8/3K4/Pp4R1/5P2/1B1P4/8 w - - 4 42",line:["g4g7"]},{fen:"5br1/2Qnkq1p/3pBppn/8/3P4/5P1P/6P1/4K2R w - - 1 23",line:["c7d7"]},{fen:"2b1k2r/rp1p1ppR/2p5/p3P3/6P1/Q7/2PNP1P1/4KBN1 w k - 0 14",line:["h7h8"]},{fen:"1r3bnr/1p1bppp1/2k4p/Q7/3P1P2/N5P1/PP5P/R1B1K1NR w KQ - 1 14",line:["a5c5"]},{fen:"4k3/5p2/5P2/7P/4N3/Q2P3P/8/2K3R1 w - - 1 35",line:["a3e7"]},{fen:"rn2k3/p4p1p/1pp5/4N3/2P2p2/BP5b/P3P3/R2K2R1 w - - 0 21",line:["g1g8"]},{fen:"3Q4/8/6pk/P7/7P/8/5K2/8 w - - 0 41",line:["d8h8"]},{fen:"1R3r1k/1pp4p/8/4p1Q1/6b1/8/2P1P2P/4KBNR w K - 1 16",line:["b8f8"]},{fen:"3k4/5Q2/8/4N1K1/3P1P2/8/6P1/8 w - - 5 71",line:["f7d7"]},{fen:"1k6/7Q/2B5/8/4P1K1/P6N/2PP4/8 w - - 18 47",line:["h7b7"]},{fen:"2bqkb1r/r2pp2p/n4p2/6N1/3p1PBP/8/PPP1P3/1RBQ1RK1 w k - 0 14",line:["g4h5"]},{fen:"5k2/1R6/8/P7/8/2P3K1/P6P/3R4 w - - 5 34",line:["d1d8"]},{fen:"rn2k2r/p1p2p1p/b3p3/6B1/1P2P3/P7/5n1P/RN1QK1NR w KQkq - 0 11",line:["d1d8"]},{fen:"k7/7Q/2K5/8/8/8/8/8 w - - 51 78",line:["h7b7"]},{fen:"rn1qkbnr/p1ppp2p/b7/1p4N1/6Q1/2NPP3/PPP2P1P/1RB1KB1R w Kkq - 1 9",line:["g4h5"]},{fen:"8/1R6/6N1/5R2/7P/k4K2/5P2/8 w - - 8 69",line:["f5a5"]},{fen:"6k1/3Q4/5K2/8/P7/8/8/8 w - - 3 65",line:["d7g7"]},{fen:"5k1r/p1p1npp1/b3p3/7p/8/1P3NPB/2PQP2P/4K2R w K - 0 15",line:["d2d8"]},{fen:"8/5N2/5B2/3k4/3P4/1P2R3/Q1P5/2K5 w - - 9 36",line:["a2a8"]},{fen:"1n2kbn1/rpQ1pp2/8/6p1/3P4/7r/4PP1P/4KB1R w K - 0 12",line:["c7c8"]},{fen:"2R5/3k1p2/p4np1/8/3N4/8/P1PKPP1Q/2B5 w - - 1 23",line:["h2c7"]},{fen:"8/8/6R1/5P2/7N/8/k1K1P3/5B2 w - - 7 47",line:["g6a6"]},{fen:"8/R7/3Q4/8/3P4/7k/2P1PK2/8 w - - 6 38",line:["d6g3"]},{fen:"3k4/2p1r3/2B2b1K/4p2p/8/1R5P/8/8 w - - 7 38",line:["b3b8"]},{fen:"3k4/7R/R1p4n/5pp1/2p5/2N5/1K6/6N1 w - - 8 30",line:["a6a8"]},{fen:"Q7/8/7K/1k6/8/Q7/8/8 w - - 2 71",line:["a8a6"]},{fen:"1n1q1b2/3pp1p1/4k1r1/8/P1PP1P2/5N2/1B3K2/RQ3B2 w - - 1 23",line:["b1g6"]},{fen:"8/8/8/8/7k/5K2/8/2Q5 w - - 3 54",line:["c1h6"]},{fen:"1Q6/8/8/8/5K2/8/2Q5/4k3 w - - 9 75",line:["b8b1"]},{fen:"3k1r2/R3b3/7p/8/8/1R5P/8/6K1 w - - 3 30",line:["b3b8"]},{fen:"Rq2kb1r/2pppppp/7n/8/7P/2P5/1P1PPP2/1NB1Kb1R w Kk - 0 11",line:["a8b8"]},{fen:"1n1qk1nQ/4p2p/1p2P3/1ppp1p2/8/3P2PP/2P2KR1/5BN1 w - - 0 18",line:["h8g8"]},{fen:"8/4N2k/8/6R1/8/6p1/3P2K1/5R2 w - - 0 47",line:["f1h1"]},{fen:"B1bq1bn1/p1ppkp2/8/8/1p1Q4/7r/PPP1PP1R/RN2K1N1 w Q - 0 12",line:["d4e5"]},{fen:"2R5/8/8/8/P2P1K1k/2B5/8/8 w - - 5 63",line:["c8h8"]},{fen:"r4bkr/p1p1Q1pp/n7/8/3P1N1P/5P2/Rq1PP1P1/1NB1KB1R w K - 0 15",line:["e7e6"]},{fen:"8/8/5p1p/k7/Pp1Q1P1P/6R1/4PB2/5K2 w - - 1 38",line:["d4a7"]},{fen:"rn1k2nR/1b1p1p2/6p1/p1Qp4/6P1/P4P2/1P1PP3/R1B1KBN1 w Q - 1 16",line:["h8g8"]},{fen:"2k5/8/2K2RP1/8/6P1/8/8/8 w - - 21 59",line:["f6f8"]},{fen:"1nbq1b1r/2ppp1pR/5k2/8/1ppP2P1/4P3/1BQ2PP1/4K1N1 w - - 0 13",line:["c2f5"]},{fen:"1n2kb1r/4pp1p/8/2p5/2p3Q1/8/RP3PPP/5R1K w k - 0 18",line:["g4c8"]},{fen:"rnb2k1r/3ppp2/pp4p1/7p/P7/2Q4P/4PKP1/5BNR w - - 0 13",line:["c3h8"]},{fen:"rn2kbr1/pp2pppp/8/1Pp2Q2/8/5N2/PP1KPPPP/R1B2BR1 w q - 1 10",line:["f5c8"]},{fen:"8/8/8/4Np1k/4NB2/8/4K3/4R3 w - - 1 41",line:["e1h1"]},{fen:"1k6/6R1/8/6P1/4p3/p1P1P3/P2K4/7R w - - 17 64",line:["h1h8"]},{fen:"6Q1/8/8/8/1P1P3k/5P2/5K1P/1N5R w - - 7 33",line:["g8g4"]},{fen:"8/8/8/1Q6/8/B2PK3/4P3/4k3 w - - 18 49",line:["b5b1"]},{fen:"5kr1/p1n1p3/6Q1/8/5b2/5RP1/PPP4P/RNB3K1 w - - 1 18",line:["f3f4"]},{fen:"R7/1R6/7k/7p/7P/3P1K2/P7/8 w - - 17 44",line:["a8a6"]},{fen:"8/8/7p/8/2B5/5K1k/3PN3/1NR5 w - - 0 33",line:["c1h1"]},{fen:"7k/7r/7Q/8/2K5/8/P3P3/6N1 w - - 1 34",line:["h6f8"]},{fen:"5B2/8/k7/8/N7/5PP1/6KP/1Q5R w - - 13 31",line:["b1b6"]},{fen:"rn1qkbnr/pb1pp3/7p/5P2/p7/3P3N/1PP2PPP/R2QKB1R w KQkq - 0 9",line:["d1h5"]},{fen:"4kbB1/p2pp3/P7/6p1/3p4/8/1BPP1P1Q/1N3RK1 w - - 0 18",line:["h2b8"]},{fen:"1Q6/8/3R4/5P2/k6K/8/8/8 w - - 7 63",line:["d6a6"]},{fen:"7Q/3k4/8/2Q5/4K3/8/8/8 w - - 1 57",line:["h8c8"]},{fen:"6r1/p5p1/b1k5/4P2P/5P2/3Q4/PR3N2/2B1K3 w - - 1 26",line:["d3d6"]},{fen:"rnb2b1r/1p1pn2p/2p2B2/p7/P2Pk2P/8/1PP5/RN1QKBNR w KQ - 0 12",line:["d1f3"]},{fen:"3Q4/5k2/8/8/P4P2/3KP3/8/Q7 w - - 3 69",line:["a1f6"]},{fen:"8/5pR1/5k2/2N5/6Q1/8/4P3/3K1BN1 w - - 3 25",line:["g4g5"]},{fen:"k7/8/1R6/5P2/3p4/8/PR3K2/8 w - - 0 35",line:["b6a6"]},{fen:"4kbr1/1B3ppp/3p4/6B1/3p4/8/1PP2K2/3Q4 w - - 0 19",line:["b7c6"]},{fen:"4K3/4Q3/2k5/8/1PB5/N3P1R1/3P3N/2B5 w - - 17 44",line:["g3g6"]},{fen:"8/8/7k/4QK2/4P3/8/8/8 w - - 8 56",line:["e5h8"]},{fen:"2b1k3/B2ppp2/p5pR/8/1P6/N5p1/P2KP1P1/R2Q1BN1 w - - 0 16",line:["h6h8"]},{fen:"1rb2k2/pp1R4/8/6p1/P7/7R/2P2K1P/4r3 w - - 1 24",line:["h3h8"]},{fen:"rn2kbn1/pp2pp2/2p4r/3p1Q2/P7/3P2K1/1P1PP3/RNB2BN1 w - - 1 14",line:["f5c8"]},{fen:"7k/3R4/5p1p/1p3K2/5P1P/2R5/7r/8 w - - 1 35",line:["c3c8"]},{fen:"r1b1k1nR/pppp1p2/2n3p1/6P1/5p2/B1P5/P2PP1P1/R2QKBN1 w Qq - 1 10",line:["h8g8"]},{fen:"8/8/8/5K2/8/Q7/1R6/2k5 w - - 9 54",line:["a3a1"]},{fen:"5k2/8/2R1K3/8/2P5/3P4/8/B7 w - - 3 61",line:["c6c8"]},{fen:"rnb1qk2/p1p1p3/1p6/3p4/5P2/N1Q5/PPP1P2P/R1B1KBR1 w Q - 0 11",line:["c3g7"]}];var Ks=["Beginner","Easy","Medium","Hard","Expert"],ma={p:100,n:321,b:334,r:510,q:936,k:2e4},vf=i=>"abcdefgh"[i&7]+(8-(i>>4)),yf=i=>vf(i.from)+vf(i.to)+(i.promotion||""),Zc=1e5;function Qc(i){let e=i._board,t=0,n=0,s=0,r=0,o=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];for(let a=0;a<120;a++){if(a&8){a+=7;continue}let l=e[a];if(!l)continue;let c=l.type,h=l.color==="w",u=h?1:-1,f=a&7,d=h?7-(a>>4):a>>4,g=7-Math.abs(3.5-f)-Math.abs(3.5-d),_=ma[c];c==="p"?(_+=d*6+g*4+(d>=5?(d-4)*28:0),o[f+(h?0:8)]++&&(_-=17),(f===3||f===4)&&d===1&&(_-=19)):c!=="k"&&(n+=_,c==="n"&&(_+=g*11-(d===0?18:0)),c==="b"&&(_+=g*6-(d===0?14:0),h?s++:r++),c==="r"&&(_+=d===6?29:g*2),c==="q"&&(_+=g*2)),t+=u*_}s>1&&(t+=32),r>1&&(t-=32);for(let a of["w","b"]){let l=a==="w"?1:-1,c=i._kings[a],h=c&7,u=l>0?7-(c>>4):c>>4;if(n<2100)t+=l*10*(7-Math.abs(h-3.5)-Math.abs(u-3.5));else{t+=l*((h===6||h===2)&&u===0?48:0)-l*u*19;for(let f=-1;f<=1;f++)e[c-16*l+f]?.type==="p"&&e[c-16*l+f].color===a&&(t+=l*10)}}return i.turn()==="w"?t:-t}var Jc=i=>(i.promotion?ma[i.promotion]*12:0)+(i.captured?ma[i.captured]*10-ma[i.piece]*.18:0)+(i.flags&96?92:0);function Mf(i,e=2,t,n=Math.random){let s=new ui(i),r=s._moves();if(!r.length)return null;let o=performance.now(),a=t??[0,0,210,640,1650][e];if(e===0||e===1&&n()<.32)return yf(r[Math.floor(n()*r.length)]);let l={},c=new Map,h=0;function u(g,_,m,p,y){if((++h&127)===0&&performance.now()-o>a)throw l;let M=s.turn(),v=s.inCheck();if(s._halfMoves>=100)return 0;let T=g<=0;if(T&&!v){let w=Qc(s);if(w>=m)return w;_=Math.max(_,w)}let E=s._hash,R=T?null:c.get(E);if(R&&R.depth===g&&R.ply===p&&(R.type===0||R.type===1&&R.score>=m||R.type===-1&&R.score<=_))return R.score;let C=s._moves({legal:!1});if(T&&!v){if(y<=0||e<3)return C.some(w=>{s._makeMove(w);let L=!s._isKingAttacked(M);return s._undoMove(),L})?_:0;C=C.filter(w=>w.captured||w.promotion)}C.sort((w,L)=>Jc(L)-Jc(w));let b=0,x=_;for(let w of C){if(s._makeMove(w),s._isKingAttacked(M)){s._undoMove();continue}b++;let L=T&&y<=0?-Qc(s):-u(g-1,-m,-_,p+1,T?y-1:y);if(s._undoMove(),L>_&&(_=L),_>=m)break}return!b&&(!T||v)?v?-Zc+p:0:(!T&&c.size<24e3&&c.set(E,{score:_,depth:g,ply:p,type:_>=m?1:_<=x?-1:0}),_)}let f=r.map(g=>({m:g,score:Jc(g),bias:n()*[0,92,23,8,3][e]})),d=f[0].m;for(let g=1;g<=[0,1,2,3,5][e];g++){f.sort((p,y)=>y.score-p.score);let _=-1/0,m=d;try{for(let p of f){let y=p.m;s._makeMove(y);let M=g===1?s.isCheckmate()?Zc-1:s.isStalemate()?0:-Qc(s):-u(g-1,-1/0,-_+p.bias,1,e===4?4:e===3?2:0);s._undoMove(),p.score=M+p.bias,p.score>_&&(_=p.score,m=y)}}catch(p){if(p!==l)throw p;break}if(d=m,_>Zc-1e3||performance.now()-o>a*.76)break}return yf(d)}var xt=i=>document.querySelector(i),ga=(i,e)=>{try{return JSON.parse(localStorage.getItem("eclipse."+i))??e}catch{return e}},_a=(i,e)=>{try{localStorage.setItem("eclipse."+i,JSON.stringify(e))}catch{}},bf={cpu:"vs CPU",local:"2 players",solve:"Solve It",rush:"Puzzle Rush",online:"Online"},Sf=i=>String(i+1).padStart(2,"0"),wf=hi,Tf={p:"Pawn",b:"Bishop",n:"Knight",r:"Rook",q:"Queen",k:"King"},zm=["Random legal moves","Looks for captures, with occasional mistakes","Considers your reply","Plans combinations and trades","Searches deeper and follows exchanges"];function Ef({initial:i,board:e,swap:t,reset:n,refresh:s,select:r,play:o,busy:a,menu:l,sound:c,skip:h}){let u="cpu",f={cpu:i,local:new ui,online:new ui},d=ga("level",2);(!Number.isInteger(d)||!Ks[d])&&(d=2);let g=ga("puzzle",0),_=new Set(ga("complete",[])),m=ga("record",0);(!Number.isInteger(g)||!ei[g])&&(g=0);let p,y=!1,M=0,v="",T,E,R,C,b=0,x,w=xt("#menu"),L=xt("#clock"),D=()=>u==="cpu",N=()=>u==="solve"||u==="rush",H=()=>!re.over()&&u!=="local"&&e().turn()===(u==="online"?ECON.opp():"b")&&!e().isGameOver(),k=()=>H()||u==="rush"&&(T.over||y),K=()=>re.over()||re.paused()||a()||k()||N()&&y,O=()=>p.line.length===1||e().turn()==="w"&&e().history().length>0?"Mate in 1":"Mate in 2",Q=()=>{b++,clearTimeout(R),clearTimeout(C),E?.terminate(),E=null},re=df({mode:()=>u,board:e,reset:n,refresh:s,stop:Q,menu:l,busy:a,sound:c,skip:h});re.setRushReserve(()=>T?.bank.reserve);let ee=()=>{p=u==="solve"?ei[g]:T.deck[T.score],y=!1,v="",M=0,t(new ui(p.fen)),n()};function pe(S){g=S,_a("puzzle",S),ee()}function ye(S){if(u==="online"&&S!=="online"&&ECON.active())return ECON.leave(()=>ye(S));if(!(u===S&&S!=="rush"))if(re.leave(),Q(),clearTimeout(x),u==="rush"&&G(),u=S,y=!1,v="",M=0,re.arrive(),S==="rush"){let W=$c.slice();for(let se=W.length-1;se>0;se--){let ue=Math.floor(Math.random()*(se+1));[W[se],W[ue]]=[W[ue],W[se]]}T={deck:W,score:0,hearts:3,remaining:9e4,over:!1,bank:new Ws(90)},ee()}else S==="solve"?_.has(g)&&_.size<ei.length?P():ee():(t(f[u]),n())}function G(){T.score>m&&(m=T.score,_a("record",m))}function ce(){T.over=!0,T.bank.ended=!0,G(),clearTimeout(x),w.open&&w.close(),y||r(p.line[0].slice(0,2)),v="",s(),Ce(),w.open||de()}function de(){l("Rush complete",[["Play again",()=>ye("rush")],["Game modes",F],["Review board"]]),te("<b>"+T.score+" solved</b> &nbsp; \xB7 &nbsp; Best "+m+"<br>"+(T.hearts===0?"Three mistakes":T.score===$c.length?"All puzzles solved":"Time\u2019s up"))}function z(){if(re.pulse(),u!=="rush"||T.over||y||a())return;T.bank.tick(),T.remaining=T.bank.left.w;let S=wf(T.remaining);L.textContent!==S&&(L.textContent=S),L.classList.toggle("urgent",T.remaining<=15e3),T.remaining||ce()}setInterval(z,100),document.addEventListener("visibilitychange",z),window.addEventListener("pageshow",z);function te(S){w.querySelector("h2").insertAdjacentHTML("afterend",'<p class="intro">'+S+"</p>"),w.querySelector("button").classList.add("gold")}function B(S,W){let se=w.querySelectorAll("button");S.forEach((ue,le)=>{let Ee=se[le];Ee.className="option"+(le===W?" current":""),le===W&&Ee.setAttribute("aria-current","true");let Se=document.createElement("span");Se.textContent=ue,Ee.append(Se)})}function F(){a()||(l("Game modes",[["\u265A   vs CPU",()=>j(!0)],["\u265F   2 players",()=>ye("local")],["\u25C6   Solve It",()=>ye("solve")],["\u03DF   Puzzle Rush",V],["\u{1F310}   Online",()=>ECUI.online()],["Close"]]),B([Ks[d]+" \xB7 Choose from five levels","Take turns on this device",_.size+" / "+ei.length+" solved \xB7 Mate in 1 or 2","90 seconds \xB7 3 lives \xB7 Best "+m,"Ranked \xB7 Live chat & taunts"],Object.keys(bf).indexOf(u)))}function j(S=!1){l("CPU difficulty",Ks.map((W,se)=>[W,()=>{d=se,_a("level",d),D()?(Q(),n()):ye("cpu")}]).concat([[S?"\u2039 Game modes":"Close",S?F:null]])),B(zm,d)}function V(){l("Puzzle Rush",[[u==="rush"&&!T.over?"Start new run":"Start 90 seconds",()=>ye("rush")],["\u2039 Game modes",F],["Cancel"]]),te("Play White and find checkmate in one move. Each wrong move costs one life. You have three lives. Moves animate off the clock. Pause gives you five minutes total.<br><br>Best score &nbsp; <b>"+m+"</b>")}function ie(){l("Solve It",[["Close"]]);let S=document.createElement("section");S.className="puzzle-set";for(let W of[1,2]){let se=document.createElement("h3");se.textContent="Mate in "+W,S.append(se);let ue=document.createElement("div");S.append(ue),ei.forEach((le,Ee)=>{if((le.line.length+1)/2!==W)return;let Se=document.createElement("button");Se.textContent=Sf(Ee),Se.className=(Ee===g?"here ":"")+(_.has(Ee)?"complete":""),Se.setAttribute("aria-label","Puzzle "+(Ee+1)+(_.has(Ee)?" solved":"")),Se.onclick=()=>{w.close(),pe(Ee)},ue.append(Se)})}w.querySelector("h2").after(S)}function P(){for(let S=1;S<=ei.length;S++){let W=(g+S)%ei.length;if(!_.has(W))return pe(W)}ie()}function _e(){if(K())return;v="",M=Math.min(M+1,2);let S=p.line[e().history().length];r(S.slice(0,2)),s()}function he(S,W,se){let ue=u==="rush",le=u==="solve";if(document.body.dataset.mode=u,xt("#mode").textContent="Modes \u25BE",xt("#level").hidden=!D(),xt("#level").textContent=Ks[d]+" \u25BE",xt("#modeName").textContent=bf[u],L.hidden=!ue,ue&&(L.textContent=wf(T.remaining),L.classList.toggle("urgent",T.remaining<15001)),xt("#undo").disabled=N()?a()||H():!S.length||a(),xt("#undo").textContent=ue?T.over?"Score":"Pause":le?"\u21B6 Retry":"\u21B6 Undo",xt("#demo").textContent=ue?"Game modes":le?y?_.size===ei.length?"All solved \u2713":"Next puzzle \u203A":M?"Show move":"Hint":"\u25B6 Animations",xt("#reset").textContent=ue?"Restart":le?"Puzzles":"New game",u==="online"&&ECON.buttons(),!N())return re.hud(S,W),null;let Ee=ue?T.over?"Rush complete":y?"Checkmate!":"Mate in 1":y?"Solved!":"#"+Sf(g)+" \xB7 "+O(),Se=se?Tf[e().get(se).type]+" \xB7 "+se:"White to move",Pe=null;if(y)Se=ue?"One point earned":S.map(Je=>Je.san).join("  ");else if(ue&&T.over)Pe=p.line[0].slice(2,4),Se="Solution \xB7 "+p.line[0].slice(0,2)+" \u2192 "+Pe;else if(H())Se="Correct \xB7 Black replies";else if(v)Se=v;else if(M){let Je=p.line[S.length],we=Je.slice(0,2);M===2?(Pe=Je.slice(2,4),Se=we+" \u2192 "+Pe):Se="Use the "+Tf[e().get(we).type]+" on "+we}else S.length&&!se&&(Se="Finish with checkmate");return xt("#call").innerHTML=Ee+'<small class="'+(v?"warn":y?"san":"")+'">'+Se+"</small>",xt("#white").innerHTML='<div class="crest">\u2654</div><div class="name">White</div><small>You</small>',xt("#black").innerHTML=ue?'<div class="crest hearts">'+"\u2665".repeat(T.hearts)+"\u2661".repeat(3-T.hearts)+'</div><div class="name">'+T.score+" solved</div><small>Best "+m+"</small>":'<div class="crest">\u25C6</div><div class="name">'+_.size+" / "+ei.length+"</div><small>Solved</small>",Pe}function xe(S){if(K())return;if(!N())return o(S);if(u==="rush"&&(z(),T.over))return;let W=e().history().length;if(S.lan===p.line[W]||S.san.endsWith("#"))return M=0,v="",o(S);if(v=(S.san.includes("+")?"Check only":"Try again")+" \xB7 "+S.from+" \u2192 "+S.to,c(201,91,.18,.078),u==="rush"){if(!--T.hearts)return ce();r(null)}s()}function me(S){if(e().move(S),!N()){re.commit();return}M=0,v="",e().isCheckmate()&&(y=!0,c(498,996,.46,.095),u==="solve"?(_.add(g),_a("complete",[..._])):(T.score++,G(),x=setTimeout(()=>{T.score===T.deck.length?ce():ee()},585)))}function Ce(){if(Q(),N()||(re.ready(),re.pulse()),xt("#mode").disabled=xt("#level").disabled=xt("#help").disabled=D()&&H(),xt("#scores").disabled=D()&&H(),xt("#demo").disabled=H()||u==="rush"&&y&&!T.over,xt("#reset").disabled=D()&&H()||u==="rush"&&y&&!T.over,u==="rush"&&(!T.over&&!y&&(T.bank.ready("w"),T.bank.start()),xt("#mode").disabled=xt("#help").disabled=y&&!T.over,xt("#undo").disabled=!T.over&&(y||!T.bank.reserve)),!H()||u==="online")return;let S=b,W=e(),se=W.fen();function ue(le){if(S!==b||a()||se!==e().fen())return;if(w.open||re.paused()){R=setTimeout(()=>ue(le),140);return}Q();let Ee=W.moves({verbose:!0}),Se=Ee.find(Pe=>Pe.lan===le);Se?o(Se):D()&&Ee.length&&o(Ee[0])}R=setTimeout(()=>{if(u==="solve")return ue(p.line[1]);let le=()=>{S===b&&(E?.terminate(),E=null,clearTimeout(C),ue(Mf(se,d,240)))};try{E=new Worker("opponent.js"),E.onmessage=Ee=>{clearTimeout(C),ue(Ee.data)},E.onerror=le,E.postMessage({fen:se,level:d}),C=setTimeout(le,3900)}catch{le()}},u==="solve"?630:330)}xt("#mode").onclick=F,xt("#level").onclick=()=>j(),xt("#reset").onclick=()=>{if(!a()){if(u==="online")return ECON.menu();if(u==="solve")return ie();if(u==="rush")return V();re.newGame()}},xt("#undo").onclick=()=>{if(u==="online")return ECON.resign();if(!a()){if(u==="solve")return ee();if(u==="rush"){if(T.over)return de();z(),T.over||re.pause(T.bank);return}re.over()||(e().undo(),D()&&e().turn()==="b"&&e().undo(),re.undo(),n())}};function be(S){if(!a()){if(u==="online")return ECON.draw();if(u==="rush")return F();if(u==="solve")return y?P():_e();S()}}function I(){return u==="rush"?(z(),!T.over&&T.bank.move()):re.move()}return{mode:()=>u,setMode:ye,modes:F,level:L_=>(L_!=null&&Ks[L_]&&(d=L_,_a("level",d)),d),solveMenu:ie,rushMenu:V,remote(L_){let go=()=>{if(u!=="online")return;if(a()){setTimeout(go,90);return}let mv=e().moves({verbose:!0}).find(x_=>x_.lan===L_);mv?o(mv):ECON.desync(L_)};go()},online(q_){Q(),re.fresh(q_),f.online=new ui,u==="online"?(t(f.online),n()):ye("online")},cpu:D,puzzle:N,locked:K,move:I,match:re,commit:me,schedule:Ce,attempt:xe,matchHud:he,center:be,clearError(){v=""},label:()=>Ks[d]}}var td=0,Bh=1,nd=2;var Oh=1,xl=2,ri=3,xi=0,on=1,Fn=2,Si=0,xs=1,kh=2,zh=3,Vh=4,id=5,Wi=100,sd=101,rd=102,od=103,ad=104,ld=200,cd=201,hd=202,ud=203,Va=204,Ga=205,fd=206,dd=207,pd=208,md=209,gd=210,_d=211,xd=212,vd=213,yd=214,vl=0,yl=1,Ml=2,vs=3,bl=4,Sl=5,wl=6,Tl=7,Gh=0,Md=1,bd=2,wi=0,Sd=1,wd=2,Td=3,Ed=4,Ad=5,Cd=6,Pd=7;var Hh=300,Es=301,As=302,El=303,Al=304,Fo=306,Ha=1e3,Gi=1001,Wa=1002,dn=1003,Rd=1004;var Bo=1005;var Kn=1006,Cl=1007;var $i=1008;var oi=1009,Wh=1010,qh=1011,mr=1012,Pl=1013,Zi=1014,$n=1015,gr=1016,Rl=1017,Il=1018,Cs=1020,Xh=35902,Kh=1021,Yh=1022,Bn=1023,$h=1024,Zh=1025,_s=1026,ys=1027,Ll=1028,Nl=1029,Qh=1030,Dl=1031;var Ul=1033,Oo=33776,ko=33777,zo=33778,Vo=33779,Fl=35840,Bl=35841,Ol=35842,kl=35843,zl=36196,Vl=37492,Gl=37496,Hl=37808,Wl=37809,ql=37810,Xl=37811,Kl=37812,Yl=37813,$l=37814,Zl=37815,Ql=37816,Jl=37817,jl=37818,ec=37819,tc=37820,nc=37821,Go=36492,ic=36494,sc=36495,Jh=36283,rc=36284,oc=36285,ac=36286;var Jr=2300,qa=2301,za=2302,Eh=2400,Ah=2401,Ch=2402;var Id=3200,Ld=3201;var jh=0,Nd=1,Ti="",Mn="srgb",Ms="srgb-linear",jr="linear",dt="srgb";var gs=7680;var Ph=519,Dd=512,Ud=513,Fd=514,eu=515,Bd=516,Od=517,kd=518,zd=519,Rh=35044,tu=35048;var nu="300 es",ti=2e3,eo=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,Xa=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Vm(i,e){return(i%e+e)%e}function eh(i,e,t){return(1-t)*i+t*e}function Gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],M=s[4],v=s[7],T=s[2],E=s[5],R=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*m+a*M+l*E,r[6]=o*p+a*v+l*R,r[1]=c*_+h*y+u*T,r[4]=c*m+h*M+u*E,r[7]=c*p+h*v+u*R,r[2]=f*_+d*y+g*T,r[5]=f*m+d*M+g*E,r[8]=f*p+d*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(th.makeScale(e,t)),this}rotate(e){return this.premultiply(th.makeRotation(-e)),this}translate(e,t){return this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new Qe;function iu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){let i=to("canvas");return i.style.display="block",i}var Af={};function Ps(i){i in Af||(Af[i]=!0,console.warn(i))}function Gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Cf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:Cf,fromXYZ:Pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Cf,fromXYZ:Pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var ht=Gm();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Ka=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ys===void 0&&(Ys=to("canvas")),Ys.width=e.width,Ys.height=e.height;let n=Ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hm=0,no=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nh(s[o].image)):r.push(nh(s[o]))}else r=nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,rn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Kn,o=$i,a=Bn,l=oi,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=_r(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ha:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ha:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Hh;rn.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,T=(p+1)/2,E=(h+f)/4,R=(u+_)/4,C=(g+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=R/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=C/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new no(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},io=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),E=Math.atan2(T,p*y);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let v=a*y;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new U,Rf=new bn,ii=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),va.subVectors(this.max,Hr),$s.subVectors(e.a,Hr),Zs.subVectors(e.b,Hr),Qs.subVectors(e.c,Hr),Ui.subVectors(Zs,$s),Fi.subVectors(Qs,Zs),fs.subVectors($s,Qs);let t=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-fs.z,fs.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,fs.z,0,-fs.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-fs.y,fs.x,0];return!sh(t,$s,Zs,Qs,va)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,$s,Zs,Qs,va))?!1:(ya.crossVectors(Ui,Fi),t=[ya.x,ya.y,ya.z],sh(t,$s,Zs,Qs,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fi=[new U,new U,new U,new U,new U,new U,new U,new U],Wn=new U,xa=new ii,$s=new U,Zs=new U,Qs=new U,Ui=new U,Fi=new U,fs=new U,Hr=new U,va=new U,ya=new U,ds=new U;function sh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qm=new ii,Wr=new U,rh=new U,qi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(rh)),this.expandByPoint(Wr.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new U,oh=new U,Ma=new U,Bi=new U,ah=new U,ba=new U,lh=new U,so=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oh.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=Bi.dot(this.direction),l=-Bi.dot(Ma),c=Bi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oh).addScaledVector(Ma,f),d}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){ah.subVectors(t,e),ba.subVectors(n,e),lh.crossVectors(ah,ba);let o=this.direction.dot(lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(ba.crossVectors(Bi,ba));if(l<0)return null;let c=a*this.direction.dot(ah.cross(Bi));if(c<0||l+c>o)return null;let h=-a*Bi.dot(lh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,Km)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Oi.crossVectors(n,vn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Oi.crossVectors(n,vn)),Oi.normalize(),Sa.crossVectors(vn,Oi),s[0]=Oi.x,s[4]=Sa.x,s[8]=vn.x,s[1]=Oi.y,s[5]=Sa.y,s[9]=vn.y,s[2]=Oi.z,s[6]=Sa.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],T=n[15],E=s[0],R=s[4],C=s[8],b=s[12],x=s[1],w=s[5],L=s[9],D=s[13],N=s[2],H=s[6],k=s[10],K=s[14],O=s[3],Q=s[7],re=s[11],ee=s[15];return r[0]=o*E+a*x+l*N+c*O,r[4]=o*R+a*w+l*H+c*Q,r[8]=o*C+a*L+l*k+c*re,r[12]=o*b+a*D+l*K+c*ee,r[1]=h*E+u*x+f*N+d*O,r[5]=h*R+u*w+f*H+d*Q,r[9]=h*C+u*L+f*k+d*re,r[13]=h*b+u*D+f*K+d*ee,r[2]=g*E+_*x+m*N+p*O,r[6]=g*R+_*w+m*H+p*Q,r[10]=g*C+_*L+m*k+p*re,r[14]=g*b+_*D+m*K+p*ee,r[3]=y*E+M*x+v*N+T*O,r[7]=y*R+M*w+v*H+T*Q,r[11]=y*C+M*L+v*k+T*re,r[15]=y*b+M*D+v*K+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,T=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,E=t*y+n*M+s*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=y*R,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*R,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*R,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*R,e[4]=M*R,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*R,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*R,e[8]=v*R,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*R,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*R,e[12]=T*R,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,M=l*h,v=l*u,T=n.x,E=n.y,R=n.z;return s[0]=(1-(_+p))*T,s[1]=(d+v)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+M)*R,s[9]=(m-y)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let c=1/r,h=1/o,u=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ti){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===ti)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===eo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ti){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,_;if(a===ti)g=(o+r)*u,_=-2*u;else if(a===eo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new U,qn=new ct,Xm=new U(0,0,0),Km=new U(1,1,1),Oi=new U,Sa=new U,vn=new U,If=new ct,Lf=new bn,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return If.makeRotationFromQuaternion(e),this.setFromRotationMatrix(If,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,Nf=new U,js=new bn,pi=new ct,wa=new U,qr=new U,$m=new U,Zm=new bn,Df=new U(1,0,0),Uf=new U(0,1,0),Ff=new U(0,0,1),Bf={type:"added"},Qm={type:"removed"},er={type:"childadded",child:null},ch={type:"childremoved",child:null},Jt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Sn,n=new bn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Qe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Df,e)}rotateY(e){return this.rotateOnAxis(Uf,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Nf.copy(e).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Df,e)}translateY(e){return this.translateOnAxis(Uf,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(qr,wa,this.up):pi.lookAt(wa,qr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(pi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bf),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bf),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,$m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new U(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new U,mi=new U,hh=new U,gi=new U,tr=new U,nr=new U,Of=new U,uh=new U,fh=new U,dh=new U,ph=new ft,mh=new ft,gh=new ft,Vi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),mi.subVectors(n,t),hh.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(mi),l=Xn.dot(hh),c=mi.dot(mi),h=mi.dot(hh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,n),gh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),mi.subVectors(e,t),Xn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),nr.subVectors(r,n),uh.subVectors(e,n);let l=tr.dot(uh),c=nr.dot(uh);if(l<=0&&c<=0)return t.copy(n);fh.subVectors(e,s);let h=tr.dot(fh),u=nr.dot(fh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(tr,o);dh.subVectors(e,r);let d=tr.dot(dh),g=nr.dot(dh);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(nr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Of.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Of,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(tr,o).addScaledVector(nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function _h(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Vm(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_h(o,r,e+1/3),this.g=_h(o,r,e),this.b=_h(o,r,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ht.fromWorkingColorSpace(Qt.copy(this),e),Math.round(rt(Qt.r*255,0,255))*65536+Math.round(rt(Qt.g*255,0,255))*256+Math.round(rt(Qt.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Mn){ht.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Ta);let n=eh(ki.h,Ta.h,t),s=eh(ki.s,Ta.s,t),r=eh(ki.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new lt;lt.NAMES=qd;var Jm=0,Xi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=xs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yi=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new U,Ea=new Me,fn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rh&&(e.usage=this.usage),e}};var ro=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oo=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},jm=0,Nn=new ct,xh=new Jt,ir=new U,yn=new ii,Xr=new ii,Gt=new U,Ct=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?oo:ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(yn.min,Xr.min),yn.expandByPoint(Gt),Gt.addVectors(yn.max,Xr.max),yn.expandByPoint(Gt)):(yn.expandByPoint(Xr.min),yn.expandByPoint(Xr.max))}yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),Gt.add(ir)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let c=new U,h=new U,u=new U,f=new Me,d=new Me,g=new Me,_=new U,m=new U;function p(C,b,x){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[C].add(_),a[b].add(_),a[x].add(_),l[C].add(m),l[b].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){let x=y[C],w=x.start,L=x.count;for(let D=w,N=w+L;D<N;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new U,v=new U,T=new U,E=new U;function R(C){T.fromBufferAttribute(s,C),E.copy(T);let b=a[C];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(E,b);let w=v.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,w)}for(let C=0,b=y.length;C<b;++C){let x=y[C],w=x.start,L=x.count;for(let D=w,N=w+L;D<N;D+=3)R(e.getX(D+0)),R(e.getX(D+1)),R(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new ct,ps=new so,Aa=new qi,zf=new U,Ca=new U,Pa=new U,Ra=new U,vh=new U,Ia=new U,Vf=new U,La=new U,Lt=class extends Jt{constructor(e=new Ct,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vh.fromBufferAttribute(u,e),o?Ia.addScaledVector(vh,h):Ia.addScaledVector(vh.sub(t),h))}t.add(Ia)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(Aa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Aa,zf)===null||ps.origin.distanceToSquared(zf)>(e.far-e.near)**2))&&(kf.copy(r).invert(),ps.copy(e.ray).applyMatrix4(kf),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,T=M;v<T;v+=3){let E=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);s=Na(this,p,e,n,c,h,u,E,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Na(this,o,e,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,T=M;v<T;v+=3){let E=v,R=v+1,C=v+2;s=Na(this,p,e,n,c,h,u,E,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=m,M=m+1,v=m+2;s=Na(this,o,e,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e0(i,e,t,n,s,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:i}}function Na(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ca),i.getVertexPosition(l,Pa),i.getVertexPosition(c,Ra);let h=e0(i,e,t,n,Ca,Pa,Ra,Vf);if(h){let u=new U;Vi.getBarycoord(Vf,Ca,Pa,Ra,u),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,l,c,u,new Me)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,l,c,u,new Me)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Vi.getNormal(Ca,Pa,Ra,f.normal),h.face=f,h.barycoord=u}return h}var si=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function g(_,m,p,y,M,v,T,E,R,C,b){let x=v/R,w=T/C,L=v/2,D=T/2,N=E/2,H=R+1,k=C+1,K=0,O=0,Q=new U;for(let re=0;re<k;re++){let ee=re*w-D;for(let pe=0;pe<H;pe++){let ye=pe*x-L;Q[_]=ye*y,Q[m]=ee*M,Q[p]=N,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(pe/R),u.push(1-re/C),K+=1}}for(let re=0;re<C;re++)for(let ee=0;ee<R;ee++){let pe=f+ee+H*re,ye=f+ee+H*(re+1),G=f+(ee+1)+H*(re+1),ce=f+(ee+1)+H*re;l.push(pe,ye,ce),l.push(ye,G,ce),O+=6}a.addGroup(d,O,b),d+=O,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function t0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Xd={clone:Rs,merge:jt},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ao=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new U,Gf=new Me,Hf=new Me,Wt=class extends ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Gf,Hf),t.subVectors(Hf,Gf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,Za=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new Wt(sr,rr,e,t);r.layers=this.layers,this.add(r);let o=new Wt(sr,rr,e,t);o.layers=this.layers,this.add(o);let a=new Wt(sr,rr,e,t);a.layers=this.layers,this.add(a);let l=new Wt(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new Wt(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends rn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new si(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Si});r.uniforms.tEquirect.value=t;let o=new Lt(s,r),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=Kn),new Za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var co=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ja=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dn,h=dn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ho=class extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new ct,Wf=new ct,Da=[],qf=new ii,s0=new ct,Kr=new Lt,Yr=new qi,uo=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ho(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),qf.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Yr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Wf.multiplyMatrices(n,or),Kr.matrixWorld=Wf,Kr.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ja(new Float32Array(s*this.count),s,this.count,Ll,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},yh=new U,r0=new U,o0=new Qe,Dn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yh.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||o0.getNormalMatrix(e),s=this.coplanarPoint(yh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new qi,Ua=new U,hr=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+y).normalize(),n[3].setComponents(l-o,f-h,m-g,v-y).normalize(),n[4].setComponents(l-a,f-u,m-_,v-M).normalize(),t===ti)n[5].setComponents(l+a,f+u,m+_,v+M).normalize();else if(t===eo)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var fo=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends rn{constructor(e,t,n,s,r,o,a,l,c,h=_s){if(h!==_s&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_s&&(n=Zi),n===void 0&&h===ys&&(n=Cs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,l=new ct;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends ur{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fa=new U,Mh=new ru,bh=new ru,Sh=new ru,fr=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Fa.subVectors(s[0],s[1]).add(s[0]),c=Fa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Mh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),bh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Sh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),bh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Sh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Mh.calc(l),bh.calc(l),Sh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function a0(i,e){let t=1-i;return t*t*e}function l0(i,e){return 2*(1-i)*i*e}function c0(i,e){return i*i*e}function Zr(i,e,t,n){return a0(i,e)+l0(i,t)+c0(i,n)}function h0(i,e){let t=1-i;return t*t*t*e}function u0(i,e){let t=1-i;return 3*t*t*i*e}function f0(i,e){return 3*(1-i)*i*i*e}function d0(i,e){return i*i*i*e}function Qr(i,e,t,n,s){return h0(i,e)+u0(i,t)+f0(i,n)+d0(i,s)}var mo=class extends wn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,s.x,r.x,o.x,a.x),Qr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends wn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,s.x,r.x,o.x,a.x),Qr(e,s.y,r.y,o.y,a.y),Qr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends wn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends wn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends wn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(e,s.x,r.x,o.x),Zr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends wn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(e,s.x,r.x,o.x),Zr(e,s.y,r.y,o.y),Zr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xf(a,l.x,c.x,h.x,u.x),Xf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:fr,CubicBezierCurve:mo,CubicBezierCurve3:el,EllipseCurve:ur,LineCurve:go,LineCurve3:tl,QuadraticBezierCurve:_o,QuadraticBezierCurve3:xo,SplineCurve:vo}),il=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nl[s.type]().fromJSON(s))}return this}},yo=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new go(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _o(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new mo(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ur(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mi=class i extends Ct{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,f=new Me,d=new U,g=new U,_=new U,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=t;y++){let M=n+y*h*s,v=Math.sin(M),T=Math.cos(M);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*T,o.push(u.x,u.y,u.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let R=l[3*E+0]*v,C=l[3*E+1],b=l[3*E+0]*T;c.push(R,C,b)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,T=v,E=v+e.length,R=v+e.length+1,C=v+1;r.push(T,E,C),r.push(R,C,E)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Mo=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bo=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function y(){let v=new U,T=new U,E=0,R=(t-e)/n;for(let C=0;C<=r;C++){let b=[],x=C/r,w=x*(t-e)+e;for(let L=0;L<=s;L++){let D=L/s,N=D*l+a,H=Math.sin(N),k=Math.cos(N);T.x=w*H,T.y=-x*n+m,T.z=w*k,u.push(T.x,T.y,T.z),v.set(H,R,k).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-x),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let x=_[b][C],w=_[b+1][C],L=_[b+1][C+1],D=_[b][C+1];(e>0||b!==0)&&(h.push(x,w,D),E+=3),(t>0||b!==r-1)&&(h.push(w,L,D),E+=3)}c.addGroup(p,E,0),p+=E}function M(v){let T=g,E=new Me,R=new U,C=0,b=v===!0?e:t,x=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let w=g;for(let L=0;L<=s;L++){let N=L/s*l+a,H=Math.cos(N),k=Math.sin(N);R.x=b*k,R.y=m*x,R.z=b*H,u.push(R.x,R.y,R.z),f.push(0,x,0),E.x=H*.5+.5,E.y=k*.5*x+.5,d.push(E.x,E.y),g++}for(let L=0;L<s;L++){let D=T+L,N=w+L;v===!0?h.push(N,N+1,D):h.push(N+1,N,D),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sl=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new U,v=new U,T=new U;for(let E=0;E<t.length;E+=3)d(t[E+0],M),d(t[E+1],v),d(t[E+2],T),l(M,v,T,y)}function l(y,M,v,T){let E=T+1,R=[];for(let C=0;C<=E;C++){R[C]=[];let b=y.clone().lerp(v,C/E),x=M.clone().lerp(v,C/E),w=E-C;for(let L=0;L<=w;L++)L===0&&C===E?R[C][L]=b:R[C][L]=b.clone().lerp(x,L/w)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){let x=Math.floor(b/2);b%2===0?(f(R[C][x+1]),f(R[C+1][x]),f(R[C][x])):(f(R[C][x+1]),f(R[C+1][x+1]),f(R[C+1][x]))}}function c(y){let M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new U;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(v,1-T)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],T=o[y+4],E=Math.max(M,v,T),R=Math.min(M,v,T);E>.9&&R<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let y=new U,M=new U,v=new U,T=new U,E=new Me,R=new Me,C=new Me;for(let b=0,x=0;b<r.length;b+=9,x+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(o[x+0],o[x+1]),R.set(o[x+2],o[x+3]),C.set(o[x+4],o[x+5]),T.copy(y).add(M).add(v).divideScalar(3);let w=m(T);_(E,x+0,y,w),_(R,x+2,M,w),_(C,x+4,v,w)}}function _(y,M,v,T){T<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var dr=class extends yo{constructor(e){super(e),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new yo().fromJSON(s))}return this}},p0={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=v0(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return So(r,o,t,a,l,d,0),o}};function Kd(i,e,t,n,s){let r,o;if(s===R0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Kf(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Kf(r,i[r],i[r+1],o);return o&&lc(o,o.next)&&(To(o),o=o.next),o}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lc(t,t.next)||At(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(i,e,t,n,s,r,o){if(!i)return;!o&&r&&w0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?g0(i,n,s,r):m0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),To(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=_0(bs(i),e,t),So(i,e,t,n,s,r,2)):o===2&&x0(i,e,t,n,s,r):So(bs(i),e,t,n,s,r,1);break}}}function m0(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ar(s,a,r,l,o,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function g0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(At(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Ih(d,g,e,t,n),y=Ih(_,m,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ar(a,h,l,u,c,f,M.x,M.y)&&At(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ar(a,h,l,u,c,f,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ar(a,h,l,u,c,f,M.x,M.y)&&At(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ar(a,h,l,u,c,f,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!lc(s,r)&&Yd(s,n,n.next,r)&&wo(s,r)&&wo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),To(n),To(n.next),n=i=r),n=n.next}while(n!==i);return bs(n)}function x0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&A0(o,a)){let l=$d(o,a);o=bs(o,o.next),l=bs(l,l.next),So(o,e,t,n,s,r,0),So(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function v0(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Kd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(E0(c));for(s.sort(y0),r=0;r<s.length;r++)t=M0(s[r],t);return t}function y0(i,e){return i.x-e.x}function M0(i,e){let t=b0(i,e);if(!t)return e;let n=$d(t,i);return bs(n,n.next),bs(t,t.next)}function b0(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ar(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),wo(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&S0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function S0(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function w0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ih(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,T0(s)}function T0(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Ih(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function E0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ar(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function A0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!C0(i,e)&&(wo(i,e)&&wo(e,i)&&P0(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||lc(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lc(i,e){return i.x===e.x&&i.y===e.y}function Yd(i,e,t,n){let s=Oa(At(i,e,t)),r=Oa(At(i,e,n)),o=Oa(At(t,n,i)),a=Oa(At(t,n,e));return!!(s!==r&&o!==a||s===0&&Ba(i,t,e)||r===0&&Ba(i,n,e)||o===0&&Ba(t,i,n)||a===0&&Ba(t,e,n))}function Ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function C0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wo(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function P0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $d(i,e){let t=new Lh(i.i,i.x,i.y),n=new Lh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kf(i,e,t,n){let s=new Lh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function R0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yf(e),$f(n,e);let o=e.length;t.forEach(Yf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,$f(n,t[l]);let a=p0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $f(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Eo=class i extends Ct{constructor(e=new dr([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:I0,M,v=!1,T,E,R,C;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),E=new U,R=new U,C=new U),f||(m=0,d=0,g=0,_=0);let b=a.extractPoints(c),x=b.shape,w=b.holes;if(!Hi.isClockWise(x)){x=x.reverse();for(let V=0,ie=w.length;V<ie;V++){let P=w[V];Hi.isClockWise(P)&&(w[V]=P.reverse())}}let D=Hi.triangulateShape(x,w),N=x;for(let V=0,ie=w.length;V<ie;V++){let P=w[V];x=x.concat(P)}function H(V,ie,P){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(ie,P)}let k=x.length,K=D.length;function O(V,ie,P){let _e,he,xe,me=V.x-ie.x,Ce=V.y-ie.y,be=P.x-V.x,I=P.y-V.y,S=me*me+Ce*Ce,W=me*I-Ce*be;if(Math.abs(W)>Number.EPSILON){let se=Math.sqrt(S),ue=Math.sqrt(be*be+I*I),le=ie.x-Ce/se,Ee=ie.y+me/se,Se=P.x-I/ue,Pe=P.y+be/ue,Je=((Se-le)*I-(Pe-Ee)*be)/(me*I-Ce*be);_e=le+me*Je-V.x,he=Ee+Ce*Je-V.y;let we=_e*_e+he*he;if(we<=2)return new Me(_e,he);xe=Math.sqrt(we/2)}else{let se=!1;me>Number.EPSILON?be>Number.EPSILON&&(se=!0):me<-Number.EPSILON?be<-Number.EPSILON&&(se=!0):Math.sign(Ce)===Math.sign(I)&&(se=!0),se?(_e=-Ce,he=me,xe=Math.sqrt(S)):(_e=me,he=Ce,xe=Math.sqrt(S/2))}return new Me(_e/xe,he/xe)}let Q=[];for(let V=0,ie=N.length,P=ie-1,_e=V+1;V<ie;V++,P++,_e++)P===ie&&(P=0),_e===ie&&(_e=0),Q[V]=O(N[V],N[P],N[_e]);let re=[],ee,pe=Q.concat();for(let V=0,ie=w.length;V<ie;V++){let P=w[V];ee=[];for(let _e=0,he=P.length,xe=he-1,me=_e+1;_e<he;_e++,xe++,me++)xe===he&&(xe=0),me===he&&(me=0),ee[_e]=O(P[_e],P[xe],P[me]);re.push(ee),pe=pe.concat(ee)}for(let V=0;V<m;V++){let ie=V/m,P=d*Math.cos(ie*Math.PI/2),_e=g*Math.sin(ie*Math.PI/2)+_;for(let he=0,xe=N.length;he<xe;he++){let me=H(N[he],Q[he],_e);z(me.x,me.y,-P)}for(let he=0,xe=w.length;he<xe;he++){let me=w[he];ee=re[he];for(let Ce=0,be=me.length;Ce<be;Ce++){let I=H(me[Ce],ee[Ce],_e);z(I.x,I.y,-P)}}}let ye=g+_;for(let V=0;V<k;V++){let ie=f?H(x[V],pe[V],ye):x[V];v?(R.copy(T.normals[0]).multiplyScalar(ie.x),E.copy(T.binormals[0]).multiplyScalar(ie.y),C.copy(M[0]).add(R).add(E),z(C.x,C.y,C.z)):z(ie.x,ie.y,0)}for(let V=1;V<=h;V++)for(let ie=0;ie<k;ie++){let P=f?H(x[ie],pe[ie],ye):x[ie];v?(R.copy(T.normals[V]).multiplyScalar(P.x),E.copy(T.binormals[V]).multiplyScalar(P.y),C.copy(M[V]).add(R).add(E),z(C.x,C.y,C.z)):z(P.x,P.y,u/h*V)}for(let V=m-1;V>=0;V--){let ie=V/m,P=d*Math.cos(ie*Math.PI/2),_e=g*Math.sin(ie*Math.PI/2)+_;for(let he=0,xe=N.length;he<xe;he++){let me=H(N[he],Q[he],_e);z(me.x,me.y,u+P)}for(let he=0,xe=w.length;he<xe;he++){let me=w[he];ee=re[he];for(let Ce=0,be=me.length;Ce<be;Ce++){let I=H(me[Ce],ee[Ce],_e);v?z(I.x,I.y+M[h-1].y,M[h-1].x+P):z(I.x,I.y,u+P)}}}G(),ce();function G(){let V=s.length/3;if(f){let ie=0,P=k*ie;for(let _e=0;_e<K;_e++){let he=D[_e];te(he[2]+P,he[1]+P,he[0]+P)}ie=h+m*2,P=k*ie;for(let _e=0;_e<K;_e++){let he=D[_e];te(he[0]+P,he[1]+P,he[2]+P)}}else{for(let ie=0;ie<K;ie++){let P=D[ie];te(P[2],P[1],P[0])}for(let ie=0;ie<K;ie++){let P=D[ie];te(P[0]+k*h,P[1]+k*h,P[2]+k*h)}}n.addGroup(V,s.length/3-V,0)}function ce(){let V=s.length/3,ie=0;de(N,ie),ie+=N.length;for(let P=0,_e=w.length;P<_e;P++){let he=w[P];de(he,ie),ie+=he.length}n.addGroup(V,s.length/3-V,1)}function de(V,ie){let P=V.length;for(;--P>=0;){let _e=P,he=P-1;he<0&&(he=V.length-1);for(let xe=0,me=h+m*2;xe<me;xe++){let Ce=k*xe,be=k*(xe+1),I=ie+_e+Ce,S=ie+he+Ce,W=ie+he+be,se=ie+_e+be;B(I,S,W,se)}}}function z(V,ie,P){l.push(V),l.push(ie),l.push(P)}function te(V,ie,P){F(V),F(ie),F(P);let _e=s.length/3,he=y.generateTopUV(n,s,_e-3,_e-2,_e-1);j(he[0]),j(he[1]),j(he[2])}function B(V,ie,P,_e){F(V),F(ie),F(_e),F(ie),F(P),F(_e);let he=s.length/3,xe=y.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);j(xe[0]),j(xe[1]),j(xe[3]),j(xe[1]),j(xe[2]),j(xe[3])}function F(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function j(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return L0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,e.options)}},I0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-u),new Me(f,1-g),new Me(_,1-p)]:[new Me(a,1-l),new Me(h,1-u),new Me(d,1-g),new Me(m,1-p)]}};function L0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ao=class i extends sl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},bi=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let M=y+c*p,v=y+c*(p+1),T=y+1+c*(p+1),E=y+1+c*p;d.push(M,v,E),d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Co=class i extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new U,g=new Me;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,v=y+n+1,T=y+n+2,E=y+1;a.push(M,v,E),a.push(v,T,E)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ss=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+v,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=h[p][y+1],v=h[p][y],T=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(M,v,E),(p!==n-1||l<Math.PI)&&d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Po=class i extends Ct{constructor(e=new xo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Me,h=new U,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),p()}function m(M){h=e.getPointAt(M/t,h);let v=o.normals[M],T=o.binormals[M];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,C=Math.sin(R),b=-Math.cos(R);l.x=b*v.x+C*T.x,l.y=b*v.y+C*T.y,l.z=b*v.z+C*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let T=(s+1)*(M-1)+(v-1),E=(s+1)*M+(v-1),R=(s+1)*M+v,C=(s+1)*(M-1)+v;g.push(T,E,C),g.push(E,R,C)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ws=class extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rl=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function N0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},al=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:r=e,a=2*t-n;break;case Ch:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=e,l=2*n-t;break;case Ch:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*_+.5*g,v=d*m-d*_;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+y*o[c+T]+M*o[l+T]+v*o[u+T];return r}},ll=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},cl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&N0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=qa;var Ki=class extends Un{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Jr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Un{};hl.prototype.ValueTypeName="color";var ul=class extends Un{};ul.prototype.ValueTypeName="number";var fl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Un{InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Un{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Jr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Un{};dl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Zd=new pl,ml=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Io=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wh=new ct,Zf=new U,Qf=new U,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zf),Qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qf),t.updateMatrixWorld(),wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jf=new ct,$r=new U,Th=new U,Nh=class extends gl{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$r.setFromMatrixPosition(e.matrixWorld),n.position.copy($r),Th.copy(n.position),Th.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Th),n.updateMatrixWorld(),s.makeTranslation(-$r.x,-$r.y,-$r.z),Jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jf)}},Lo=class extends pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},No=class extends ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends gl{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _l=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var ou="\\[\\]\\.:\\/",D0=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",U0="[^"+ou.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",au),B0=/(WCOD+)?/.source.replace("WCOD",U0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),z0=new RegExp("^"+F0+B0+O0+k0+"$"),V0=["material","materials","bones","map"],Uh=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(e){let t=z0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Uh;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iy=new Float32Array(1);var jf=new ct,Uo=class{constructor(e,t,n=0,s=1/0){this.ray=new so(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jf),this}intersectObject(e,t=!0,n=[]){return Fh(e,this,n,t),n.sort(ed),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fh(e[s],this,n,t);return n.sort(ed),n}};function ed(i,e){return i.distance-e.distance}function Fh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fh(r[o],e,t,!0)}}function lu(i,e,t,n){let s=G0(n);switch(t){case Kh:return i*e;case $h:return i*e;case Zh:return i*e*2;case Ll:return i*e/s.components*s.byteLength;case Nl:return i*e/s.components*s.byteLength;case Qh:return i*e*2/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case Yh:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Ul:return i*e*4/s.components*s.byteLength;case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Ol:return Math.max(i,8)*Math.max(e,8)/2;case zl:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case ic:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jh:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G0(i){switch(i){case oi:case Wh:return{byteLength:1,components:1};case mr:case qh:case gr:return{byteLength:2,components:1};case Rl:case Il:return{byteLength:2,components:4};case Zi:case Pl:case $n:return{byteLength:4,components:1};case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function yp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function W0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Bg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,C_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,P_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,H_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Q_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,J_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,j_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,s1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,r1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,c1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,u1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,m1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,v1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,b1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,S1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:q0,alphahash_pars_fragment:X0,alphamap_fragment:K0,alphamap_pars_fragment:Y0,alphatest_fragment:$0,alphatest_pars_fragment:Z0,aomap_fragment:Q0,aomap_pars_fragment:J0,batching_pars_vertex:j0,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:fg,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:_g,displacementmap_vertex:xg,emissivemap_fragment:vg,emissivemap_pars_fragment:yg,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Bg,envmap_vertex:Ag,fog_vertex:Cg,fog_pars_vertex:Pg,fog_fragment:Rg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Fg,lights_toon_fragment:Og,lights_toon_pars_fragment:kg,lights_phong_fragment:zg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Wg,lights_fragment_maps:qg,lights_fragment_end:Xg,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Zg,map_fragment:Qg,map_pars_fragment:Jg,map_particle_fragment:jg,map_particle_pars_fragment:e_,metalnessmap_fragment:t_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:o_,morphtarget_vertex:a_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:h_,normal_pars_vertex:u_,normal_vertex:f_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:__,opaque_fragment:x_,packing:v_,premultiplied_alpha_fragment:y_,project_vertex:M_,dithering_fragment:b_,dithering_pars_fragment:S_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:A_,shadowmap_vertex:C_,shadowmask_pars_fragment:P_,skinbase_vertex:R_,skinning_pars_vertex:I_,skinning_vertex:L_,skinnormal_vertex:N_,specularmap_fragment:D_,specularmap_pars_fragment:U_,tonemapping_fragment:F_,tonemapping_pars_fragment:B_,transmission_fragment:O_,transmission_pars_fragment:k_,uv_pars_fragment:z_,uv_pars_vertex:V_,uv_vertex:G_,worldpos_vertex:H_,background_vert:W_,background_frag:q_,backgroundCube_vert:X_,backgroundCube_frag:K_,cube_vert:Y_,cube_frag:$_,depth_vert:Z_,depth_frag:Q_,distanceRGBA_vert:J_,distanceRGBA_frag:j_,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:f1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:_1,points_vert:x1,points_frag:v1,shadow_vert:y1,shadow_frag:M1,sprite_vert:b1,sprite_frag:S1},Re={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ai={basic:{uniforms:jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new lt(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:jt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:jt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new lt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:jt([Re.points,Re.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:jt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:jt([Re.common,Re.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:jt([Re.sprite,Re.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:jt([Re.common,Re.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:jt([Re.lights,Re.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ai.physical={uniforms:jt([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var cc={r:0,b:0,g:0},Is=new Sn,w1=new ct;function T1(i,e,t,n,s,r,o){let a=new lt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1,T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===Fo)?(h===void 0&&(h=new Lt(new si(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Rs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(v.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w1.makeRotationFromEuler(Is)),h.material.toneMapped=ht.getTransfer(T.colorSpace)!==dt,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Lt(new bi(2,2),new Yn({name:"BackgroundMaterial",uniforms:Rs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ht.getTransfer(T.colorSpace)!==dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(cc,su(i)),n.buffers.color.setClear(cc.r,cc.g,cc.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:y}}function E1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,w,L,D,N){let H=!1,k=u(D,L,w);r!==k&&(r=k,c(r.object)),H=d(x,D,L,N),H&&g(x,D,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(x,w,L,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,w,L){let D=L.wireframe===!0,N=n[x.id];N===void 0&&(N={},n[x.id]=N);let H=N[w.id];H===void 0&&(H={},N[w.id]=H);let k=H[D];return k===void 0&&(k=f(l()),H[D]=k),k}function f(x){let w=[],L=[],D=[];for(let N=0;N<t;N++)w[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:D,object:x,attributes:{},index:null}}function d(x,w,L,D){let N=r.attributes,H=w.attributes,k=0,K=L.getAttributes();for(let O in K)if(K[O].location>=0){let re=N[O],ee=H[O];if(ee===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor)),re===void 0||re.attribute!==ee||ee&&re.data!==ee.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(x,w,L,D){let N={},H=w.attributes,k=0,K=L.getAttributes();for(let O in K)if(K[O].location>=0){let re=H[O];re===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));let ee={};ee.attribute=re,re&&re.data&&(ee.data=re.data),N[O]=ee,k++}r.attributes=N,r.attributesNum=k,r.index=D}function _(){let x=r.newAttributes;for(let w=0,L=x.length;w<L;w++)x[w]=0}function m(x){p(x,0)}function p(x,w){let L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),N[x]!==w&&(i.vertexAttribDivisor(x,w),N[x]=w)}function y(){let x=r.newAttributes,w=r.enabledAttributes;for(let L=0,D=w.length;L<D;L++)w[L]!==x[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function M(x,w,L,D,N,H,k){k===!0?i.vertexAttribIPointer(x,w,L,N,H):i.vertexAttribPointer(x,w,L,D,N,H)}function v(x,w,L,D){_();let N=D.attributes,H=L.getAttributes(),k=w.defaultAttributeValues;for(let K in H){let O=H[K];if(O.location>=0){let Q=N[K];if(Q===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let re=Q.normalized,ee=Q.itemSize,pe=e.get(Q);if(pe===void 0)continue;let ye=pe.buffer,G=pe.type,ce=pe.bytesPerElement,de=G===i.INT||G===i.UNSIGNED_INT||Q.gpuType===Pl;if(Q.isInterleavedBufferAttribute){let z=Q.data,te=z.stride,B=Q.offset;if(z.isInstancedInterleavedBuffer){for(let F=0;F<O.locationSize;F++)p(O.location+F,z.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let F=0;F<O.locationSize;F++)m(O.location+F);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let F=0;F<O.locationSize;F++)M(O.location+F,ee/O.locationSize,G,re,te*ce,(B+ee/O.locationSize*F)*ce,de)}else{if(Q.isInstancedBufferAttribute){for(let z=0;z<O.locationSize;z++)p(O.location+z,Q.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let z=0;z<O.locationSize;z++)m(O.location+z);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let z=0;z<O.locationSize;z++)M(O.location+z,ee/O.locationSize,G,re,ee*ce,ee/O.locationSize*z*ce,de)}}else if(k!==void 0){let re=k[K];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(O.location,re);break;case 3:i.vertexAttrib3fv(O.location,re);break;case 4:i.vertexAttrib4fv(O.location,re);break;default:i.vertexAttrib1fv(O.location,re)}}}}y()}function T(){C();for(let x in n){let w=n[x];for(let L in w){let D=w[L];for(let N in D)h(D[N].object),delete D[N];delete w[L]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let w=n[x.id];for(let L in w){let D=w[L];for(let N in D)h(D[N].object),delete D[N];delete w[L]}delete n[x.id]}function R(x){for(let w in n){let L=n[w];if(L[x.id]===void 0)continue;let D=L[x.id];for(let N in D)h(D[N].object),delete D[N];delete L[x.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function A1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function C1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==oi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==$n&&!C)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function P1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Dn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let T=0;T!==M;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function R1(i){let e=new WeakMap;function t(o,a){return a===El?o.mapping=Es:a===Al&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===El||a===Al)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vr=4,Qd=[.125,.215,.35,.446,.526,.582],Ds=20,cu=new No,Jd=new lt,hu=null,uu=0,fu=0,du=!1,Ns=(1+Math.sqrt(5))/2,xr=1/Ns,jd=[new U(-Ns,xr,0),new U(Ns,xr,0),new U(-xr,0,Ns),new U(xr,0,Ns),new U(0,Ns,-xr),new U(0,Ns,xr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],fc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hu,uu,fu),this._renderer.xr.enabled=du,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:gr,format:Bn,colorSpace:Ms,depthBuffer:!1},s=ep(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I1(r)),this._blurMaterial=L1(r,e,t)}return s}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,cu)}_sceneToCubeUV(e,t,n,s){let a=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Jd),h.toneMapping=wi,h.autoClear=!1;let d=new yi({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Lt(new si,d),_=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(Jd),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;hc(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Es||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;hc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,cu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jd[(s-r-1)%jd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ds-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ds;m>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ds}`);let p=[],y=0;for(let R=0;R<Ds;++R){let C=R/_,b=Math.exp(-C*C/2);p.push(b),R===0?y+=b:R<m&&(y+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[s],T=3*v*(s>M-vr?s-M+vr:0),E=4*(this._cubeSize-v);hc(t,T,E,3*v,2*v),l.setRenderTarget(t),l.render(u,cu)}};function I1(i){let e=[],t=[],n=[],s=i,r=i-vr+1+Qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-vr?l=Qd[o-i+vr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,C=E>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(b,_*g*E),M.set(f,m*g*E);let x=[E,E,E,E,E,E];v.set(x,p*g*E)}let T=new Ct;T.setAttribute("position",new fn(y,_)),T.setAttribute("uv",new fn(M,m)),T.setAttribute("faceIndex",new fn(v,p)),e.push(T),s>vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ep(i,e,t){let n=new ni(i,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function L1(i,e,t){let n=new Float32Array(Ds),s=new U(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function tp(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function np(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function N1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===El||l===Al,h=l===Es||l===As;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new fc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function D1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function U1(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let M=0,v=y.length;M<v;M+=3){let T=y[M+0],E=y[M+1],R=y[M+2];f.push(T,E,E,R,R,T)}}else if(g!==void 0){let y=g.array;_=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let T=M+0,E=M+1,R=M+2;f.push(T,E,E,R,R,T)}}else return;let m=new(iu(f)?oo:ro)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function F1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*_[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function B1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function O1(i,e,t){let n=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*T*4*u),R=new io(E,v,T,u);R.type=$n,R.needsUpdate=!0;let C=M*4;for(let x=0;x<u;x++){let w=m[x],L=p[x],D=y[x],N=v*T*4*x;for(let H=0;H<w.count;H++){let k=H*C;d===!0&&(s.fromBufferAttribute(w,H),E[N+k+0]=s.x,E[N+k+1]=s.y,E[N+k+2]=s.z,E[N+k+3]=0),g===!0&&(s.fromBufferAttribute(L,H),E[N+k+4]=s.x,E[N+k+5]=s.y,E[N+k+6]=s.z,E[N+k+7]=0),_===!0&&(s.fromBufferAttribute(D,H),E[N+k+8]=s.x,E[N+k+9]=s.y,E[N+k+10]=s.z,E[N+k+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Me(v,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function k1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Mp=new rn,ip=new po(1,1),bp=new io,Sp=new $a,wp=new lo,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);function Mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pc(i,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function W1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;lp.set(n),i.uniformMatrix2fv(this.addr,!1,lp),Bt(t,n)}}function q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),Bt(t,n)}}function X1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;op.set(n),i.uniformMatrix4fv(this.addr,!1,op),Bt(t,n)}}function K1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ip.compareFunction=eu,r=ip):r=Mp,t.setTexture2D(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sp,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wp,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bp,s)}function rx(i){switch(i){case 5126:return z1;case 35664:return V1;case 35665:return G1;case 35666:return H1;case 35674:return W1;case 35675:return q1;case 35676:return X1;case 5124:case 35670:return K1;case 35667:case 35671:return Y1;case 35668:case 35672:return $1;case 35669:case 35673:return Z1;case 5125:return Q1;case 36294:return J1;case 36295:return j1;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(i,e){i.uniform1fv(this.addr,e)}function ax(i,e){let t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function lx(i,e){let t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function hx(i,e){let t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ux(i,e){let t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fx(i,e){let t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dx(i,e){i.uniform1iv(this.addr,e)}function px(i,e){i.uniform2iv(this.addr,e)}function mx(i,e){i.uniform3iv(this.addr,e)}function gx(i,e){i.uniform4iv(this.addr,e)}function _x(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function vx(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function Mx(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Mp,r[o])}function bx(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sp,r[o])}function Sx(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wp,r[o])}function wx(i,e,t){let n=this.cache,s=e.length,r=pc(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bp,r[o])}function Tx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function cp(i,e){i.seq.push(e),i.map[e.id]=e}function Ex(i,e,t){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),o=pu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cp(t,c===void 0?new mu(a,i,e):new gu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new _u(a),cp(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ex(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function hp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Cx=0;function Px(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var up=new Qe;function Rx(i){ht._getMatrix(up,ht.workingColorSpace,i);let e=`mat3( ${up.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Px(i.getShaderSource(e),o)}else return s}function Ix(i,e){let t=Rx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lx(i,e){let t;switch(e){case Sd:t="Linear";break;case wd:t="Reinhard";break;case Td:t="Cineon";break;case Ed:t="ACESFilmic";break;case Cd:t="AgX";break;case Pd:t="Neutral";break;case Ad:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new U;function Nx(){ht.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function Ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ho(i){return i!==""}function dp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(Bx,kx)}var Ox=new Map;function kx(i,e){let t=st[e];if(t===void 0){let n=Ox.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xu(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(i){return i.replace(zx,Vx)}function Vx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Hx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case As:e="ENVMAP_TYPE_CUBE";break;case Fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function qx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gh:e="ENVMAP_BLENDING_MULTIPLY";break;case Md:e="ENVMAP_BLENDING_MIX";break;case bd:e="ENVMAP_BLENDING_ADD";break}return e}function Xx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Kx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gx(t),c=Hx(t),h=Wx(t),u=qx(t),f=Xx(t),d=Dx(t),g=Ux(r),_=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(m=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?st.tonemapping_pars_fragment:"",t.toneMapping!==wi?Lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=xu(o),o=dp(o,t),o=pp(o,t),a=xu(a),a=dp(a,t),a=pp(a,t),o=mp(o),a=mp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,v=y+p+a,T=hp(s,s.VERTEX_SHADER,M),E=hp(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(T).trim(),N=s.getShaderInfoLog(E).trim(),H=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,E);else{let K=fp(s,T,"vertex"),O=fp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+K+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(k=!1);k&&(w.diagnostics={runnable:H,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(T),s.deleteShader(E),C=new yr(s,_),b=Fx(s,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,Ax)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var Yx=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=Yx++,this.code=e,this.usedTimes=0}};function $x(i,e,t,n,s,r,o){let a=new cr,l=new vu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,x,w,L,D){let N=L.fog,H=D.geometry,k=b.isMeshStandardMaterial?L.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),O=K&&K.mapping===Fo?K.image.height:null,Q=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=re!==void 0?re.length:0,pe=0;H.morphAttributes.position!==void 0&&(pe=1),H.morphAttributes.normal!==void 0&&(pe=2),H.morphAttributes.color!==void 0&&(pe=3);let ye,G,ce,de;if(Q){let ut=ai[Q];ye=ut.vertexShader,G=ut.fragmentShader}else ye=b.vertexShader,G=b.fragmentShader,l.update(b),ce=l.getVertexShaderID(b),de=l.getFragmentShaderID(b);let z=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),B=D.isInstancedMesh===!0,F=D.isBatchedMesh===!0,j=!!b.map,V=!!b.matcap,ie=!!K,P=!!b.aoMap,_e=!!b.lightMap,he=!!b.bumpMap,xe=!!b.normalMap,me=!!b.displacementMap,Ce=!!b.emissiveMap,be=!!b.metalnessMap,I=!!b.roughnessMap,S=b.anisotropy>0,W=b.clearcoat>0,se=b.dispersion>0,ue=b.iridescence>0,le=b.sheen>0,Ee=b.transmission>0,Se=S&&!!b.anisotropyMap,Pe=W&&!!b.clearcoatMap,Je=W&&!!b.clearcoatNormalMap,we=W&&!!b.clearcoatRoughnessMap,Be=ue&&!!b.iridescenceMap,He=ue&&!!b.iridescenceThicknessMap,Xe=le&&!!b.sheenColorMap,Oe=le&&!!b.sheenRoughnessMap,ot=!!b.specularMap,je=!!b.specularColorMap,mt=!!b.specularIntensityMap,q=Ee&&!!b.transmissionMap,Ie=Ee&&!!b.thicknessMap,fe=!!b.gradientMap,ge=!!b.alphaMap,De=b.alphaTest>0,Ne=!!b.alphaHash,et=!!b.extensions,Tt=wi;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let zt={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:ye,fragmentShader:G,defines:b.defines,customVertexShaderID:ce,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:F,batchingColor:F&&D._colorsTexture!==null,instancing:B,instancingColor:B&&D.instanceColor!==null,instancingMorph:B&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ms,alphaToCoverage:!!b.alphaToCoverage,map:j,matcap:V,envMap:ie,envMapMode:ie&&K.mapping,envMapCubeUVHeight:O,aoMap:P,lightMap:_e,bumpMap:he,normalMap:xe,displacementMap:f&&me,emissiveMap:Ce,normalMapObjectSpace:xe&&b.normalMapType===Nd,normalMapTangentSpace:xe&&b.normalMapType===jh,metalnessMap:be,roughnessMap:I,anisotropy:S,anisotropyMap:Se,clearcoat:W,clearcoatMap:Pe,clearcoatNormalMap:Je,clearcoatRoughnessMap:we,dispersion:se,iridescence:ue,iridescenceMap:Be,iridescenceThicknessMap:He,sheen:le,sheenColorMap:Xe,sheenRoughnessMap:Oe,specularMap:ot,specularColorMap:je,specularIntensityMap:mt,transmission:Ee,transmissionMap:q,thicknessMap:Ie,gradientMap:fe,opaque:b.transparent===!1&&b.blending===xs&&b.alphaToCoverage===!1,alphaMap:ge,alphaTest:De,alphaHash:Ne,combine:b.combine,mapUv:j&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:_e&&_(b.lightMap.channel),bumpMapUv:he&&_(b.bumpMap.channel),normalMapUv:xe&&_(b.normalMap.channel),displacementMapUv:me&&_(b.displacementMap.channel),emissiveMapUv:Ce&&_(b.emissiveMap.channel),metalnessMapUv:be&&_(b.metalnessMap.channel),roughnessMapUv:I&&_(b.roughnessMap.channel),anisotropyMapUv:Se&&_(b.anisotropyMap.channel),clearcoatMapUv:Pe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Je&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:He&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(b.sheenRoughnessMap.channel),specularMapUv:ot&&_(b.specularMap.channel),specularColorMapUv:je&&_(b.specularColorMap.channel),specularIntensityMapUv:mt&&_(b.specularIntensityMap.channel),transmissionMapUv:q&&_(b.transmissionMap.channel),thicknessMapUv:Ie&&_(b.thicknessMap.channel),alphaMapUv:ge&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xe||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(j||ge),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:te,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:pe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:j&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:Ce&&b.emissiveMap.isVideoTexture===!0&&ht.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Fn,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:et&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&b.extensions.multiDraw===!0||F)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function p(b){let x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)x.push(w),x.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(y(x,b),M(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function y(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function M(b,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let x=g[b.type],w;if(x){let L=ai[x];w=Xd.clone(L.uniforms)}else w=b.uniforms;return w}function T(b,x){let w;for(let L=0,D=h.length;L<D;L++){let N=h[L];if(N.cacheKey===x){w=N,++w.usedTimes;break}}return w===void 0&&(w=new Kx(i,x,b,r),h.push(w)),w}function E(b){if(--b.usedTimes===0){let x=h.indexOf(b);h[x]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:C}}function Zx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Qx),n.length>1&&n.sort(f||_p),s.length>1&&s.sort(f||_p)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new xp,i.set(n,[o])):s>=r.length?(o=new xp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new lt};break;case"SpotLight":t={position:new U,direction:new U,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tv=0;function nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iv(i){let e=new jx,t=ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ct,o=new ct;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,M=0,v=0,T=0,E=0,R=0;c.sort(nv);for(let b=0,x=c.length;b<x;b++){let w=c[b],L=w.color,D=w.intensity,N=w.distance,H=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],D);R++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let K=w.shadow,O=t.get(w);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=w.shadow.matrix,y++}n.directional[d]=k,d++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(L).multiplyScalar(D),k.distance=N,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[_]=k;let K=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,K.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[_]=K.matrix,w.castShadow){let O=t.get(w);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=H,v++}_++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(L).multiplyScalar(D),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=k,m++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let K=w.shadow,O=t.get(w);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=k,g++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(D),k.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=R,n.version=tv++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function vp(i){let e=new iv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vp(i),e.set(s,[a])):r>=o.length?(a=new vp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function av(i,e,t){let n=new hr,s=new Me,r=new Me,o=new ft,a=new rl({depthPacking:Ld}),l=new ol,c={},h=t.maxTextureSize,u={[xi]:on,[on]:xi,[Fn]:Fn},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:rv,fragmentShader:ov}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Lt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let p=this.type;this.render=function(E,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Si),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==ri&&this.type===ri,N=p===ri&&this.type!==ri;for(let H=0,k=E.length;H<k;H++){let K=E[H],O=K.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||D===!0||N===!0){let ee=this.type!==ri?{minFilter:dn,magFilter:dn}:{};O.map!==null&&O.map.dispose(),O.map=new ni(s.x,s.y,ee),O.map.texture.name=K.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let re=O.getViewportCount();for(let ee=0;ee<re;ee++){let pe=O.getViewport(ee);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),L.viewport(o),O.updateMatrices(K,ee),n=O.getFrustum(),v(R,C,O.camera,K,this.type)}O.isPointLightShadow!==!0&&this.type===ri&&y(O,C),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,x,w)};function y(E,R){let C=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,C,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,C,d,_,null)}function M(E,R,C,b){let x=null,w=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)x=w;else if(x=C.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let L=x.uuid,D=R.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let H=N[D];H===void 0&&(H=x.clone(),N[D]=H,R.addEventListener("dispose",T)),x=H}if(x.visible=R.visible,x.wireframe=R.wireframe,b===ri?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let L=i.properties.get(x);L.light=C}return x}function v(E,R,C,b,x){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===ri)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let D=e.update(E),N=E.material;if(Array.isArray(N)){let H=D.groups;for(let k=0,K=H.length;k<K;k++){let O=H[k],Q=N[O.materialIndex];if(Q&&Q.visible){let re=M(E,Q,b,x);E.onBeforeShadow(i,E,R,C,D,re,O),i.renderBufferDirect(C,null,D,re,E,O),E.onAfterShadow(i,E,R,C,D,re,O)}}}else if(N.visible){let H=M(E,N,b,x);E.onBeforeShadow(i,E,R,C,D,H,null),i.renderBufferDirect(C,null,D,H,E,null),E.onAfterShadow(i,E,R,C,D,H,null)}}let L=E.children;for(let D=0,N=L.length;D<N;D++)v(L[D],R,C,b,x)}function T(E){E.target.removeEventListener("dispose",T);for(let C in c){let b=c[C],x=E.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}var lv={[vl]:yl,[Ml]:wl,[bl]:Tl,[vs]:Sl,[yl]:vl,[wl]:Ml,[Tl]:bl,[Sl]:vs};function cv(i,e){function t(){let q=!1,Ie=new ft,fe=null,ge=new ft(0,0,0,0);return{setMask:function(De){fe!==De&&!q&&(i.colorMask(De,De,De,De),fe=De)},setLocked:function(De){q=De},setClear:function(De,Ne,et,Tt,zt){zt===!0&&(De*=Tt,Ne*=Tt,et*=Tt),Ie.set(De,Ne,et,Tt),ge.equals(Ie)===!1&&(i.clearColor(De,Ne,et,Tt),ge.copy(Ie))},reset:function(){q=!1,fe=null,ge.set(-1,0,0,0)}}}function n(){let q=!1,Ie=!1,fe=null,ge=null,De=null;return{setReversed:function(Ne){if(Ie!==Ne){let et=e.get("EXT_clip_control");Ie?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);let Tt=De;De=null,this.setClear(Tt)}Ie=Ne},getReversed:function(){return Ie},setTest:function(Ne){Ne?z(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Ne){fe!==Ne&&!q&&(i.depthMask(Ne),fe=Ne)},setFunc:function(Ne){if(Ie&&(Ne=lv[Ne]),ge!==Ne){switch(Ne){case vl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ne}},setLocked:function(Ne){q=Ne},setClear:function(Ne){De!==Ne&&(Ie&&(Ne=1-Ne),i.clearDepth(Ne),De=Ne)},reset:function(){q=!1,fe=null,ge=null,De=null,Ie=!1}}}function s(){let q=!1,Ie=null,fe=null,ge=null,De=null,Ne=null,et=null,Tt=null,zt=null;return{setTest:function(ut){q||(ut?z(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(ut){Ie!==ut&&!q&&(i.stencilMask(ut),Ie=ut)},setFunc:function(ut,ne,Yt){(fe!==ut||ge!==ne||De!==Yt)&&(i.stencilFunc(ut,ne,Yt),fe=ut,ge=ne,De=Yt)},setOp:function(ut,ne,Yt){(Ne!==ut||et!==ne||Tt!==Yt)&&(i.stencilOp(ut,ne,Yt),Ne=ut,et=ne,Tt=Yt)},setLocked:function(ut){q=ut},setClear:function(ut){zt!==ut&&(i.clearStencil(ut),zt=ut)},reset:function(){q=!1,Ie=null,fe=null,ge=null,De=null,Ne=null,et=null,Tt=null,zt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,M=null,v=null,T=null,E=null,R=new lt(0,0,0),C=0,b=!1,x=null,w=null,L=null,D=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=K>=2);let Q=null,re={},ee=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ye=new ft().fromArray(ee),G=new ft().fromArray(pe);function ce(q,Ie,fe,ge){let De=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(q,Ne),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<fe;et++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(Ie+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ne}let de={};de[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(vs),he(!1),xe(Bh),z(i.CULL_FACE),P(Si);function z(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function te(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function B(q,Ie){return u[q]!==Ie?(i.bindFramebuffer(q,Ie),u[q]=Ie,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ie),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function F(q,Ie){let fe=d,ge=!1;if(q){fe=f.get(Ie),fe===void 0&&(fe=[],f.set(Ie,fe));let De=q.textures;if(fe.length!==De.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,et=De.length;Ne<et;Ne++)fe[Ne]=i.COLOR_ATTACHMENT0+Ne;fe.length=De.length,ge=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ge=!0);ge&&i.drawBuffers(fe)}function j(q){return g!==q?(i.useProgram(q),g=q,!0):!1}let V={[Wi]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};V[od]=i.MIN,V[ad]=i.MAX;let ie={[ld]:i.ZERO,[cd]:i.ONE,[hd]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[fd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function P(q,Ie,fe,ge,De,Ne,et,Tt,zt,ut){if(q===Si){_===!0&&(te(i.BLEND),_=!1);return}if(_===!1&&(z(i.BLEND),_=!0),q!==id){if(q!==m||ut!==b){if((p!==Wi||v!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,v=Wi),ut)switch(q){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}y=null,M=null,T=null,E=null,R.set(0,0,0),C=0,m=q,b=ut}return}De=De||Ie,Ne=Ne||fe,et=et||ge,(Ie!==p||De!==v)&&(i.blendEquationSeparate(V[Ie],V[De]),p=Ie,v=De),(fe!==y||ge!==M||Ne!==T||et!==E)&&(i.blendFuncSeparate(ie[fe],ie[ge],ie[Ne],ie[et]),y=fe,M=ge,T=Ne,E=et),(Tt.equals(R)===!1||zt!==C)&&(i.blendColor(Tt.r,Tt.g,Tt.b,zt),R.copy(Tt),C=zt),m=q,b=!1}function _e(q,Ie){q.side===Fn?te(i.CULL_FACE):z(i.CULL_FACE);let fe=q.side===on;Ie&&(fe=!fe),he(fe),q.blending===xs&&q.transparent===!1?P(Si):P(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let ge=q.stencilWrite;a.setTest(ge),ge&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ce(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(q){x!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),x=q)}function xe(q){q!==td?(z(i.CULL_FACE),q!==w&&(q===Bh?i.cullFace(i.BACK):q===nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),w=q}function me(q){q!==L&&(k&&i.lineWidth(q),L=q)}function Ce(q,Ie,fe){q?(z(i.POLYGON_OFFSET_FILL),(D!==Ie||N!==fe)&&(i.polygonOffset(Ie,fe),D=Ie,N=fe)):te(i.POLYGON_OFFSET_FILL)}function be(q){q?z(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function I(q){q===void 0&&(q=i.TEXTURE0+H-1),Q!==q&&(i.activeTexture(q),Q=q)}function S(q,Ie,fe){fe===void 0&&(Q===null?fe=i.TEXTURE0+H-1:fe=Q);let ge=re[fe];ge===void 0&&(ge={type:void 0,texture:void 0},re[fe]=ge),(ge.type!==q||ge.texture!==Ie)&&(Q!==fe&&(i.activeTexture(fe),Q=fe),i.bindTexture(q,Ie||de[q]),ge.type=q,ge.texture=Ie)}function W(){let q=re[Q];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ee(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function we(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function He(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xe(q){ye.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ye.copy(q))}function Oe(q){G.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function ot(q,Ie){let fe=c.get(Ie);fe===void 0&&(fe=new WeakMap,c.set(Ie,fe));let ge=fe.get(q);ge===void 0&&(ge=i.getUniformBlockIndex(Ie,q.name),fe.set(q,ge))}function je(q,Ie){let ge=c.get(Ie).get(q);l.get(Ie)!==ge&&(i.uniformBlockBinding(Ie,ge,q.__bindingPointIndex),l.set(Ie,ge))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,re={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,M=null,v=null,T=null,E=null,R=new lt(0,0,0),C=0,b=!1,x=null,w=null,L=null,D=null,N=null,ye.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:te,bindFramebuffer:B,drawBuffers:F,useProgram:j,setBlending:P,setMaterial:_e,setFlipSided:he,setCullFace:xe,setLineWidth:me,setPolygonOffset:Ce,setScissorTest:be,activeTexture:I,bindTexture:S,unbindTexture:W,compressedTexImage2D:se,compressedTexImage3D:ue,texImage2D:Be,texImage3D:He,updateUBOMapping:ot,uniformBlockBinding:je,texStorage2D:Je,texStorage3D:we,texSubImage2D:le,texSubImage3D:Ee,compressedTexSubImage2D:Se,compressedTexSubImage3D:Pe,scissor:Xe,viewport:Oe,reset:mt}}function hv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):to("canvas")}function _(I,S,W){let se=1,ue=be(I);if((ue.width>W||ue.height>W)&&(se=W/Math.max(ue.width,ue.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let le=Math.floor(se*ue.width),Ee=Math.floor(se*ue.height);u===void 0&&(u=g(le,Ee));let Se=S?g(le,Ee):u;return Se.width=le,Se.height=Ee,Se.getContext("2d").drawImage(I,0,0,le,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+le+"x"+Ee+")."),Se}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,W,se,ue=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let le=S;if(S===i.RED&&(W===i.FLOAT&&(le=i.R32F),W===i.HALF_FLOAT&&(le=i.R16F),W===i.UNSIGNED_BYTE&&(le=i.R8)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(le=i.R8UI),W===i.UNSIGNED_SHORT&&(le=i.R16UI),W===i.UNSIGNED_INT&&(le=i.R32UI),W===i.BYTE&&(le=i.R8I),W===i.SHORT&&(le=i.R16I),W===i.INT&&(le=i.R32I)),S===i.RG&&(W===i.FLOAT&&(le=i.RG32F),W===i.HALF_FLOAT&&(le=i.RG16F),W===i.UNSIGNED_BYTE&&(le=i.RG8)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(le=i.RG8UI),W===i.UNSIGNED_SHORT&&(le=i.RG16UI),W===i.UNSIGNED_INT&&(le=i.RG32UI),W===i.BYTE&&(le=i.RG8I),W===i.SHORT&&(le=i.RG16I),W===i.INT&&(le=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(le=i.RGB8UI),W===i.UNSIGNED_SHORT&&(le=i.RGB16UI),W===i.UNSIGNED_INT&&(le=i.RGB32UI),W===i.BYTE&&(le=i.RGB8I),W===i.SHORT&&(le=i.RGB16I),W===i.INT&&(le=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),W===i.UNSIGNED_INT&&(le=i.RGBA32UI),W===i.BYTE&&(le=i.RGBA8I),W===i.SHORT&&(le=i.RGBA16I),W===i.INT&&(le=i.RGBA32I)),S===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),S===i.RGBA){let Ee=ue?jr:ht.getTransfer(se);W===i.FLOAT&&(le=i.RGBA32F),W===i.HALF_FLOAT&&(le=i.RGBA16F),W===i.UNSIGNED_BYTE&&(le=Ee===dt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function v(I,S){let W;return I?S===null||S===Zi||S===Cs?W=i.DEPTH24_STENCIL8:S===$n?W=i.DEPTH32F_STENCIL8:S===mr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zi||S===Cs?W=i.DEPTH_COMPONENT24:S===$n?W=i.DEPTH_COMPONENT32F:S===mr&&(W=i.DEPTH_COMPONENT16),W}function T(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==Kn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){let S=I.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&h.delete(S)}function R(I){let S=I.target;S.removeEventListener("dispose",R),x(S)}function C(I){let S=n.get(I);if(S.__webglInit===void 0)return;let W=I.source,se=f.get(W);if(se){let ue=se[S.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(I),Object.keys(se).length===0&&f.delete(W)}n.remove(I)}function b(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let W=I.source,se=f.get(W);delete se[S.__cacheKey],o.memory.textures--}function x(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let ue=0;ue<S.__webglFramebuffer[se].length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[se][ue]);else i.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)i.deleteFramebuffer(S.__webglFramebuffer[se]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=I.textures;for(let se=0,ue=W.length;se<ue;se++){let le=n.get(W[se]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(W[se])}n.remove(I)}let w=0;function L(){w=0}function D(){let I=w;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),w+=1,I}function N(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function H(I,S){let W=n.get(I);if(I.isVideoTexture&&me(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let se=I.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,I,S);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function k(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){G(W,I,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function K(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){G(W,I,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function O(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){ce(W,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let Q={[Ha]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},re={[dn]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},ee={[Dd]:i.NEVER,[zd]:i.ALWAYS,[Ud]:i.LESS,[eu]:i.LEQUAL,[Fd]:i.EQUAL,[kd]:i.GEQUAL,[Bd]:i.GREATER,[Od]:i.NOTEQUAL};function pe(I,S){if(S.type===$n&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kn||S.magFilter===Cl||S.magFilter===Bo||S.magFilter===$i||S.minFilter===Kn||S.minFilter===Cl||S.minFilter===Bo||S.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,re[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==Bo&&S.minFilter!==$i||S.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ye(I,S){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",E));let se=S.source,ue=f.get(se);ue===void 0&&(ue={},f.set(se,ue));let le=N(S);if(le!==I.__cacheKey){ue[le]===void 0&&(ue[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ue[le].usedTimes++;let Ee=ue[I.__cacheKey];Ee!==void 0&&(ue[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&b(S)),I.__cacheKey=le,I.__webglTexture=ue[le].texture}return W}function G(I,S,W){let se=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=i.TEXTURE_3D);let ue=ye(I,S),le=S.source;t.bindTexture(se,I.__webglTexture,i.TEXTURE0+W);let Ee=n.get(le);if(le.version!==Ee.__version||ue===!0){t.activeTexture(i.TEXTURE0+W);let Se=ht.getPrimaries(ht.workingColorSpace),Pe=S.colorSpace===Ti?null:ht.getPrimaries(S.colorSpace),Je=S.colorSpace===Ti||Se===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let we=_(S.image,!1,s.maxTextureSize);we=Ce(S,we);let Be=r.convert(S.format,S.colorSpace),He=r.convert(S.type),Xe=M(S.internalFormat,Be,He,S.colorSpace,S.isVideoTexture);pe(se,S);let Oe,ot=S.mipmaps,je=S.isVideoTexture!==!0,mt=Ee.__version===void 0||ue===!0,q=le.dataReady,Ie=T(S,we);if(S.isDepthTexture)Xe=v(S.format===ys,S.type),mt&&(je?t.texStorage2D(i.TEXTURE_2D,1,Xe,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Xe,we.width,we.height,0,Be,He,null));else if(S.isDataTexture)if(ot.length>0){je&&mt&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,ot[0].width,ot[0].height);for(let fe=0,ge=ot.length;fe<ge;fe++)Oe=ot[fe],je?q&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Oe.width,Oe.height,Be,He,Oe.data):t.texImage2D(i.TEXTURE_2D,fe,Xe,Oe.width,Oe.height,0,Be,He,Oe.data);S.generateMipmaps=!1}else je?(mt&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,we.width,we.height),q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we.width,we.height,Be,He,we.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,we.width,we.height,0,Be,He,we.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){je&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Xe,ot[0].width,ot[0].height,we.depth);for(let fe=0,ge=ot.length;fe<ge;fe++)if(Oe=ot[fe],S.format!==Bn)if(Be!==null)if(je){if(q)if(S.layerUpdates.size>0){let De=lu(Oe.width,Oe.height,S.format,S.type);for(let Ne of S.layerUpdates){let et=Oe.data.subarray(Ne*De/Oe.data.BYTES_PER_ELEMENT,(Ne+1)*De/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ne,Oe.width,Oe.height,1,Be,et)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Oe.width,Oe.height,we.depth,Be,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Xe,Oe.width,Oe.height,we.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Oe.width,Oe.height,we.depth,Be,He,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Xe,Oe.width,Oe.height,we.depth,0,Be,He,Oe.data)}else{je&&mt&&t.texStorage2D(i.TEXTURE_2D,Ie,Xe,ot[0].width,ot[0].height);for(let fe=0,ge=ot.length;fe<ge;fe++)Oe=ot[fe],S.format!==Bn?Be!==null?je?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Oe.width,Oe.height,Be,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Xe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?q&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Oe.width,Oe.height,Be,He,Oe.data):t.texImage2D(i.TEXTURE_2D,fe,Xe,Oe.width,Oe.height,0,Be,He,Oe.data)}else if(S.isDataArrayTexture)if(je){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Xe,we.width,we.height,we.depth),q)if(S.layerUpdates.size>0){let fe=lu(we.width,we.height,S.format,S.type);for(let ge of S.layerUpdates){let De=we.data.subarray(ge*fe/we.data.BYTES_PER_ELEMENT,(ge+1)*fe/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,we.width,we.height,1,Be,He,De)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Be,He,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,we.width,we.height,we.depth,0,Be,He,we.data);else if(S.isData3DTexture)je?(mt&&t.texStorage3D(i.TEXTURE_3D,Ie,Xe,we.width,we.height,we.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Be,He,we.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,we.width,we.height,we.depth,0,Be,He,we.data);else if(S.isFramebufferTexture){if(mt)if(je)t.texStorage2D(i.TEXTURE_2D,Ie,Xe,we.width,we.height);else{let fe=we.width,ge=we.height;for(let De=0;De<Ie;De++)t.texImage2D(i.TEXTURE_2D,De,Xe,fe,ge,0,Be,He,null),fe>>=1,ge>>=1}}else if(ot.length>0){if(je&&mt){let fe=be(ot[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Xe,fe.width,fe.height)}for(let fe=0,ge=ot.length;fe<ge;fe++)Oe=ot[fe],je?q&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Be,He,Oe):t.texImage2D(i.TEXTURE_2D,fe,Xe,Be,He,Oe);S.generateMipmaps=!1}else if(je){if(mt){let fe=be(we);t.texStorage2D(i.TEXTURE_2D,Ie,Xe,fe.width,fe.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,He,we)}else t.texImage2D(i.TEXTURE_2D,0,Xe,Be,He,we);m(S)&&p(se),Ee.__version=le.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ce(I,S,W){if(S.image.length!==6)return;let se=ye(I,S),ue=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let le=n.get(ue);if(ue.version!==le.__version||se===!0){t.activeTexture(i.TEXTURE0+W);let Ee=ht.getPrimaries(ht.workingColorSpace),Se=S.colorSpace===Ti?null:ht.getPrimaries(S.colorSpace),Pe=S.colorSpace===Ti||Ee===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Je=S.isCompressedTexture||S.image[0].isCompressedTexture,we=S.image[0]&&S.image[0].isDataTexture,Be=[];for(let ge=0;ge<6;ge++)!Je&&!we?Be[ge]=_(S.image[ge],!0,s.maxCubemapSize):Be[ge]=we?S.image[ge].image:S.image[ge],Be[ge]=Ce(S,Be[ge]);let He=Be[0],Xe=r.convert(S.format,S.colorSpace),Oe=r.convert(S.type),ot=M(S.internalFormat,Xe,Oe,S.colorSpace),je=S.isVideoTexture!==!0,mt=le.__version===void 0||se===!0,q=ue.dataReady,Ie=T(S,He);pe(i.TEXTURE_CUBE_MAP,S);let fe;if(Je){je&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,ot,He.width,He.height);for(let ge=0;ge<6;ge++){fe=Be[ge].mipmaps;for(let De=0;De<fe.length;De++){let Ne=fe[De];S.format!==Bn?Xe!==null?je?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,0,0,Ne.width,Ne.height,Xe,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,ot,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,0,0,Ne.width,Ne.height,Xe,Oe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De,ot,Ne.width,Ne.height,0,Xe,Oe,Ne.data)}}}else{if(fe=S.mipmaps,je&&mt){fe.length>0&&Ie++;let ge=be(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,ot,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(we){je?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Be[ge].width,Be[ge].height,Xe,Oe,Be[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ot,Be[ge].width,Be[ge].height,0,Xe,Oe,Be[ge].data);for(let De=0;De<fe.length;De++){let et=fe[De].image[ge].image;je?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,0,0,et.width,et.height,Xe,Oe,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,ot,et.width,et.height,0,Xe,Oe,et.data)}}else{je?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Xe,Oe,Be[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ot,Xe,Oe,Be[ge]);for(let De=0;De<fe.length;De++){let Ne=fe[De];je?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,0,0,Xe,Oe,Ne.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De+1,ot,Xe,Oe,Ne.image[ge])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),le.__version=ue.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function de(I,S,W,se,ue,le){let Ee=r.convert(W.format,W.colorSpace),Se=r.convert(W.type),Pe=M(W.internalFormat,Ee,Se,W.colorSpace),Je=n.get(S),we=n.get(W);if(we.__renderTarget=S,!Je.__hasExternalTextures){let Be=Math.max(1,S.width>>le),He=Math.max(1,S.height>>le);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,le,Pe,Be,He,S.depth,0,Ee,Se,null):t.texImage2D(ue,le,Pe,Be,He,0,Ee,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),xe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ue,we.__webglTexture,0,he(S)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ue,we.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function z(I,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let se=S.depthTexture,ue=se&&se.isDepthTexture?se.type:null,le=v(S.stencilBuffer,ue),Ee=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=he(S);xe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,le,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,le,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,le,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,I)}else{let se=S.textures;for(let ue=0;ue<se.length;ue++){let le=se[ue],Ee=r.convert(le.format,le.colorSpace),Se=r.convert(le.type),Pe=M(le.internalFormat,Ee,Se,le.colorSpace),Je=he(S);W&&xe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Pe,S.width,S.height):xe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,Pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(S.depthTexture);se.__renderTarget=S,(!se.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let ue=se.__webglTexture,le=he(S);if(S.depthTexture.format===_s)xe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(S.depthTexture.format===ys)xe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function B(I){let S=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){let ue=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",ue)};se.addEventListener("dispose",ue),S.__depthDisposeCallback=ue}S.__boundDepthTexture=se}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");te(S.__webglFramebuffer,I)}else if(W){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=i.createRenderbuffer(),z(S.__webglDepthbuffer[se],I,!1);else{let ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),z(S.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(I,S,W){let se=n.get(I);S!==void 0&&de(se.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&B(I)}function j(I){let S=I.texture,W=n.get(I),se=n.get(S);I.addEventListener("dispose",R);let ue=I.textures,le=I.isWebGLCubeRenderTarget===!0,Ee=ue.length>1;if(Ee||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=S.version,o.memory.textures++),le){W.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[Se]=[];for(let Pe=0;Pe<S.mipmaps.length;Pe++)W.__webglFramebuffer[Se][Pe]=i.createFramebuffer()}else W.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let Se=0;Se<S.mipmaps.length;Se++)W.__webglFramebuffer[Se]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let Se=0,Pe=ue.length;Se<Pe;Se++){let Je=n.get(ue[Se]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&xe(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Se=0;Se<ue.length;Se++){let Pe=ue[Se];W.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Se]);let Je=r.convert(Pe.format,Pe.colorSpace),we=r.convert(Pe.type),Be=M(Pe.internalFormat,Je,we,Pe.colorSpace,I.isXRRenderTarget===!0),He=he(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Be,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,W.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),z(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),pe(i.TEXTURE_CUBE_MAP,S);for(let Se=0;Se<6;Se++)if(S.mipmaps&&S.mipmaps.length>0)for(let Pe=0;Pe<S.mipmaps.length;Pe++)de(W.__webglFramebuffer[Se][Pe],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe);else de(W.__webglFramebuffer[Se],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let Se=0,Pe=ue.length;Se<Pe;Se++){let Je=ue[Se],we=n.get(Je);t.bindTexture(i.TEXTURE_2D,we.__webglTexture),pe(i.TEXTURE_2D,Je),de(W.__webglFramebuffer,I,Je,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),m(Je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,se.__webglTexture),pe(Se,S),S.mipmaps&&S.mipmaps.length>0)for(let Pe=0;Pe<S.mipmaps.length;Pe++)de(W.__webglFramebuffer[Pe],I,S,i.COLOR_ATTACHMENT0,Se,Pe);else de(W.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Se,0);m(S)&&p(Se),t.unbindTexture()}I.depthBuffer&&B(I)}function V(I){let S=I.textures;for(let W=0,se=S.length;W<se;W++){let ue=S[W];if(m(ue)){let le=y(I),Ee=n.get(ue).__webglTexture;t.bindTexture(le,Ee),p(le),t.unbindTexture()}}}let ie=[],P=[];function _e(I){if(I.samples>0){if(xe(I)===!1){let S=I.textures,W=I.width,se=I.height,ue=i.COLOR_BUFFER_BIT,le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(I),Se=S.length>1;if(Se)for(let Pe=0;Pe<S.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Pe=0;Pe<S.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Pe]);let Je=n.get(S[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,W,se,0,0,W,se,ue,i.NEAREST),l===!0&&(ie.length=0,P.length=0,ie.push(i.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ie.push(le),P.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Pe=0;Pe<S.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Pe]);let Je=n.get(S[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function he(I){return Math.min(s.maxSamples,I.samples)}function xe(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function me(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ce(I,S){let W=I.colorSpace,se=I.format,ue=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Ms&&W!==Ti&&(ht.getTransfer(W)===dt?(se!==Bn||ue!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function be(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=O,this.rebindTextures=F,this.setupRenderTarget=j,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=de,this.useMultisampledRTT=xe}function uv(i,e){function t(n,s=Ti){let r,o=ht.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.BYTE;if(n===qh)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===gr)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Yh)return i.RGB;if(n===Bn)return i.RGBA;if(n===$h)return i.LUMINANCE;if(n===Zh)return i.LUMINANCE_ALPHA;if(n===_s)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Qh)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Oo||n===ko||n===zo||n===Vo)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Bl||n===Ol||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Vl||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Vl)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hl||n===Wl||n===ql||n===Xl||n===Kl||n===Yl||n===$l||n===Zl||n===Ql||n===Jl||n===jl||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===ic||n===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jh||n===rc||n===oc||n===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fv={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new Mu,m=t.getContextAttributes(),p=null,y=null,M=[],v=[],T=new Me,E=null,R=new Wt;R.viewport=new ft;let C=new Wt;C.viewport=new ft;let b=[R,C],x=new _l,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ce=M[G];return ce===void 0&&(ce=new Wo,M[G]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(G){let ce=M[G];return ce===void 0&&(ce=new Wo,M[G]=ce),ce.getGripSpace()},this.getHand=function(G){let ce=M[G];return ce===void 0&&(ce=new Wo,M[G]=ce),ce.getHandSpace()};function D(G){let ce=v.indexOf(G.inputSource);if(ce===-1)return;let de=M[ce];de!==void 0&&(de.update(G.inputSource,G.frame,c||o),de.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let G=0;G<M.length;G++){let ce=v[G];ce!==null&&(v[G]=null,M[G].disconnect(ce))}w=null,L=null,_.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ni(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ce=null,de=null,z=null;m.depth&&(z=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?ys:_s,de=m.stencil?Cs:Zi);let te={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ni(f.textureWidth,f.textureHeight,{format:Bn,type:oi,depthTexture:new po(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(G){for(let ce=0;ce<G.removed.length;ce++){let de=G.removed[ce],z=v.indexOf(de);z>=0&&(v[z]=null,M[z].disconnect(de))}for(let ce=0;ce<G.added.length;ce++){let de=G.added[ce],z=v.indexOf(de);if(z===-1){for(let B=0;B<M.length;B++)if(B>=v.length){v.push(de),z=B;break}else if(v[B]===null){v[B]=de,z=B;break}if(z===-1)break}let te=M[z];te&&te.connect(de)}}let k=new U,K=new U;function O(G,ce,de){k.setFromMatrixPosition(ce.matrixWorld),K.setFromMatrixPosition(de.matrixWorld);let z=k.distanceTo(K),te=ce.projectionMatrix.elements,B=de.projectionMatrix.elements,F=te[14]/(te[10]-1),j=te[14]/(te[10]+1),V=(te[9]+1)/te[5],ie=(te[9]-1)/te[5],P=(te[8]-1)/te[0],_e=(B[8]+1)/B[0],he=F*P,xe=F*_e,me=z/(-P+_e),Ce=me*-P;if(ce.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ce),G.translateZ(me),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),te[10]===-1)G.projectionMatrix.copy(ce.projectionMatrix),G.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let be=F+me,I=j+me,S=he-Ce,W=xe+(z-Ce),se=V*j/I*be,ue=ie*j/I*be;G.projectionMatrix.makePerspective(S,W,se,ue,be,I),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Q(G,ce){ce===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ce.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ce=G.near,de=G.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(de=_.depthFar)),x.near=C.near=R.near=ce,x.far=C.far=R.far=de,(w!==x.near||L!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,L=x.far),R.layers.mask=G.layers.mask|2,C.layers.mask=G.layers.mask|4,x.layers.mask=R.layers.mask|C.layers.mask;let z=G.parent,te=x.cameras;Q(x,z);for(let B=0;B<te.length;B++)Q(te[B],z);te.length===2?O(x,R,C):x.projectionMatrix.copy(R.projectionMatrix),re(G,x,z)};function re(G,ce,de){de===null?G.matrix.copy(ce.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply(ce.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ce.projectionMatrix),G.projectionMatrixInverse.copy(ce.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Xa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let ee=null;function pe(G,ce){if(h=ce.getViewerPose(c||o),g=ce,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let z=!1;de.length!==x.cameras.length&&(x.cameras.length=0,z=!0);for(let B=0;B<de.length;B++){let F=de[B],j=null;if(d!==null)j=d.getViewport(F);else{let ie=u.getViewSubImage(f,F);j=ie.viewport,B===0&&(e.setRenderTargetTextures(y,ie.colorTexture,f.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(y))}let V=b[B];V===void 0&&(V=new Wt,V.layers.enable(B),V.viewport=new ft,b[B]=V),V.matrix.fromArray(F.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(F.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(j.x,j.y,j.width,j.height),B===0&&(x.matrix.copy(V.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),z===!0&&x.cameras.push(V)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){let B=u.getDepthInformation(de[0]);B&&B.isValid&&B.texture&&_.init(e,B,s.renderState)}}for(let de=0;de<M.length;de++){let z=v[de],te=M[de];z!==null&&te!==void 0&&te.update(z,ce,c||o)}ee&&ee(G,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let ye=new yp;ye.setAnimationLoop(pe),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}},Ls=new Sn,mv=new ct;function gv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,Ls.copy(v),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(Ls)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _v(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(y,T);let E=e.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let M=u();y.__bindingPointIndex=M;let v=i.createBuffer(),T=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,R=v.length;E<R;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,x=C.length;b<x;b++){let w=C[b];if(d(w,E,b,T)===!0){let L=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],N=0;for(let H=0;H<D.length;H++){let k=D[H],K=_(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+N,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,v,T){let E=y.value,R=M+"_"+v;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{let C=T[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(y){let M=y.uniforms,v=0,T=16;for(let R=0,C=M.length;R<C;R++){let b=Array.isArray(M[R])?M[R]:[M[R]];for(let x=0,w=b.length;x<w;x++){let L=b[x],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,H=D.length;N<H;N++){let k=D[N],K=_(k),O=v%T,Q=O%K.boundary,re=O+Q;v+=Q,re!==0&&T-re<K.storage&&(v+=T-re),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=K.storage}}}let E=v%T;return E>0&&(v+=T-E),y.__size=v,y.__cache={},this}function _(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var dc=class{constructor(e={}){let{canvas:t=Vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=wi,this.toneMappingExposure=1;let v=this,T=!1,E=0,R=0,C=null,b=-1,x=null,w=new ft,L=new ft,D=null,N=new lt(0),H=0,k=t.width,K=t.height,O=1,Q=null,re=null,ee=new ft(0,0,k,K),pe=new ft(0,0,k,K),ye=!1,G=new hr,ce=!1,de=!1,z=new ct,te=new ct,B=new U,F=new ft,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function ie(){return C===null?O:1}let P=n;function _e(A,Y){return t.getContext(A,Y)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),P===null){let Y="webgl2";if(P=_e(Y,A),P===null)throw _e(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let he,xe,me,Ce,be,I,S,W,se,ue,le,Ee,Se,Pe,Je,we,Be,He,Xe,Oe,ot,je,mt,q;function Ie(){he=new D1(P),he.init(),je=new uv(P,he),xe=new C1(P,he,e,je),me=new cv(P,he),xe.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),Ce=new B1(P),be=new Zx,I=new hv(P,he,me,be,xe,je,Ce),S=new R1(v),W=new N1(v),se=new W0(P),mt=new E1(P,se),ue=new U1(P,se,Ce,mt),le=new k1(P,ue,se,Ce),Xe=new O1(P,xe,I),we=new P1(be),Ee=new $x(v,S,W,he,xe,mt,we),Se=new gv(v,be),Pe=new Jx,Je=new sv(he),He=new T1(v,S,W,me,le,d,l),Be=new av(v,le,xe),q=new _v(P,Ce,xe,me),Oe=new A1(P,he,Ce),ot=new F1(P,he,Ce),Ce.programs=Ee.programs,v.capabilities=xe,v.extensions=he,v.properties=be,v.renderLists=Pe,v.shadowMap=Be,v.state=me,v.info=Ce}Ie();let fe=new bu(v,P);this.xr=fe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=he.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=he.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(k,K,!1))},this.getSize=function(A){return A.set(k,K)},this.setSize=function(A,Y,oe=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,K=Y,t.width=Math.floor(A*O),t.height=Math.floor(Y*O),oe===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(k*O,K*O).floor()},this.setDrawingBufferSize=function(A,Y,oe){k=A,K=Y,O=oe,t.width=Math.floor(A*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(ee)},this.setViewport=function(A,Y,oe,ae){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,Y,oe,ae),me.viewport(w.copy(ee).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(pe)},this.setScissor=function(A,Y,oe,ae){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,Y,oe,ae),me.scissor(L.copy(pe).multiplyScalar(O).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){me.setScissorTest(ye=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(A=!0,Y=!0,oe=!0){let ae=0;if(A){let $=!1;if(C!==null){let Te=C.texture.format;$=Te===Ul||Te===Dl||Te===Nl}if($){let Te=C.texture.type,Le=Te===oi||Te===Zi||Te===mr||Te===Cs||Te===Rl||Te===Il,Fe=He.getClearColor(),ke=He.getClearAlpha(),Ke=Fe.r,Ye=Fe.g,Ge=Fe.b;Le?(g[0]=Ke,g[1]=Ye,g[2]=Ge,g[3]=ke,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ke,_[1]=Ye,_[2]=Ge,_[3]=ke,P.clearBufferiv(P.COLOR,0,_))}else ae|=P.COLOR_BUFFER_BIT}Y&&(ae|=P.DEPTH_BUFFER_BIT),oe&&(ae|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),He.dispose(),Pe.dispose(),Je.dispose(),be.dispose(),S.dispose(),W.dispose(),le.dispose(),mt.dispose(),q.dispose(),Ee.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",cn),fe.removeEventListener("sessionend",rs),Ae.stop()};function ge(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=Ce.autoReset,Y=Be.enabled,oe=Be.autoUpdate,ae=Be.needsUpdate,$=Be.type;Ie(),Ce.autoReset=A,Be.enabled=Y,Be.autoUpdate=oe,Be.needsUpdate=ae,Be.type=$}function Ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){let Y=A.target;Y.removeEventListener("dispose",et),Tt(Y)}function Tt(A){zt(A),be.remove(A)}function zt(A){let Y=be.get(A).programs;Y!==void 0&&(Y.forEach(function(oe){Ee.releaseProgram(oe)}),A.isShaderMaterial&&Ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,oe,ae,$,Te){Y===null&&(Y=j);let Le=$.isMesh&&$.matrixWorld.determinant()<0,Fe=Ic(A,Y,oe,ae,$);me.setMaterial(ae,Le);let ke=oe.index,Ke=1;if(ae.wireframe===!0){if(ke=ue.getWireframeAttribute(oe),ke===void 0)return;Ke=2}let Ye=oe.drawRange,Ge=oe.attributes.position,at=Ye.start*Ke,$e=(Ye.start+Ye.count)*Ke;Te!==null&&(at=Math.max(at,Te.start*Ke),$e=Math.min($e,(Te.start+Te.count)*Ke)),ke!==null?(at=Math.max(at,0),$e=Math.min($e,ke.count)):Ge!=null&&(at=Math.max(at,0),$e=Math.min($e,Ge.count));let X=$e-at;if(X<0||X===1/0)return;mt.setup($,ae,Fe,oe,ke);let J,Z=Oe;if(ke!==null&&(J=se.get(ke),Z=ot,Z.setIndex(J)),$.isMesh)ae.wireframe===!0?(me.setLineWidth(ae.wireframeLinewidth*ie()),Z.setMode(P.LINES)):Z.setMode(P.TRIANGLES);else if($.isLine){let ve=ae.linewidth;ve===void 0&&(ve=1),me.setLineWidth(ve*ie()),$.isLineSegments?Z.setMode(P.LINES):$.isLineLoop?Z.setMode(P.LINE_LOOP):Z.setMode(P.LINE_STRIP)}else $.isPoints?Z.setMode(P.POINTS):$.isSprite&&Z.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Z.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Z.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ve=$._multiDrawStarts,Ue=$._multiDrawCounts,ze=$._multiDrawCount,Dt=ke?se.get(ke).bytesPerElement:1,Gn=be.get(ae).currentProgram.getUniforms();for(let _n=0;_n<ze;_n++)Gn.setValue(P,"_gl_DrawID",_n),Z.render(ve[_n]/Dt,Ue[_n])}else if($.isInstancedMesh)Z.renderInstances(at,X,$.count);else if(oe.isInstancedBufferGeometry){let ve=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ue=Math.min(oe.instanceCount,ve);Z.renderInstances(at,X,Ue)}else Z.render(at,X)};function ut(A,Y,oe){A.transparent===!0&&A.side===Fn&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,os(A,Y,oe),A.side=xi,A.needsUpdate=!0,os(A,Y,oe),A.side=Fn):os(A,Y,oe)}this.compile=function(A,Y,oe=null){oe===null&&(oe=A),p=Je.get(oe),p.init(Y),M.push(p),oe.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),A!==oe&&A.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ae=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Te=$.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];ut(Fe,oe,$),ae.add(Fe)}else ut(Te,oe,$),ae.add(Te)}),M.pop(),p=null,ae},this.compileAsync=function(A,Y,oe=null){let ae=this.compile(A,Y,oe);return new Promise($=>{function Te(){if(ae.forEach(function(Le){be.get(Le).currentProgram.isReady()&&ae.delete(Le)}),ae.size===0){$(A);return}setTimeout(Te,10)}he.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ne=null;function Yt(A){ne&&ne(A)}function cn(){Ae.stop()}function rs(){Ae.start()}let Ae=new yp;Ae.setAnimationLoop(Yt),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(A){ne=A,fe.setAnimationLoop(A),A===null?Ae.stop():Ae.start()},fe.addEventListener("sessionstart",cn),fe.addEventListener("sessionend",rs),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Y),Y=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,Y,C),p=Je.get(A,M.length),p.init(Y),M.push(p),te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G.setFromProjectionMatrix(te),de=this.localClippingEnabled,ce=we.init(this.clippingPlanes,de),m=Pe.get(A,y.length),m.init(),y.push(m),fe.enabled===!0&&fe.isPresenting===!0){let Te=v.xr.getDepthSensingMesh();Te!==null&&ci(Te,Y,-1/0,v.sortObjects)}ci(A,Y,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,re),V=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,V&&He.addToRenderList(m,A),this.info.render.frame++,ce===!0&&we.beginShadows();let oe=p.state.shadowsArray;Be.render(oe,A,Y),ce===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,$=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let Te=Y.cameras;if($.length>0)for(let Le=0,Fe=Te.length;Le<Fe;Le++){let ke=Te[Le];gn(ae,$,A,ke)}V&&He.render(A);for(let Le=0,Fe=Te.length;Le<Fe;Le++){let ke=Te[Le];Pt(m,A,ke,ke.viewport)}}else $.length>0&&gn(ae,$,A,Y),V&&He.render(A),Pt(m,A,Y);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,Y),mt.resetDefaultState(),b=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],ce===!0&&we.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ci(A,Y,oe,ae){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||G.intersectsSprite(A)){ae&&F.setFromMatrixPosition(A.matrixWorld).applyMatrix4(te);let Le=le.update(A),Fe=A.material;Fe.visible&&m.push(A,Le,Fe,oe,F.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||G.intersectsObject(A))){let Le=le.update(A),Fe=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),F.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),F.copy(Le.boundingSphere.center)),F.applyMatrix4(A.matrixWorld).applyMatrix4(te)),Array.isArray(Fe)){let ke=Le.groups;for(let Ke=0,Ye=ke.length;Ke<Ye;Ke++){let Ge=ke[Ke],at=Fe[Ge.materialIndex];at&&at.visible&&m.push(A,Le,at,oe,F.z,Ge)}}else Fe.visible&&m.push(A,Le,Fe,oe,F.z,null)}}let Te=A.children;for(let Le=0,Fe=Te.length;Le<Fe;Le++)ci(Te[Le],Y,oe,ae)}function Pt(A,Y,oe,ae){let $=A.opaque,Te=A.transmissive,Le=A.transparent;p.setupLightsView(oe),ce===!0&&we.setGlobalState(v.clippingPlanes,oe),ae&&me.viewport(w.copy(ae)),$.length>0&&Hs($,Y,oe),Te.length>0&&Hs(Te,Y,oe),Le.length>0&&Hs(Le,Y,oe),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function gn(A,Y,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new ni(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?gr:oi,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Te=p.state.transmissionRenderTarget[ae.id],Le=ae.viewport||w;Te.setSize(Le.z,Le.w);let Fe=v.getRenderTarget();v.setRenderTarget(Te),v.getClearColor(N),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),V&&He.render(oe);let ke=v.toneMapping;v.toneMapping=wi;let Ke=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),ce===!0&&we.setGlobalState(v.clippingPlanes,ae),Hs(A,oe,ae),I.updateMultisampleRenderTarget(Te),I.updateRenderTargetMipmap(Te),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ge=0,at=Y.length;Ge<at;Ge++){let $e=Y[Ge],X=$e.object,J=$e.geometry,Z=$e.material,ve=$e.group;if(Z.side===Fn&&X.layers.test(ae.layers)){let Ue=Z.side;Z.side=on,Z.needsUpdate=!0,nn(X,oe,ae,J,Z,ve),Z.side=Ue,Z.needsUpdate=!0,Ye=!0}}Ye===!0&&(I.updateMultisampleRenderTarget(Te),I.updateRenderTargetMipmap(Te))}v.setRenderTarget(Fe),v.setClearColor(N,H),Ke!==void 0&&(ae.viewport=Ke),v.toneMapping=ke}function Hs(A,Y,oe){let ae=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Te=A.length;$<Te;$++){let Le=A[$],Fe=Le.object,ke=Le.geometry,Ke=ae===null?Le.material:ae,Ye=Le.group;Fe.layers.test(oe.layers)&&nn(Fe,Y,oe,ke,Ke,Ye)}}function nn(A,Y,oe,ae,$,Te){A.onBeforeRender(v,Y,oe,ae,$,Te),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(v,Y,oe,ae,A,Te),$.transparent===!0&&$.side===Fn&&$.forceSinglePass===!1?($.side=on,$.needsUpdate=!0,v.renderBufferDirect(oe,Y,ae,$,A,Te),$.side=xi,$.needsUpdate=!0,v.renderBufferDirect(oe,Y,ae,$,A,Te),$.side=Fn):v.renderBufferDirect(oe,Y,ae,$,A,Te),A.onAfterRender(v,Y,oe,ae,$,Te)}function os(A,Y,oe){Y.isScene!==!0&&(Y=j);let ae=be.get(A),$=p.state.lights,Te=p.state.shadowsArray,Le=$.state.version,Fe=Ee.getParameters(A,$.state,Te,Y,oe),ke=Ee.getProgramCacheKey(Fe),Ke=ae.programs;ae.environment=A.isMeshStandardMaterial?Y.environment:null,ae.fog=Y.fog,ae.envMap=(A.isMeshStandardMaterial?W:S).get(A.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",et),Ke=new Map,ae.programs=Ke);let Ye=Ke.get(ke);if(Ye!==void 0){if(ae.currentProgram===Ye&&ae.lightsStateVersion===Le)return Ve(A,Fe),Ye}else Fe.uniforms=Ee.getUniforms(A),A.onBeforeCompile(Fe,v),Ye=Ee.acquireProgram(Fe,ke),Ke.set(ke,Ye),ae.uniforms=Fe.uniforms;let Ge=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=we.uniform),Ve(A,Fe),ae.needsLights=Lc(A),ae.lightsStateVersion=Le,ae.needsLights&&(Ge.ambientLightColor.value=$.state.ambient,Ge.lightProbe.value=$.state.probe,Ge.directionalLights.value=$.state.directional,Ge.directionalLightShadows.value=$.state.directionalShadow,Ge.spotLights.value=$.state.spot,Ge.spotLightShadows.value=$.state.spotShadow,Ge.rectAreaLights.value=$.state.rectArea,Ge.ltc_1.value=$.state.rectAreaLTC1,Ge.ltc_2.value=$.state.rectAreaLTC2,Ge.pointLights.value=$.state.point,Ge.pointLightShadows.value=$.state.pointShadow,Ge.hemisphereLights.value=$.state.hemi,Ge.directionalShadowMap.value=$.state.directionalShadowMap,Ge.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ge.spotShadowMap.value=$.state.spotShadowMap,Ge.spotLightMatrix.value=$.state.spotLightMatrix,Ge.spotLightMap.value=$.state.spotLightMap,Ge.pointShadowMap.value=$.state.pointShadowMap,Ge.pointShadowMatrix.value=$.state.pointShadowMatrix),ae.currentProgram=Ye,ae.uniformsList=null,Ye}function Ur(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=yr.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function Ve(A,Y){let oe=be.get(A);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function Ic(A,Y,oe,ae,$){Y.isScene!==!0&&(Y=j),I.resetTextureUnits();let Te=Y.fog,Le=ae.isMeshStandardMaterial?Y.environment:null,Fe=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ms,ke=(ae.isMeshStandardMaterial?W:S).get(ae.envMap||Le),Ke=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Ye=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ge=!!oe.morphAttributes.position,at=!!oe.morphAttributes.normal,$e=!!oe.morphAttributes.color,X=wi;ae.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(X=v.toneMapping);let J=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Z=J!==void 0?J.length:0,ve=be.get(ae),Ue=p.state.lights;if(ce===!0&&(de===!0||A!==x)){let sn=A===x&&ae.id===b;we.setState(ae,A,sn)}let ze=!1;ae.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Ue.state.version||ve.outputColorSpace!==Fe||$.isBatchedMesh&&ve.batching===!1||!$.isBatchedMesh&&ve.batching===!0||$.isBatchedMesh&&ve.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ve.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ve.instancing===!1||!$.isInstancedMesh&&ve.instancing===!0||$.isSkinnedMesh&&ve.skinning===!1||!$.isSkinnedMesh&&ve.skinning===!0||$.isInstancedMesh&&ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ve.instancingMorph===!1&&$.morphTexture!==null||ve.envMap!==ke||ae.fog===!0&&ve.fog!==Te||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==we.numPlanes||ve.numIntersection!==we.numIntersection)||ve.vertexAlphas!==Ke||ve.vertexTangents!==Ye||ve.morphTargets!==Ge||ve.morphNormals!==at||ve.morphColors!==$e||ve.toneMapping!==X||ve.morphTargetsCount!==Z)&&(ze=!0):(ze=!0,ve.__version=ae.version);let Dt=ve.currentProgram;ze===!0&&(Dt=os(ae,Y,$));let Gn=!1,_n=!1,Fr=!1,Et=Dt.getUniforms(),Rn=ve.uniforms;if(me.useProgram(Dt.program)&&(Gn=!0,_n=!0,Fr=!0),ae.id!==b&&(b=ae.id,_n=!0),Gn||x!==A){me.buffers.depth.getReversed()?(z.copy(A.projectionMatrix),Hd(z),Wd(z),Et.setValue(P,"projectionMatrix",z)):Et.setValue(P,"projectionMatrix",A.projectionMatrix),Et.setValue(P,"viewMatrix",A.matrixWorldInverse);let hn=Et.map.cameraPosition;hn!==void 0&&hn.setValue(P,B.setFromMatrixPosition(A.matrixWorld)),xe.logarithmicDepthBuffer&&Et.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Et.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,_n=!0,Fr=!0)}if($.isSkinnedMesh){Et.setOptional(P,$,"bindMatrix"),Et.setOptional(P,$,"bindMatrixInverse");let sn=$.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Et.setValue(P,"boneTexture",sn.boneTexture,I))}$.isBatchedMesh&&(Et.setOptional(P,$,"batchingTexture"),Et.setValue(P,"batchingTexture",$._matricesTexture,I),Et.setOptional(P,$,"batchingIdTexture"),Et.setValue(P,"batchingIdTexture",$._indirectTexture,I),Et.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&Et.setValue(P,"batchingColorTexture",$._colorsTexture,I));let In=oe.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Xe.update($,oe,Dt),(_n||ve.receiveShadow!==$.receiveShadow)&&(ve.receiveShadow=$.receiveShadow,Et.setValue(P,"receiveShadow",$.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Rn.envMap.value=ke,Rn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Y.environment!==null&&(Rn.envMapIntensity.value=Y.environmentIntensity),_n&&(Et.setValue(P,"toneMappingExposure",v.toneMappingExposure),ve.needsLights&&aa(Rn,Fr),Te&&ae.fog===!0&&Se.refreshFogUniforms(Rn,Te),Se.refreshMaterialUniforms(Rn,ae,O,K,p.state.transmissionRenderTarget[A.id]),yr.upload(P,Ur(ve),Rn,I)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(yr.upload(P,Ur(ve),Rn,I),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Et.setValue(P,"center",$.center),Et.setValue(P,"modelViewMatrix",$.modelViewMatrix),Et.setValue(P,"normalMatrix",$.normalMatrix),Et.setValue(P,"modelMatrix",$.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let sn=ae.uniformsGroups;for(let hn=0,Dc=sn.length;hn<Dc;hn++){let as=sn[hn];q.update(as,Dt),q.bind(as,Dt)}}return Dt}function aa(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function Lc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,Y,oe){be.get(A.texture).__webglTexture=Y,be.get(A.depthTexture).__webglTexture=oe;let ae=be.get(A);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,Y){let oe=be.get(A);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,oe=0){C=A,E=Y,R=oe;let ae=!0,$=null,Te=!1,Le=!1;if(A){let ke=be.get(A);if(ke.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(P.FRAMEBUFFER,null),ae=!1;else if(ke.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(ke.__hasExternalTextures)I.rebindTextures(A,be.get(A.texture).__webglTexture,be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(ke.__boundDepthTexture!==Ge){if(Ge!==null&&be.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let Ke=A.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Le=!0);let Ye=be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[Y])?$=Ye[Y][oe]:$=Ye[Y],Te=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?$=be.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?$=Ye[oe]:$=Ye,w.copy(A.viewport),L.copy(A.scissor),D=A.scissorTest}else w.copy(ee).multiplyScalar(O).floor(),L.copy(pe).multiplyScalar(O).floor(),D=ye;if(me.bindFramebuffer(P.FRAMEBUFFER,$)&&ae&&me.drawBuffers(A,$),me.viewport(w),me.scissor(L),me.setScissorTest(D),Te){let ke=be.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ke.__webglTexture,oe)}else if(Le){let ke=be.get(A.texture),Ke=Y||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.__webglTexture,oe||0,Ke)}b=-1},this.readRenderTargetPixels=function(A,Y,oe,ae,$,Te,Le){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){me.bindFramebuffer(P.FRAMEBUFFER,Fe);try{let ke=A.texture,Ke=ke.format,Ye=ke.type;if(!xe.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-ae&&oe>=0&&oe<=A.height-$&&P.readPixels(Y,oe,ae,$,je.convert(Ke),je.convert(Ye),Te)}finally{let ke=C!==null?be.get(C).__webglFramebuffer:null;me.bindFramebuffer(P.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,Y,oe,ae,$,Te,Le){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){let ke=A.texture,Ke=ke.format,Ye=ke.type;if(!xe.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=A.width-ae&&oe>=0&&oe<=A.height-$){me.bindFramebuffer(P.FRAMEBUFFER,Fe);let Ge=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.bufferData(P.PIXEL_PACK_BUFFER,Te.byteLength,P.STREAM_READ),P.readPixels(Y,oe,ae,$,je.convert(Ke),je.convert(Ye),0);let at=C!==null?be.get(C).__webglFramebuffer:null;me.bindFramebuffer(P.FRAMEBUFFER,at);let $e=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Gd(P,$e,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Te),P.deleteBuffer(Ge),P.deleteSync($e),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,Y=null,oe=0){A.isTexture!==!0&&(Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1]);let ae=Math.pow(2,-oe),$=Math.floor(A.image.width*ae),Te=Math.floor(A.image.height*ae),Le=Y!==null?Y.x:0,Fe=Y!==null?Y.y:0;I.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,oe,0,0,Le,Fe,$,Te),me.unbindTexture()};let la=P.createFramebuffer(),Nc=P.createFramebuffer();this.copyTextureToTexture=function(A,Y,oe=null,ae=null,$=0,Te=null){A.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,A=arguments[1],Y=arguments[2],Te=arguments[3]||0,oe=null),Te===null&&($!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=$,$=0):Te=0);let Le,Fe,ke,Ke,Ye,Ge,at,$e,X,J=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(oe!==null)Le=oe.max.x-oe.min.x,Fe=oe.max.y-oe.min.y,ke=oe.isBox3?oe.max.z-oe.min.z:1,Ke=oe.min.x,Ye=oe.min.y,Ge=oe.isBox3?oe.min.z:0;else{let In=Math.pow(2,-$);Le=Math.floor(J.width*In),Fe=Math.floor(J.height*In),A.isDataArrayTexture?ke=J.depth:A.isData3DTexture?ke=Math.floor(J.depth*In):ke=1,Ke=0,Ye=0,Ge=0}ae!==null?(at=ae.x,$e=ae.y,X=ae.z):(at=0,$e=0,X=0);let Z=je.convert(Y.format),ve=je.convert(Y.type),Ue;Y.isData3DTexture?(I.setTexture3D(Y,0),Ue=P.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(I.setTexture2DArray(Y,0),Ue=P.TEXTURE_2D_ARRAY):(I.setTexture2D(Y,0),Ue=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Y.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Y.unpackAlignment);let ze=P.getParameter(P.UNPACK_ROW_LENGTH),Dt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Gn=P.getParameter(P.UNPACK_SKIP_PIXELS),_n=P.getParameter(P.UNPACK_SKIP_ROWS),Fr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,J.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,J.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ke),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ge);let Et=A.isDataArrayTexture||A.isData3DTexture,Rn=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){let In=be.get(A),sn=be.get(Y),hn=be.get(In.__renderTarget),Dc=be.get(sn.__renderTarget);me.bindFramebuffer(P.READ_FRAMEBUFFER,hn.__webglFramebuffer),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dc.__webglFramebuffer);for(let as=0;as<ke;as++)Et&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,be.get(A).__webglTexture,$,Ge+as),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,be.get(Y).__webglTexture,Te,X+as)),P.blitFramebuffer(Ke,Ye,Le,Fe,at,$e,Le,Fe,P.DEPTH_BUFFER_BIT,P.NEAREST);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||be.has(A)){let In=be.get(A),sn=be.get(Y);me.bindFramebuffer(P.READ_FRAMEBUFFER,la),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,Nc);for(let hn=0;hn<ke;hn++)Et?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,In.__webglTexture,$,Ge+hn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,In.__webglTexture,$),Rn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,sn.__webglTexture,Te,X+hn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,sn.__webglTexture,Te),$!==0?P.blitFramebuffer(Ke,Ye,Le,Fe,at,$e,Le,Fe,P.COLOR_BUFFER_BIT,P.NEAREST):Rn?P.copyTexSubImage3D(Ue,Te,at,$e,X+hn,Ke,Ye,Le,Fe):P.copyTexSubImage2D(Ue,Te,at,$e,Ke,Ye,Le,Fe);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Rn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ue,Te,at,$e,X,Le,Fe,ke,Z,ve,J.data):Y.isCompressedArrayTexture?P.compressedTexSubImage3D(Ue,Te,at,$e,X,Le,Fe,ke,Z,J.data):P.texSubImage3D(Ue,Te,at,$e,X,Le,Fe,ke,Z,ve,J):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Te,at,$e,Le,Fe,Z,ve,J.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Te,at,$e,J.width,J.height,Z,J.data):P.texSubImage2D(P.TEXTURE_2D,Te,at,$e,Le,Fe,Z,ve,J);P.pixelStorei(P.UNPACK_ROW_LENGTH,ze),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gn),P.pixelStorei(P.UNPACK_SKIP_ROWS,_n),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fr),Te===0&&Y.generateMipmaps&&P.generateMipmap(Ue),me.unbindTexture()},this.copyTextureToTexture3D=function(A,Y,oe=null,ae=null,$=0){return A.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,A=arguments[2],Y=arguments[3],$=arguments[4]||0),Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,Y,oe,ae,$)},this.initRenderTarget=function(A){be.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,me.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Tn=Math.PI,nt=Math.sin,bt=Math.cos,br=i=>Math.max(0,Math.min(1,i)),Qi=i=>br(i)**2*(3-2*br(i)),gt=(i,e,t)=>Qi((i-e)/(t-e)),qo=(i,e)=>i.clone().add(new U(0,e,0)),wu=new Image,Us=[];wu.onload=()=>{for(let[i,e,t,n]of[[6,10,603,585],[636,2,611,592],[1,608,615,610],[640,604,600,592]]){let s=document.createElement("canvas");s.width=t+16,s.height=n+16;let r=s.getContext("2d");r.drawImage(wu,i,e,t,n,8,8,t,n);let o=r.getImageData(8,8,t,n),a=o.data;for(let l=0;l<n;l++)for(let c=0;c<t;c++){let h=(l*t+c)*4,u=Math.max(a[h],a[h+1],a[h+2]),f=Qi(Math.min(c,l,t-1-c,n-1-l)/24);if(u<9||!f){a[h+3]=0;continue}for(let d=0;d<3;d++)a[h+d]=255*a[h+d]/u;a[h+3]=f*u*Qi((u-8)/19)}r.putImageData(o,8,8),Us.push(s)}};wu.src="fx.png";var Ei=document.createElement("canvas"),We=Ei.getContext("2d");Ei.style.cssText="pointer-events:none;position:absolute;inset:0;width:100%;height:100%;display:none";document.body.insertBefore(Ei,document.querySelector("header"));function Ko(){Ei.style.display="none",Ei._on=0}var{sqrt:Xo,pow:xv,abs:Tp,max:Tu,min:vv,floor:Ji,PI:yv}=Math,pn=2*yv,Ai=i=>i-Ji(i),pt=i=>Ai(nt(2.326+i*76.81)*7941.319),Mv={p:["#ff4a13","#ffcf4f"],n:["#008cff","#6affff"],b:["#4371ff","#a0edff"],r:["#e03b12","#ffac42"],q:["#a432ff","#ff89ec"],k:["#ffac24","#fff5a1"]},Sr=new Map;function bv(i){if(Sr.has(i))return Sr.get(i);let e=document.createElement("canvas"),t=128;e.width=e.height=t;let n=e.getContext("2d"),s=n.createImageData(t,t),r=s.data,o=Array.from({length:4096},(h,u)=>pt(u+i.length*9)),a=(h,u)=>o[Ji(h)+64*Ji(u)&4095];function l(h,u){let f=Qi(Ai(h)),d=Qi(Ai(u));return(a(h,u)*(1-f)+a(h+1,u)*f)*(1-d)+(a(h,u+1)*(1-f)+a(h+1,u+1)*f)*d}let c=i==="ash"?[96,80,82]:i==="steam"?[179,217,238]:i==="magic"?[144,86,206]:[193,165,133];for(let h=0;h<t;h++)for(let u=0;u<t;u++){let f=(h*t+u)*4,d=Math.hypot(u-64,h-64)/63,g=0;for(let p=0;p<5;p++){let y=.042*2**p;g+=l(u*y+23,h*y+19)*.54*.52**p}let _=Qi((.84-d+(.55-g)*.67)*1.8)*Qi((1-d)*5)*Qi((g-.12)*1.75),m=.37+g*.89+.29*(1-h/t);for(let p=0;p<3;p++)r[f+p]=c[p]*m;r[f+3]=255*_}return n.putImageData(s,0,0),Sr.set(i,e),e}function Sv(i){if(Sr.has(i))return Sr.get(i);let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),n=t.createRadialGradient(48,48,0,48,48,48);for(let[s,r]of[[0,"ff"],[.11,"ca"],[.3,"59"],[.64,"16"],[1,"00"]])n.addColorStop(s,i+r);return t.fillStyle=n,t.fillRect(0,0,96,96),Sr.set(i,e),e}var Ep=(i,e,t)=>{let n=innerWidth,s=innerHeight,r=ECFX.ovRes();(Ei.width!==Ji(n*r)||Ei.height!==Ji(s*r))&&(Ei.width=n*r,Ei.height=s*r),Ei._on=ECFX.ovDom()?0:1,Ei.style.display=Ei._on?"none":"block",We.setTransform(r,0,0,r,0,0),We.clearRect(0,0,n,s),We.lineCap="round",We.lineJoin="round";let o=s*i.projectionMatrix.elements[5]*.5/Tu(.1,-e.clone().applyMatrix4(i.matrixWorldInverse).z),a=x=>{let w=x.clone().project(i);return[(w.x+1)*n/2,(1-w.y)*s/2]},[l,c]=a(e),[h,u]=Mv[t],f=x=>{let[w,L]=a(x);return[(w-l)/o,(L-c)/o]},d=(x,w,L)=>f(e.clone().add(new U(x,w,L)));We.save(),We.translate(l,c),We.scale(o,o);let g=(x,w="lighter")=>{We.globalAlpha=br(x),We.globalCompositeOperation=w};function _(x,w,L,D,N,H=0,k=1,K){!x||N<.003||D<=0||(We.save(),g(N,K),We.translate(w,L),We.rotate(H),We.drawImage(x,-D/2,-D*k/2,D,D*k),We.restore())}let m=(x,w,L,D,N=1,H=1)=>_(Sv(D),x,w,L,N,0,H);function p(x,w,L,D=1,N){if(!(D<.004||x.length<2)){g(D,N),We.strokeStyle=w,We.lineWidth=Tu(.59/o,L),We.beginPath();for(let H of x)We.lineTo(...H);We.stroke()}}function y(x,w,L,D="source-over"){if(!(L<.003)){g(L,D),We.fillStyle=w,We.beginPath();for(let N of x)We.lineTo(...N);We.closePath(),We.fill()}}function M(x,w,L,D){p(x,w,L*5,D*.12),p(x,w,L*2,D*.39),p(x,w,L,D*.92),p(x,"#fffbef",L*.3,D*.92)}function v(x,w,L=h,D=.026,N=.014,H=0,k=0,K=0,O=pn){let Q=[];for(let re=0;re<=72;re++){let ee=K+O*re/72,pe=x*(1+H*(nt(13*ee+k)+.46*bt(23*ee-k)));Q.push(d(pe*bt(ee),D,pe*nt(ee)))}M(Q,L,N,w)}function T(x,w,L,D,N=u,H=0){D<.006||(m(x,w,5*L,N,.48*D),We.save(),We.translate(x,w),We.rotate(H),y([[0,-L*1.48],[L*.15,-L*.14],[L,0],[L*.15,L*.14],[0,L*1.48],[-L*.15,L*.14],[-L,0],[-L*.15,-L*.14]],"#fffde8",D,"lighter"),We.restore())}function E(x,w,L,D,N,H,k=1,K=.66){for(let O=0;O<N;O++){let Q=(L-pt(O+15)*.17)/(.69+.38*pt(O+1));if(Q<=0||Q>=1)continue;let re=pn*pt(O+33),ee=D*(.22+.89*pt(O))*Xo(Q),pe=x+ee*bt(re)+.095*nt(Q*5+O)*Q,ye=w+ee*.29*nt(re)-K*Q*(.38+.84*pt(O+29)),G=D*(.25+.68*pt(O+8))*(.35+1.49*Xo(Q));_(bv(H),pe,ye,G,k*gt(Q,0,.16)*(1-gt(Q,.19,1)),re+Q*(pt(O+7)-.5)*2,.82,"source-over")}}function R(x,w,L,D,N,H,k=.32){We.save(),We.translate(x,w),We.rotate(D),y([[0,-L],[L*k,.31*L],[0,L],[-L*k,.18*L]],N,H),y([[0,-L],[L*k,.31*L],[0,L]],"#fff9de",H*.67),p([[0,-L],[-L*k,L*.18]],u,.005,H*.9),We.restore()}function C(x,w,L,D,N,H,k=0){for(let K=0;K<D;K++){let O=(L-.115*pt(K+77))/(.48+.6*pt(71+K));if(O<0||O>1)continue;let Q=pt(K+4)*pn,re=N*(.33+.89*pt(K+180)),ee=bt(Q)*re*1.34+k,pe=nt(Q)*re*.91-re*.83,ye=x+ee*O,G=w+pe*O+N*1.48*O*O,ce=1-gt(O,.35,1),de=.009+.022*pt(K+931),z=K%4?u:"#fffbe4";if(!(G>.16))if(H==="stone"||H==="ice")R(ye,G,2.4*de,10*O+K,H==="stone"?"#493133":h,ce,H==="stone"?.8:.35);else if(H==="stars")T(ye,G,de*1.31,ce,u,K+O);else if(H==="drops")We.save(),We.translate(ye,G),We.rotate(Math.atan2(pe+N*2.96*O,ee)),g(.92*ce,"source-over"),We.fillStyle="#269dea",We.beginPath(),We.ellipse(0,0,de*1.65,de*.83,0,0,pn),We.fill(),p([[-de*.77,-de*.29],[de*.54,-de*.28]],"#c9ffff",de*.5,ce),We.restore();else{let te=.012+pt(K+16)*.052;p([[ye-ee*te,G-(pe+N*2.96*O)*te],[ye,G]],h,de*.68,ce),p([[ye-ee*te*.54,G-(pe+N*2.96*O)*te*.54],[ye,G]],z,de*.31,ce),K%3===0&&m(ye,G,de*6,h,ce)}}}function b(x,w,L,D,N){let H=[x];for(let k=1;k<17;k++){let K=k/17,O=pt(L+k)-.5,Q=x[0]+(w[0]-x[0])*K+D*O,re=x[1]+(w[1]-x[1])*K+D*(pt(L+k*3)-.5)*.49;H.push([Q,re]),k%5===1&&M([[Q,re],[Q+.21*O,re+.11],[Q+.48*O,re+.16],[Q+.61*O,re+.32]],u,.009,N*.8)}H.push(w),M(H,h,.032,N)}return{unit:o,screen:f,xyz:d,glow:m,tile:_,line:p,poly:y,energy:M,ring:v,star:T,cloud:E,shard:R,spray:C,bolt:b,color:h,light:u,end:()=>We.restore()}};function Ap({t:i,v:e,att:t,target:n,camera:s,point:r,dt:o,wind:a,now:l,debris:c}){let h=Ep(s,n,i),{screen:u,xyz:f,glow:d,tile:g,line:_,poly:m,energy:p,ring:y,star:M,cloud:v,shard:T,spray:E,bolt:R,color:C,light:b}=h,[x,w]=u(qo(n,.62)),[L,D]=u(r),[N,H]=u(qo(t.position,.79)),k=N<0?1:-1,K=br(o/1130),O=l/1e3,Q=o>=0,re=1-gt(K,.21,.86),ee=Q?1-gt(K,.02,.25):0,pe=a*(1-gt(K,.05,.38)),ye=gt(o,-270,0),G=Xo(K),ce=Q?re:0;o>0&&v(0,-.09,K,i==="r"?1.48:1.14,i==="r"?30:16,i==="r"?"ash":i==="n"||i==="b"?"steam":i==="q"?"magic":"dust",i==="r"?.98:.61,i==="r"?1.48:.81);function de(B,F,j,V,ie,P,_e=C){let he=[],xe=[];for(let me=0;me<=36;me++){let Ce=me/36,be=V-ie*Ce;he.push([B+j*bt(be),F+j*nt(be)]);let I=j*(1-.14*nt(Tn*Ce));xe.push([B+I*bt(be),F+I*nt(be)])}m(he.concat(xe.reverse()),_e,.67*P,"lighter"),p(he,_e,.013,P),M(...he[0],.069,P,_e)}function z(B,F,j){y(B,F,j),y(B*.91,.61*F,j);for(let V=0;V<12;V++){let ie=V*Tn/6+O*.59,P=_e=>f(B*_e*nt(ie),.031,B*_e*bt(ie));_([P(.67),P(.9)],j,.013,F),V%3===0&&M(...P(1),.056,F)}}function te(B,F){let j=br(B),V=gt(j,0,.065)*(1-gt(j,.35,.91));if(V<=0)return;let ie=F*(.17+1.07*Xo(j)),P=[],_e=[];for(let he=0;he<=152;he++){let xe=he*pn/152,me=xv(.5+.5*nt(8*xe+j*3.6+.92*nt(3*xe)),2.65),Ce=ie*(1+.043*bt(13*xe)+.06*nt(5*xe+j)),be=F*4*j*(1-j)*(.18+.048*nt(13*xe)+(.38+.16*nt(5*xe))*me+.027*bt(xe*27)),I=f(Ce*bt(xe),be,Ce*nt(xe));if(P.push(I),_e.push(f(.61*Ce*bt(xe),.025,.61*Ce*nt(xe))),he%2===0){let S=.01+.034*pt(he+21);d(...I,.103,b,.52*V),_([I,[I[0]+S,I[1]-.009]],"#edffff",S,.82*V);let W=(.074+.27*me+.081*pt(he))*nt(j*Tn),se=(.046+.12*pt(he))*bt(xe)*j;_([[I[0]+se,I[1]-W],[I[0]+se*1.16,I[1]-W-.016]],"#c7fcff",S*.66,V)}he>0&&(m([_e[he-1],_e[he],I,P[he-1]],me>.42?"#45ceff":"#017bcc",.54*V),he%5===0&&_([_e[he],I],"#50eaff",.013,.38*V))}p(P,"#45dbff",.012,.78*V),y(1.15*ie,V,"#60eaff",.04,.018,.019,j*4)}if(i==="p"){let B=e===1?-1.65:.26;if(d(L,D,.88,C,pe),g(Us[3],L,D,.66,.72*pe,O*2),e===0){let F=gt(o,-205,196);de(x-.25*k,w,.71,k>0?-1.64+F*3.69:4.79-F*3.69,k*1.89,pe),g(Us[0],x,w,1.83,pe*ye,k*(.92-F*1.68))}else if(e===1){for(let F=0;F<11;F++){let j=Ai(F*.33+O*1.73);g(Us[3],x+(pt(F)-.5)*.69,-j*1.51*ye,.76,.64*pe*ye*(1-j),B+F,.59)}de(x+.58*k,w,.68,k>0?2.1+2.85*ye:1.05-2.85*ye,k*1.53,pe)}else for(let F=0;F<2;F++){let V=gt(o,-505+F*280,-268+F*280)*(1-gt(o,-272+F*280,42+F*280));g(Us[0],x,w,1.61,V,(F?1:-1)*1.09),p([[x-.56,w+(F?-.49:.49)],[x+.56,w+(F?.49:-.49)]],C,.033,V)}Q&&(E(x,w,K,85,1.45,"embers",k*.59),y(.18+G*1.27,ce,C,.023,.014,.055,K*4))}else if(i==="n"){let B=gt(o,-485,0);if(e===0){let[F,j]=u(qo(t.position,.12));for(let V=0;V<5;V++){let ie=gt(o,-485+V*39,29+V*19),P=Array.from({length:31},(xe,me)=>{let Ce=me/30*ie,be=.051*nt(Ce*9+O*8+V*.8);return[F+(x-F)*Ce+k*(.18+.12*nt(Ce*Tn)),j*(1-Ce)+w*Ce-.07*V-.38*nt(Tn*Ce*Ce)+be]});p(P,V%2?b:C,.013+.004*V,pe*ie*.8);let[_e,he]=P.at(-1);d(_e,he,.22,b,pe*ie);for(let xe=0;xe<12;xe++){let me=Ai(O*1.48+xe*.143+V*.31),Ce=P[Ji(me*30)],be=ie*pe*nt(Tn*me),I=.18*pt(xe+V*17)*nt(me*Tn);_([[Ce[0],Ce[1]-I],[Ce[0]+.03*k,Ce[1]-I-.018]],b,.019,be)}}}else if(e===1)for(let F=0;F<3;F++){let j=[];for(let V=0;V<44;V++){let ie=V/43,P=ie*5.6+O*5+F*pn/3,_e=.33+.42*ie;j.push(f(bt(P)*_e,1.54*ie*B,_e*nt(P)))}p(j,F===1?b:C,.029,pe)}else if(z(.76*B,pe,b),o>-117&&o<303)for(let F of[-1,1])R([x+F*.72,w-2.27],[x+F*.23,w],Ji(O*16)+F*49,.44,pe);if(Q){te(K*1.26,e===1?1.24:1.02),e===2&&te((K-.18)*1.34,.71),E(0,-.12,K,161,1.88,"drops",e===0?k*.46:0);for(let F=0;F<3;F++)y((1.85-F*.29)*G,re*.84,b,.027,.011,.012,5*K)}}else if(i==="r"){if(e===0)for(let B=0;B<9;B++){let F=.11*B-.36;_([[N-k*(.31+pt(B)*a),H+F],[N-.14*k,H+F]],b,.01+.019*pt(B),pe*.85)}else if(e===1)for(let B of[-1,1])de(N,H,.71,.37+Tn*ye+B*.19,1.6,pe,b);else for(let B=0;B<3;B++){let F=gt(o,-632+B*222,-432+B*222);g(Us[3],x,w+(B-1)*.26,.9,F*(1-gt(o,-427+B*222,-250+B*222)),B)}if(Q){for(let B=0;B<10;B++){let F=B*pn/10,j=(.89+.91*pt(B))*gt(K,0,.25),V=[];for(let ie=0;ie<8;ie++){let P=j*ie/7,_e=F+(pt(B*29+ie)-.5)*.26;V.push(f(P*nt(_e),.014,P*bt(_e)))}if(_(V,"#25151c",.045,re,"source-over"),p(V,C,.019,re),e===1&&B%2===1){let ie=nt(Tn*br(K*1.57))*(.53+pt(B)),P=f(.58*nt(F),0,.58*bt(F));T(P[0],P[1]-ie*.44,ie*.53,-.29*nt(F),"#5b3941",re,.32)}}for(let B=0;B<(e===2?3:1);B++)y(1.92*Xo(Tu(0,K-B*.106)),re,b,.048,.022,.025,K);E(x,-.16,K,47,1.43,"stone",k*.36),E(x,w,K,69,1.55,"embers",k*.57),v(0,-.06,K*.98,1.14,14,"dust",.78,.43),v(.24*k,-.19,(K-.12)*1.07,.94,15,"ash",.95*(1-gt(K,.73,1)),1.52),v(.25*k,-.05,(K-.23)*1.2,.87,12,"dust",.91*(1-gt(K,.79,1)),.87)}}else if(i==="b"){if(z(.83*a,pe,C),e===0){if(d(x,w-1.51,1.44,C,pe),o>-250&&o<397)for(let B=-1;B<=1;B++){let F=gt(o,-251+Tp(B)*81,-35);R([x+B*.75,w-2.85],[x+B*.13,w-2.85+2.87*F],Ji(O*18)+B*33,.5,pe)}}else if(e===1)for(let B=-2;B<=2;B++){let F=(.14+.52*(1-ye))*B,j=[[L,D],[(x+L)/2+F*.37,(D+w)/2+F],[L+(x-L)*ye,D+(w-D)*ye]];p(j,["#984fff","#3a96ff","#54fff7","#d4ff9c","#ffbdf4"][B+2],.021,pe)}else for(let B=0;B<9;B++){let F=B*pn/9,j=(.39+pt(B)*.58)*gt(o,-471+B*17,64)*(1-gt(K,.19,.49)),V=f(.51*bt(F),j*.76,.51*nt(F));T(...V,j*.83,.31*bt(F),"#43b7ed",1-gt(K,.14,.47),.18),d(...V,.38,C,pe*.79)}Q&&(g(Us[1],x,w,1.46+K,ee*.69,K),E(x,w,K,55,1.45,"ice"),y(1.74*G,re,b))}else if(i==="q"){if(e===0){for(let B=0;B<3;B++){let F=O*6+pn*B/3,j=1.01-.76*ye+.65*K;de(x,w,j,F,2.89,pe,B%2?C:b)}wv(x,w,.41*pe,h)}else if(e===1)for(let B=-3;B<=3;B++){let F=gt(o,-620+pt(B)*317,Tp(B)*29),j=x+(B*.45+.32)*(1-F),V=w-(1-F)*2.6;p([[j+.097*B,V-.81],[j,V]],B%2?b:C,.034,pe*F),M(j,V,.14,pe,b,O)}else for(let B=0;B<10;B++){let F=pn*B/10+O*.58,j=(.69+G*.62)*a,V=Array.from({length:25},(ie,P)=>{let _e=P/24,he=nt(Tn*_e)*j,xe=F+.32*bt(Tn*_e);return[x+bt(xe)*he,w+nt(xe)*he]});m(V,C,.29*pe,"lighter"),p(V,b,.012,pe)}Q&&(E(x,w,K,64,1.45,"stars"),y(1.54*G,ce,C),d(x,w,1.8,C,ee*.89))}else{let B=gt(o,-520,0);if(z(1.07*a,pe,b),e===0){let F=w-1.68+B*1.29;for(let j of[[[x,F-.95],[x,F+.76]],[[x-.44,F],[x+.44,F]]])p(j,C,.086,pe);d(x,F,1.49,C,pe,.25)}else if(e===1){let F=[];for(let j=0;j<=24;j++){let V=pn*j/24+O*.49,ie=.84-.53*ye+.45*K,P=f(ie*nt(V),.37+(j%2?.64:0)+.55*(1-ye),ie*bt(V));F.push(P),j%2&&M(...P,.068,pe)}p(F,C,.033,pe)}else{for(let F=0;F<20;F++){let j=pn*F/20+O*.3,V=(F%2?.78:1.18)*a;p([[x+.24*bt(j),w+.24*nt(j)],[x+V*bt(j),w+V*nt(j)]],C,.025,pe)}M(x,w,.32,pe,b)}if(Q){for(let F=0;F<3;F++)y((1.1+F*.41)*G,re,b,.028,.023);E(x,w,K,46,1.36,"stars"),E(x,w,K,71,1.48,"embers")}}if(c)for(let B of c.contacts){let F=((o-88)*.001-B.at)/.38;if(F<=0||F>=1)continue;let[j,V]=f(B.x,.014,B.z);v(j,V,F,.13+B.size*.78,4,i==="n"?"steam":"dust",.72,.21),F<.32&&d(j,V,.14+B.size*.36,b,(1-F/.32)*.81,.29)}Q&&(d(x,w,1.84,C,ee*.89),d(x,w,.66,"#fffbe4",ee),d(x,w,2.49,b,ee*.67,.047)),h.end()}function wv(i,e,t,n){t<.003||(We.save(),We.globalCompositeOperation="source-over",We.globalAlpha=.92,We.fillStyle="#210b38",We.beginPath(),We.arc(i,e,t,0,pn),We.fill(),We.restore(),n.glow(i,e,t*1.5,"#aa33ff",.57))}function Yo({g:i,camera:e,v:t,u:n,state:s,elapsed:r}){let o=i.rig.t,a=gt(n,0,.14)*(1-gt(n,.79,1));if(a<.01){Ko();return}let l=i.position.clone();l.y=0;let c=Ep(e,l,o),{glow:h,screen:u,xyz:f,ring:d,cloud:g,star:_,shard:m,energy:p,line:y,color:M,light:v}=c,T=s.trail??=[];for((!T.length||r-T.at(-1).when>33)&&T.push({when:r,p:i.position.clone()});T.length>0&&r-T[0].when>560;)T.shift();let[E,R]=u(i.position),C=r/1e3;if(o==="p"||o==="r"){for(let{p:b,when:x}of T){let w=(r-x)/560,[L,D]=u(b);if(o==="p"){let N=nt(x*.049)*(t===2?.32:.24);h(L+N,D-w*.35,.15,M,a*(1-w)),y([[L+N,D-w*.35],[L+N+.012,D-w*.35-.053]],v,.022,a*(1-w))}else g(L,D,w,.41,2,"dust",a*.69,.24)}o==="r"&&d(.33+.22*Ai(C*(3+t)),.68*a*(1-Ai(C*(3+t))),M)}else if(o==="n"){for(let x of[-1,1]){let w=T.map(({p:L,when:D})=>{let[N,H]=u(qo(L,.21));return[N+x*.127,H+.039*nt(D*.03)]});p(w,M,.021,a*.78)}let b=Ai(C*(2.5+.6*t));if(i.position.y<.14){d(.22+.39*b,a*(1-b),v,.04,.014,.045);for(let x=0;x<12;x++)h(.55*b*bt(x*2.4),-.35*nt(b*Tn)*pt(x)+.17*nt(x*2.4),.076,v,a)}}else if(o==="b"){let b=Ai(C*2.4);d(.29+.24*b,a*(1-b),M);for(let x=0;x<6;x++){let w=C*(t===1?-3:3+t)+x*pn/6;m(...f(.43*nt(w),.42+.21*nt(w*2),.43*bt(w)),.074,.17,M,a)}}else if(o==="q")for(let{p:b,when:x}of T){let w=(r-x)/560,[L,D]=u(qo(b,.21));_(L+(.29+t*.064)*nt(x),D-w*.59,.069*(1-w),a,x%2?M:v,3*w)}else{d(.47,a*.81,M),d(.51,a*.54,v);for(let b=0;b<8;b++){let x=C*(t+1)+b*Tn/4;_(...f(.49*nt(x),.054,.49*bt(x)),b%2?.034:.069,a,v)}}c.end()}var gc={p:["March & salute","High march","Quickstep"],n:["Measured trot","Canter","High prance"],b:["Diagonal stride","Pilgrim\u2019s bow","Pilgrim\u2019s rush"],r:["Fortress march","Piston stomp","Tower patrol"],q:["Court walk","Royal wave","Queen\u2019s stride"],k:["Royal procession","Crown salute","Sovereign stride"]},Au={p:["Ember slash","Flame pillar","Crossfire"],n:["Tidal charge","Whirlpool","Thunder surf"],b:["Stormcall","Prism beam","Frost spires"],r:["Fault line","Seismic slam","Aftershock"],q:["Gravity well","Starfall","Astral bloom"],k:["Royal judgment","Crown crush","Solar decree"]},Eu=new Map;function Cu(i,e,t=!1){let n=[i,!!e,!!t].join("/");Eu.has(n)||Eu.set(n,{left:[],last:-1});let s=Eu.get(n);s.left.length||(s.left=[0,1,2]);let r=s.left.filter(o=>o!==s.last);return s.last=r[Math.floor(Math.random()*r.length)],s.left.splice(s.left.indexOf(s.last),1),s.last}var Cp=(i,e,t,n)=>!!(i||e||t==="n"&&n.obstacle);var{sin:es,cos:Zn,PI:Bs}=Math,Tv=new Ss(1,18,13),Ev=new Ss(1,10,7),Av=new si(1,1,1),Cv=new bo(1,1,1,28),Pv=new Ao(1),Pu=new Map,Os=(i,e)=>(Pu.has(i)||Pu.set(i,e()),Pu.get(i)),wr=(i,e=.34,t=.29,n=0)=>new ws({color:i,metalness:e,roughness:t,emissive:n,emissiveIntensity:.43}),ts=wr(1576730),Iu=wr(9527351,.5),Ru=wr(5255994),Rv=wr(16771786,.2),Iv=[wr(5567743,.14,.16,122367),wr(16734e3,.14,.16,16723968)];function Xt(i,e=0,t=0,n=0){let s=new qt;return s.position.set(e,t,n),i.add(s),s}function Qn(i,e,t,n=0,s=0,r=0,o=1,a=1,l=1){let c=new Lt(e,t);return c.position.set(n,s,r),c.scale.set(o,a,l),i.add(c),c.castShadow=c.receiveShadow=!0,c}var _t=(i,e,t,n,s,r,o=r,a=r)=>Qn(i,r<=.074?Ev:Tv,e,t,n,s,r,o,a),Fs=(i,e,t,n,s,r,o,a)=>Qn(i,Av,e,t,n,s,r,o,a),an=(i,e,t,n,s)=>Qn(i,Cv,e,0,t,0,n,s,n),Tr=(i,e,t,n,s,r,o=r,a=r)=>Qn(i,Pv,e,t,n,s,r,o,a);function ji(i,e,t,n=32){return Qn(i,Os(JSON.stringify(t)+n,()=>new Mi(t.map(s=>new Me(...s)),n)),e)}function Pp(i,e,t,n){let s=Os("wire"+JSON.stringify(t)+n,()=>new Po(new fr(t.map(r=>new U(...r))),12,n,6,!1));return Qn(i,s,e)}function _c(i,e,t,n=18){return Qn(i,Os("loft"+JSON.stringify(t)+n,()=>{let s=[],r=[];t.forEach(([a,l,c,h,u=0],f)=>{for(let d=0;d<n;d++){let g=2*Bs*d/n;if(s.push(c*es(g),a-h*es(u)*Zn(g),l+h*Zn(u)*Zn(g)),f){let _=(f-1)*n+d,m=(f-1)*n+(d+1)%n;r.push(_,m,_+n,_+n,m,m+n)}}});let o=new Ct;return o.setAttribute("position",new it(s,3)),o.setIndex(r),o.computeVertexNormals(),o}),e)}function Lv(i,e,t,n,s){_c(i,e,[[-.045,0,.197,.22],[.045,-.018,.199,.229],[.123,-.063,.164,.18],[.235,-.106,.131,.138],[.36,-.111,.12,.143],[.47,-.083,.126,.16],[.558,-.02,.13,.155],[.619,.043,.107,.113],[.642,.052,.025,.025]]);let r=Xt(i,0,.505,.058);r.rotation.x=2.12,_c(r,e,[[-.154,0,.035,.055],[-.106,0,.127,.133],[-.012,.013,.153,.16],[.079,.026,.123,.127],[.167,.029,.089,.095],[.245,.018,.103,.094],[.31,.016,.099,.093],[.342,.014,.075,.067],[.356,.013,.005,.004]]),ji(r,t,[[.095,.202],[.109,.207],[.111,.232],[.096,.24]]).position.z=.019;let o=_c(i,t,[[.027,-.226,.042,.04],[.166,-.232,.072,.067],[.316,-.253,.072,.066],[.466,-.234,.064,.078],[.58,-.144,.057,.08],[.648,-.048,.014,.036]],10);for(let a=0;a<6;a++){let l=.102+a*.079,c=-.266-.041*es(a*.76)+.006*a,h=_t(i,a%2?t:Iu,0,l,c,.057,.085,.048);h.rotation.x=.45}for(let a of[-1,1]){_t(i,e,a*.107,.463,.04,.056,.116,.113);let l=Xt(i,.085*a,.606,.005);l.rotation.x=-.23,l.rotation.z=-a*.14,_c(l,e,[[0,0,.037,.067],[.081,.001,.033,.045],[.166,.014,.002,.002]],10),_t(l,t,0,.069,.035,.018,.062,.013),_t(i,ts,.135*a,.521,.145,.021,.036,.047),_t(i,s,.15*a,.525,.15,.014,.022,.027),_t(r,ts,.086*a,.298,-.017,.016,.031,.019),Pp(i,t,[[a*.118,.59,.06],[a*.156,.49,.053],[a*.16,.403,.062],[a*.111,.326,.245]],.012),_t(i,t,a*.159,.43,.052,.023)}return Pp(i,t,[[-.115,.579,.071],[0,.603,.161],[.115,.579,.071]],.016),Tr(i,n,0,.587,.185,.034,.056,.024),o}function Nv(){return Os("mitre",()=>{let i=new Mi([[0,0],[.175,.014],[.216,.09],[.226,.157],[.214,.224],[.187,.284],[.1,.413],[.054,.496],[.022,.523],[0,.535]].map(l=>new Me(...l)),44).toNonIndexed(),e=[],t=[],n=i.attributes.position,s=i.attributes.normal,r=(l,c)=>{let h=[];for(let u=0;u<l.length;u++){let f=l[u],d=l[(u+1)%l.length],g=c(f),_=c(d);g>=0&&h.push(f),g>=0!=_>=0&&h.push(f.map((m,p)=>m+(d[p]-m)*g/(g-_)))}return h},o=l=>{for(let c=1;c+1<l.length;c++)for(let h of[l[0],l[c],l[c+1]])e.push(...h.slice(0,3)),t.push(...h.slice(3))};for(let l=0;l<n.count;l+=3){let c=[l,l+1,l+2].map(u=>[n.getX(u),n.getY(u),n.getZ(u),s.getX(u),s.getY(u),s.getZ(u)]);o(r(c,u=>.184-u[1]));let h=r(c,u=>u[1]-.184);for(let u of[-1,1])o(r(h,f=>u*(f[0]-.78*(f[1]-.238))-.042))}let a=new Ct;return a.setAttribute("position",new it(e,3)),a.setAttribute("normal",new it(t,3)),i.dispose(),a})}function Dv(i,e,t,n){ji(i,e,[[0,0],[.178,0],[.19,.055],[.194,.13],[.226,.187],[.25,.217],[0,.217]]),an(i,t,.128,.218,.038);let s=Os("diadem",()=>{let r=[],o=[];for(let c=0;c<70;c++){let h=c/70*Bs*2,u=Math.pow(.5+.5*Zn(7*h),2.35);for(let[f,d]of[[.216,.14],[.28,.227],[.284+.063*u,.265+.192*u],[.252+.063*u,.265+.192*u],[.218,.203],[.205,.143]])r.push(f*es(h),d,f*Zn(h));for(let f=0;f<5;f++){let d=c*6+f,g=(c+1)%70*6+f;o.push(d,g,d+1,d+1,g,g+1)}}let l=new Ct;return l.setAttribute("position",new it(r,3)),l.setIndex(o),l.computeVertexNormals(),l});Qn(i,s,t);for(let r=0;r<7;r++){let o=r*2*Bs/7;_t(i,Rv,.332*es(o),.461,.332*Zn(o),.041),Tr(i,n,.279*es(o),.249,.279*Zn(o),.031,.054,.031)}_t(i,n,0,.283,0,.165,.165,.165),_t(i,t,0,.473,0,.052)}function Uv(i,e,t,n,s,r){if(e==="n")return Lv(i,t,n,s,r);if(e==="p"){_t(i,t,0,.208,0,.238),_t(i,ts,0,.179,.134,.17,.071,.117);for(let o of[-1,1])_t(i,r,o*.063,.179,.242,.018,.036,.013);return}if(e==="r"){ji(i,t,[[.22,-.051],[.295,.04],[.344,.094],[.344,.189],[.243,.19],[.243,.074],[0,.074]]),an(i,n,.081,.343,.035),an(i,ts,.108,.242,.025);for(let o=0;o<6;o++){let a=(o+.5)*Bs/3,l=Xt(i,.276*es(a),.253,.276*Zn(a));l.rotation.y=a,Fs(l,t,0,0,0,.174,.171,.135),Fs(l,n,0,.078,0,.18,.024,.141)}}if(e==="b"&&(Qn(i,Nv(),t),an(i,n,.01,.202,.033),_t(i,t.color.r<.2?n:ts,0,.198,0,.174,.143,.172),_t(i,n,0,.546,0,.052),Tr(i,s,0,.102,.214,.038,.062,.023)),e==="q"&&Dv(i,t,n,s),e==="k"){ji(i,t,[[0,0],[.142,0],[.144,.046],[.242,.092],[.272,.177],[.262,.232],[.22,.26],[.132,.286],[.07,.311],[0,.314]]),an(i,n,.177,.279,.036),an(i,n,.29,.132,.043);let o=Xt(i,0,.3,0);o.rotation.x=-.41;let a=[[-.06,0],[.06,0],[.052,.162],[.209,.146],[.209,.274],[.052,.26],[.068,.397],[-.068,.397],[-.052,.26],[-.209,.274],[-.209,.146],[-.052,.162]],l=Os("cross",()=>{let c=new dr(a.map(h=>new Me(...h)));return c.closePath(),new Eo(c,{depth:.072,bevelSize:.009,bevelThickness:.009,bevelSegments:2})});Qn(o,l,n,0,0,-.036);for(let c of[-1,1])Tr(o,s,0,.21,c*.048,.055,.068,.026)}}function Rp(i,e,t,n,s,r){let o=Xt(i),a=Xt(o),l=Iv[t==="w"?0:1],c=e==="r",h={p:.616,r:.61,b:.738,n:.513,q:.835,k:.827}[e],u={p:.314,r:.368,n:.346,b:.313,q:.343,k:.352}[e],f=Xt(a);if(ji(f,n,[[0,0],[u-.032,0],[u,.034],[u,.083],[u-.014,.108],[u-.042,.127],[u-.073,.165],[u-.073,.179],[0,.179]]),an(f,s,.069,u+.004,.027),an(f,s,.161,u-.045,.025),c){ji(a,n,[[.315,.148],[.298,.208],[.254,.516],[.27,.587],[.301,.659],[0,.661]]);for(let m=0;m<8;m++){let p=m*Bs/4,y=Xt(a,.278*es(p),.348,.278*Zn(p));y.rotation.y=p,y.rotation.x=-.117;let M=!(m%4);if(Fs(y,ts,0,0,.006,M?.117:.039,M?.176:.109,.035),_t(y,ts,0,M?.085:.052,.006,M?.059:.019,.042,.019),M)for(let v=-1;v<=1;v++)Fs(y,s,v*.038,0,.024,.012,.195,.013)}an(a,s,.216,.307,.026)}else{let m=e==="n"?.172:e==="k"?.15:.119;ji(a,n,[[u-.064,.161],[u-.071,.19],[u-.118,.247],[m+.02,.364],[m,h-.124],[m+.022,h-.09],[.218,h-.072],[.235,h-.05],[.23,h-.023],[.178,h],[0,h+.01]]),an(a,s,h-.046,.239,.022),e!=="p"&&an(a,s,.208,u-.08,.019)}let d=Xt(a,0,h,0);Uv(d,e,n,s,r,l);let g=null;if("kqb".includes(e)){g=Xt(a,0,h-.092,-.078);let m=e==="k"?.237:.167,p=Os("mantle"+e,()=>{let y=[],M=[];for(let E=0;E<9;E++){let R=E/8;for(let C=0;C<=12;C++){let b=C/6-1;if(y.push(b*m*(.79+R*.45),-R*(h-.241-.047*Zn(3*Bs*b)),.082*b*b-.086-.196*R*R-.017*Zn(3*Bs*b)),E&&C){let x=E*13+C;M.push(x-14,x-13,x,x-14,x,x-1,x,x-13,x-14,x-1,x,x-14)}}}let v=new Ct;v.setAttribute("position",new it(y,3)),v.setIndex(M),v.computeVertexNormals();let T=v.attributes.normal;for(let E=0;E<T.count;E++)T.setXYZ(E,(E%13-6)*.07,.16,-.97);return v});Qn(g,p,r),Tr(a,s,0,h-.128,.165,.072,.089,.04),Tr(a,r,0,h-.12,.188,.041,.058,.033)}let _=[];for(let m of[-1,1]){let p,y,M,v;if(e!=="n"){let T=c?.49:h-.138;if(v=Xt(a,0,T,0),_t(v,Iu,m*(c?.27:.155),0,0,c?.129:.115,.068,.076),p=Xt(a,0,T,0),y=Xt(p,0,-.212,0),_t(p,Ru,0,-.112,0,.055,.135,.064),_t(p,n,0,0,0,.087,.079,.093),an(p,s,-.018,.091,.024),_t(y,Iu,0,-.062,0,.062,.124,.062),an(y,s,-.104,.077,.043),M=Xt(y,0,-.193,0),c){Fs(M,n,0,0,0,.165,.151,.178);for(let E=-1;E<=1;E++)Fs(M,s,0,.043*E,.092,.134,.019,.012)}else _t(M,n,0,0,0,.086,.092,.093);_t(M,s,-m*.066,.012,.039,.034,.047,.034)}for(let T of e==="n"?[1,-1]:[0]){let E=Xt(o,m*(c?.14:e==="n"?.111:.118),.38,T*.229),R=Xt(E,0,-.26,0),C=Xt(R,0,-.26,0);_t(E,Ru,0,-.123,0,.06,.16,.072),_t(R,s,0,0,0,.067,.07,.069),_t(R,n,0,-.119,0,.08,.147,.082),e==="n"?(an(C,s,.028,.083,.031),ji(C,ts,[[0,-.087],[.083,-.087],[.081,-.035],[.074,.019],[0,.019]])):(_t(C,n,0,-.008,.045,.103,.088,.143),_t(C,s,0,-.055,.044,.108,.033,.15),Fs(C,Ru,0,-.082,.041,.153,.028,.211),an(C,s,.046,.09,.026)),c&&(C.scale.x=1.16),_.push({side:m,pair:T,socket:v,arm:p,elbow:y,hand:M,hip:E,knee:R,ankle:C})}}return{root:o,body:a,head:d,limbs:_,mantle:g,t:e,seam:h}}var{sin:Kt,cos:Lu,PI:en,min:xc,max:$o,hypot:Ip}=Math,ks=i=>$o(0,xc(1,i)),Lp=i=>ks(i)**2*(3-2*ks(i)),En=(i,e,t)=>Lp((i-e)/(t-e)),vc={p:.75,n:.94,b:.922,r:.975,k:.967,q:.906},Nu={p:[[.436,211,.116,.056,.59,.09,.047],[.401,232,.149,.062,.37,.06,.052],[.455,180,.097,.045,.75,.18,.04]],n:[[.258,162,.103,.018,0,.05,.04],[.279,146,.092,.024,0,.13,.048],[.248,201,.154,.019,0,.015,.056]],b:[[.443,235,.091,.038,.32,.06,.036],[.401,248,.083,.04,.21,.11,.029],[.46,200,.11,.042,.49,.14,.044]],r:[[.39,245,.112,.066,.51,.12,.047],[.375,263,.161,.07,.42,.1,.06],[.425,204,.091,.054,.56,.18,.036]],q:[[.45,233,.103,.048,.32,.03,.042],[.425,246,.087,.04,.25,.02,.031],[.404,215,.131,.059,.4,.07,.046]],k:[[.411,274,.1,.051,.28,.04,.032],[.393,245,.117,.05,.25,.05,.043],[.455,215,.105,.043,.47,.12,.041]]};function Np(i,e,t,n,s,r){let o=e==="n"?t==="w"?-1.22:1.22:e==="k"?0:t==="w"?-.14:.14;i.rig={...Rp(i,e,t,n,s,r),rest:o},i.rig.root.scale.setScalar(vc[e]),On(i,null,0)}var Fv=new bn,Bv=new Sn;function Ov(i,e,t,n,s,r,o){let{hip:a,knee:l,ankle:c,pair:h}=i;if(a.visible=e>.002,a.scale.setScalar(e),!a.visible)return;let u=h?.087:.096;a.position.y=.004+(t+.062)*e;let f=t+.062-u-r,d=Ip(f,n),g=(h<0?-1:1)*Math.acos(ks(Ip(d,s)/.52));a.rotation.set(-Math.atan2(s,d)-g,0,Math.atan2(n,f),"ZXY"),l.rotation.x=2*g,c.quaternion.copy(a.quaternion).multiply(l.quaternion).invert(),c.quaternion.multiply(Fv.setFromEuler(Bv.set(o,0,0)))}function kv(i,e){let t=e?.083:i>0?.147:.065;return Math.max(0,t*Math.abs(Kt(i))-(e?.087:.096)*(1-Lu(i)))}function Dp(i,e,t=0){return e<1e-4?0:Math.ceil(e/(Nu[i][t][0]*vc[i]))+1}function yc(i,e,t=0){let n=Dp(i,e,t);return n*$o(158,Nu[i][t][1]-$o(0,n-5)*5)}function Du(i,e,t=0,n=!1){return 590+(i==="n"&&n?1020:yc(i,e,t))}function zv(i,e){return e<2?0:(i<1?.5*i*i:i>e-1?e-1-.5*(e-i)**2:i-.5)/(e-1)}function On(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0,c=0,h=null){let{body:u,root:f,head:d,limbs:g,rest:_,t:m,mantle:p}=i.rig,[,,y,M,v,T,E]=Nu[m][l],R=En(t,0,.86),C=e?Math.atan2(e.x,e.z)-_:0;f.rotation.y=_+Math.atan2(Kt(C),Lu(C))*R;let b=ks(n)*s,x=xc(s-1,Math.floor(b)),w=b-x,L=s?Lp(xc(b,s-b)):0,D=Kt(en*b),N=Kt(en*w)**2,H=s?Kt(en*En(w,0,.32))*L:0,k=Kt(en*b+.21*L),K=Lu(en*b-.29)*L,O=zv(b,s),Q=-M*k,re=.394-(m==="r"?.025:0)+E*N-.013*H-.082*a-c,ee=Q,pe=h?h(O):0;u.position.set(ee,.004+re*t,0),u.rotation.set(T*L-.06*a+.025*H,-.126*K,-Q*.78),d.rotation.set(-T*L*.58+.028*N+.094*a-.023*H,-u.rotation.y*.78,-u.rotation.z*.48),p&&p.rotation.set(.062*t+.24*L+.063*Kt(2*en*b-.64)*L,-.128*Kt(en*b-.41)*L,.061*k),m==="n"&&(d.rotation.x+=.098*Kt(2*en*b-.62)*L-.16*r,u.rotation.x-=.16*r),i.footfall=s?Math.floor(b):0;for(let ye of g){let{side:G,pair:ce,arm:de,elbow:z,hand:te,hip:B,socket:F}=ye,j=0,V=0,ie=0,P=0;if(s){let me=x%2===(G*(ce||1)>0?0:1),Ce=$o(0,x-1),be=xc(s-1,x+1),I=En(w,.066,.948),S=(me?Ce+(be-Ce)*I:x)/(s-1);if(j=(h?h.along(S)-h.along(O):S-O)*i.rig.length,h&&(P=h(S)-pe),me){let W=ks((w-.014)/.972);V=y*Kt(en*(W+.048*Kt(en*W)))**2,ie=(ce?.3:.41)*Kt(2*en*W)*Kt(en*W),V=$o(V,kv(ie,ce)+.038*N)}}if(o&&ce&&(j+=ce*.098*o,V+=o*(ce>0?.148:.096),ie+=.52*o),B.position.x=G*(m==="r"?.14:ce?.111:.118)+ee,Ov(ye,t,re,P-ee,j,V,ie),ce)continue;de.visible=F.visible=t>.002,de.scale.setScalar(t),F.scale.setScalar(t),de.position.x=G*(m==="r"?.36:.224)*t;let _e=G*K*v,he=.13,xe=.53+L*.19;m==="p"&&(_e+=G>0?1.37*r:.28*r,xe+=G>0?.59*r:0),m==="b"&&(_e+=.96*r,he+=.29*r,xe+=.24*r),m==="q"&&(_e+=.48*r,he+=.81*r),m==="r"&&(_e+=.73*r,xe+=.34*r),m==="k"&&(_e+=(G>0?1.53:.39)*r,he+=.24*r),de.rotation.set(-_e-.53*a,0,G*he),z.rotation.x=-xe-.87*a,te.rotation.z=-G*.086}return O}function Mc(i,e,t,n,s,r=0,o=0,a=0,l=null){let c=e.distanceTo(t),h=t.clone().sub(e).normalize(),u=i.rig.t;i.rig.length=c/vc[u];let f=On(i,h,s,n,Dp(u,c+(l?1.1:0),r),o,0,0,r,a,l);return i.position.lerpVectors(e,t,l?l.along(f):f),l&&i.position.addScaledVector({x:h.z,y:0,z:-h.x},l(f)*vc[u]),f}function Uu(i,e,t,n,s,r=0,o=1.25){let a=t.clone().sub(e).normalize(),l=ks((n-.17)/.61),c=4*l*(1-l),h=En(n,0,.114)*(1-En(n,.114,.17)),u=En(n,.78,.831)*(1-En(n,.831,1)),f=En(l,0,.24)*(1-En(l,.67,.987));On(i,a,s,0,0,h*.46,f,0,r,.125*(h+u)),i.position.lerpVectors(e,t,l),i.position.y=c*(o+[.08,.12,.18][r]);let{body:d,head:g,limbs:_}=i.rig;if(d.rotation.x+=c*(l-.5)*1.08-.17*h+.17*u,g.rotation.x+=.13*h+.135*u+c*(.13-.12*r),r===1&&(d.rotation.z+=.115*c),r===2)for(let m of _)m.knee.rotation.x+=m.pair*.23*f;i.footfall=n>=.78?1:0}function Er(i,e,t,n,s,r=!1,o=!1,a=0,l=null){let c=e==="n"&&o,h=t.distanceTo(n),u=295/Du(e,h,a,c),f=En(s,0,u)*(1-En(s,1-u,1)),d=ks((s-u)/(1-2*u)),g=Kt(en*d),_=Kt(en*En(s,u*.42,u+.14)),m=Kt(en*En(s,.99-u-.13,1-u*.41));if(i.moving=!0,c){Uu(i,t,n,d,f,a,typeof o=="number"?o:1.25);return}let p={p:[.82*m,.45*g,0],r:[0,.49*g,.24*_],n:[.19*m,0,.43*_],b:[.28*g,.53*m,.57*_],q:[.37*g,.61*_,.35*m],k:[.23*g,.86*_,.56*m]}[e][a];Mc(i,t,n,d,f,a,p,.029*(_+m),l);let{body:y,head:M,limbs:v}=i.rig;if(e==="p"&&a===1)for(let T of v)T.elbow.rotation.x-=.48*g;e==="r"&&(M.rotation.y+=[.16*g,.13*m,.51*Kt(2*en*d)][a]),e==="q"&&(y.rotation.y+=a===2?.33*g:0,v[a%2].elbow.rotation.x-=.49*g),e==="b"&&(y.rotation.x+=[.11*_,.26*m,0][a],M.rotation.x+=.11*m),e==="k"&&(M.rotation.x+=.17*(a===1?_:m))}var{abs:Zo,min:Fu,max:Bu,sin:Up,cos:Fp,PI:Bp}=Math,Ci=i=>Bu(0,Fu(1,i)),Op=i=>Ci(i)**2*(3-2*Ci(i)),li=(i,e,t)=>Op((i-e)/(t-e)),Vv=(i,e,t)=>li(i,0,e)*(1-li(i,t,1));function Ou(i,e,t,n){let s=t.clone().sub(e),r=s.length();s.normalize();let o=new U(-s.z,0,s.x),a=[],l=0,c=0,h=i.children.filter(d=>!n.includes(d));for(let d of h){let g=d.position.clone(),_=g.clone().sub(e),m=_.dot(s),p=_.dot(o);if(m>-.85&&m<r+.85){let R=1/(.4+Zo(p));p>0?l+=R:c+=R}if(m<-.5||m>r+.5||Zo(p)>1.23)continue;let y=Math.sign(p)||Math.sign(g.x)||1,M=o.clone().multiplyScalar(y),v=.31;h.some(R=>R!==d&&R.position.distanceTo(g.clone().addScaledVector(M,.35))<.77)&&(v=.146),(Zo(g.x+.3*M.x)>3.77||Zo(g.z+.3*M.z)>3.77)&&(v=.12);let E=e.clone().lerp(t,Ci(m/r)).sub(g);E.lengthSq()<.001&&E.copy(s).negate(),a.push({g:d,home:g,away:M,watch:E.normalize(),at:Ci(m/r),gap:v,under:Zo(p)<.69,h:p})}let u=o.clone();(l>c||l===c&&u.z<0)&&u.negate(),u.z<-.62&&u.negate();let f=Math.max(.73,...a.filter(d=>d.under).map(d=>({p:.9,r:1.16,n:1.38,b:1.37,q:1.43,k:1.58})[d.g.userData.t]));return{ranks:a,along:s,side:u,from:e,to:t,length:r,clearance:f,packed:a.length>0,obstacle:a.some(d=>d.under)}}function kp(i,e,t){for(let n of i.ranks){let{g:s,home:r,at:o,watch:a,away:l,under:c}=n,h=.012+.137*o,u=.635+.166*o,f=li(e,h,h+.145)*(1-li(e,u,.987)),d=li(e,h+.027,h+.22)*(1-li(e,u-.035,u+.138));if(f<=0&&!s.yielding)continue;s.yielding=f>0,s.position.copy(r).addScaledVector(l,n.gap*d);let g=f;s.rig.length=n.gap/s.rig.root.scale.x;let _=d*(c?.43:t==="k"?.23:.13),m=d<=.5?Math.sqrt(d*.5):1-Math.sqrt((1-d)*.5);On(s,l,g,m,2,0,0,0,0,d*(c?.101:.042));let{body:p,head:y}=s.rig;p.rotation.x+=_,y.rotation.x+=_*.31,y.rotation.y+=.51*d}}function zp({camera:i,plan:e,g:t,u:n,home:s,aim:r,show:o,castle:a=!1}){let{along:l,side:c,packed:h}=e,u=Vv(n,.256,.745),f=t.position.clone(),d=t.userData.t;f.y=(d==="n"?.86:.8)+t.position.y*.56;let g=r.clone().lerp(f,u),_=.136,m=o?h?.61:.29:h?1.16:.74,p=c.clone().multiplyScalar(Fp(_)).addScaledVector(l,Up(_));p.y=m;let M=Bu(d==="n"?6.8:o&&!h?4.65:6.2,(a?2.06:o&&!h?1.03:h?1.54:1.36)/(.287*i.aspect)),v=f.clone().add(p.normalize().multiplyScalar(M));i.position.lerpVectors(s,v,u),i.lookAt(g),i.updateMatrixWorld()}function Vp(i,e,t,n,s,r,o,a=0){let l=Ci((o-.03)/.94),c=Ci((o-.09)/.85),h=t.z>0?1:-1,u=Math.sign(n.x-t.x)*h;function f(g){let _=m=>-u*g*li(m,0,.44)*(1-li(m,.752,1));return _.along=m=>m+.136*li(m,.35,.752)*(1-li(m,.752,1)),_}Er(i,"k",t,n,l,!1,!1,a,f(.408)),Er(e,"r",s,r,c,!1,!1,a,f(.6));let d=Up(Bp*Ci((o-.1)/.65));return i.rig.limbs[0].arm.rotation.x-=1.56*d,i.position.clone().lerp(e.position,.43)}function Gp(i,e,t,n,s,r){let o=Ci((t-.062)/.876),a=i.length,l=o*a-.5,c=Fu(a-1,Bu(0,Math.round(l))),h=Math.max(0,Math.min(a-1,l)),u=Math.floor(h),f=i[u].x+(i[Fu(u+1,a-1)].x-i[u].x)*Op(h-u),d=0,g=0;for(let y=0;y<a;y++){let{g:M,from:v,to:T}=i[y],E=M.userData.t,R=Ci((l-y+.69)/1.38);Er(M,E,v,T,R,!0,!1,i[y].variant),M.moving=R>0&&R<1,y===c&&r(E,i[y].variant);let C=1-Math.min(1,Math.abs(h-y));d+=M.position.z*C,g+=M.position.y*C}let _=new U(f,.85+g*.83,d),m=Math.max(5.9,3.78/e.aspect),p=_.clone().add(new U(.31*Fp(2*Bp*o),.42,1).normalize().multiplyScalar(m));e.position.copy(p),e.lookAt(_),e.updateMatrixWorld()}function Hp(i,e,t){if(!t.isWebGLRenderer)return;let n=t.render.bind(t),s=new Map;t.render=(r,o)=>{e.updateMatrixWorld(!0);for(let a of s.values())a.count=0;e.traverseVisible(a=>{if(!a.isMesh)return;let l=a.geometry.id+"/"+a.material.id,c=s.get(l);c||(c=new uo(a.geometry,a.material,1024),c.instanceMatrix.setUsage(tu),c.frustumCulled=!1,c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.count=0,i.add(c),s.set(l,c)),c.setMatrixAt(c.count++,a.matrixWorld)});for(let a of s.values())a.visible=a.count>0,a.visible&&(a.instanceMatrix.clearUpdateRanges(),a.instanceMatrix.addUpdateRange(0,a.count*16),a.instanceMatrix.needsUpdate=!0);e.visible=!1;try{n(r,o)}finally{e.visible=!0}}}var Ar=new Map,Wp=new WeakMap;function Gv(i){if(i<=.45)return 0;let e=i*i,t=e*e,n=t*t;return n*n*n*e}function Hv(i){if(i<=.4)return 0;let e=i*i,t=e*e,n=t*t;return n*n*e}var qp=new ct,Xp=new ct,Kp=new Qe,ku=new Float32Array(0),zu=new Float32Array(0),Yp=new Map,Wv=new ct;function $p(i,e,t,n,s,r){let o=e.position.clone().project(t),a=(o.x+1)*n/2,l=(1-o.y)*s/2,c=s*t.projectionMatrix.elements[5]*.5/-e.position.clone().applyMatrix4(t.matrixWorldInverse).z;if(c<=0||o.z>1||a<-2*c||a>n+2*c||l<-2*c||l>s+2*c||e.scale.x<.015)return;let h=r&&!e.moving&&!e.yielding,u=h?t.position.clone().sub(e.position).normalize():null;if(h){let N=Wp.get(e);if(N&&N.sight.distanceToSquared(u)<.008&&N.up.distanceToSquared(t.up)<.001&&N.forward.dot(t.getWorldDirection(new U))>.996){let H=c/N.unit;i.drawImage(N.img,a-N.edge*H,l-N.base*H,N.img.width*H,N.img.height*H);return}}let f=e.userData.c+e.userData.t+"|"+[n,s,a,l,c,t.position.y].map(N=>N.toFixed(3)).join("/");if(!r&&Ar.has(f)){let N=Ar.get(f);i.drawImage(N.img,...N.rect);return}let d=e.breakup?144:e.moving?240:e.yielding?144:96,g=r?Math.min(d,Math.ceil(c*1.52/16)*16):Math.min(220,Math.ceil(c*2)),_=r&&!h,m=Math.ceil((e.breakup?2.6:_?.95:.67)*g),p=Math.ceil((e.breakup?4.8:_?2.83:2.1)*g),y=m*2,M=Math.ceil((e.breakup?2.69:_?2.22:1.64)*g),v=g*10+(e.breakup?1:0),T=_&&Yp.get(v);if(T)T.data.data.fill(0);else{let N=document.createElement("canvas");N.width=y,N.height=p;let H=N.getContext("2d"),k=H.createImageData(y,p);T={img:N,tmp:H,data:k},_&&Yp.set(v,T)}zu.length<y*p&&(zu=new Float32Array(y*p));let{img:E,tmp:R,data:C}=T,b=C.data,x=zu.fill(1/0,0,y*p);qp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let w=g/c;(e.breakup?.container||e.children[0]).traverseVisible(N=>{if(!N.isMesh)return;Xp.multiplyMatrices(qp,N.matrixWorld),Kp.getNormalMatrix(Wv.multiplyMatrices(t.matrixWorldInverse,N.matrixWorld));let H=Xp.elements,k=Kp.elements,K=N.geometry,O=K.attributes.position.array,Q=K.attributes.normal.array,re=K.index?.array;ku.length<O.length*2&&(ku=new Float32Array(O.length*2));let ee=ku,pe=N.material.color.clone().convertLinearToSRGB(),ye=N.material.metalness>.5;for(let G=0;G<O.length;G+=3){let ce=O[G],de=O[G+1],z=O[G+2],te=G*2,B=1/(H[3]*ce+H[7]*de+H[11]*z+H[15]);ee[te]=m+((1+(H[0]*ce+H[4]*de+H[8]*z+H[12])*B)*n/2-a)*w,ee[te+1]=M+((1-(H[1]*ce+H[5]*de+H[9]*z+H[13])*B)*s/2-l)*w,ee[te+2]=(H[2]*ce+H[6]*de+H[10]*z+H[14])*B,ce=Q[G],de=Q[G+1],z=Q[G+2];let F=k[0]*ce+k[3]*de+k[6]*z,j=k[1]*ce+k[4]*de+k[7]*z,V=k[2]*ce+k[5]*de+k[8]*z,ie=1/(Math.sqrt(F*F+j*j+V*V)||1);F*=ie,j*=ie,V*=ie;let P=.51+.57*Math.max(0,-F*.51+j*.69+V*.51)+.16*Math.max(0,F),_e=Gv(-F*.33+j*.4+V*.854)*119+Hv(F*.85+j*.2+V*.48)*71,he=Math.max(0,.52-V)*(j+.95)*124;ee[te+3]=pe.r*255*P+_e+he,ee[te+4]=pe.g*253*P+_e*(ye?.82:.96)+he*.63,ee[te+5]=pe.b*248*P+_e*(ye?.47:.94)+he*.34}for(let G=0,ce=re?re.length:O.length/3;G<ce;G+=3){let de=6*(re?re[G]:G),z=6*(re?re[G+1]:G+1),te=6*(re?re[G+2]:G+2),B=ee[de],F=ee[de+1],j=ee[z],V=ee[z+1],ie=ee[te],P=ee[te+1],_e=(j-B)*(P-F)-(V-F)*(ie-B);if(e.breakup?Math.abs(_e)<1e-5:_e>=-1e-5)continue;let he=Math.max(0,Math.ceil(Math.min(B,j,ie))),xe=Math.min(y-1,Math.max(B,j,ie)),me=Math.max(0,Math.ceil(Math.min(F,V,P))),Ce=Math.min(p-1,Math.max(F,V,P));for(let be=me;be<=Ce;be++)for(let I=he;I<=xe;I++){let S=((I-B)*(P-F)-(be-F)*(ie-B))/_e,W=((be-F)*(j-B)-(I-B)*(V-F))/_e,se=1-S-W;if(S<-1e-5||W<-1e-5||se<-1e-5)continue;let ue=se*ee[de+2]+S*ee[z+2]+W*ee[te+2],le=be*y+I;if(!(ue>=x[le])){x[le]=ue,le*=4;for(let Ee=0;Ee<3;Ee++)b[le+Ee]=se*ee[de+3+Ee]+S*ee[z+3+Ee]+W*ee[te+3+Ee];b[le+3]=255}}}}),R.putImageData(C,0,0);let D=[a-m/w,l-M/w,y/w,p/w];e.breakup&&(i.globalAlpha=e.breakup.opacity),i.drawImage(E,...D),i.globalAlpha=1,h&&Wp.set(e,{sight:u,up:t.up.clone(),forward:t.getWorldDirection(new U),img:E,edge:m,base:M,unit:g}),r||(Ar.size>=38&&Ar.delete(Ar.keys().next().value),Ar.set(f,{img:E,rect:D}))}var{abs:Vu,max:bc,min:zs,sqrt:kS,sin:Wu,cos:Jp,PI:Hu}=Math,ns=i=>{let e=Wu(352.15*i+15.8)*22193.7;return e-Math.floor(e)},Gu=new WeakMap,Sc=new Map,qv=i=>{if(!Sc.has(i)){let e=i.clone();e.transparent=!0,e.side=Fn,e.forceSinglePass=!0,Sc.set(i,e)}return Sc.get(i)};function Zp(i,e=!1){if(Gu.has(i))return Gu.get(i);let t=e?[new Me(.87,-.5),new Me(1,-.5),new Me(1,.5),new Me(.87,.5),new Me(.87,-.5)]:i.parameters.points.map(o=>o.clone()),n=[.31,2.17,4.53,.31+2*Hu];!e&&t[0].x&&t.unshift(new Me(0,t[0].y)),!e&&t.at(-1).x&&t.push(new Me(0,t.at(-1).y));let s=Hi.triangulateShape(t,[]),r=[];for(let o=0;o<3;o++){let a=n[o],l=n[o+1],c=[],h=new Mi(t,11,a,l-a);for(let f of h.index.array){let d=h.attributes.position;c.push(d.getX(f),d.getY(f),d.getZ(f))}for(let f of[a,l])for(let d of s)for(let g of f===a?d:[...d].reverse()){let _=t[g];c.push(_.x*Wu(f),_.y,_.x*Jp(f))}h.dispose();let u=new Ct;u.setAttribute("position",new it(c,3)),u.computeVertexNormals(),r.push(u)}return Gu.set(i,r),r}var Jn=new U,kn=new U,Pi=new U,Qp=new U,Nt=new U,Xv=new bn,Qo=1/144;function Kv(i){let e=i.node.quaternion,t=i.points,n=2*(e.x*e.y+e.w*e.z),s=1-2*(e.x*e.x+e.z*e.z),r=2*(e.y*e.z-e.w*e.x),o=1/0,a=0;for(let l=0;l<t.length;l+=3){let c=t[l]*n+t[l+1]*s+t[l+2]*r;c<o&&(o=c,a=l)}return kn.fromArray(t,a).applyQuaternion(e),o}function Yv(i,e,t){let{node:n,velocity:s,omega:r,invI:o,radius:a}=i,l=n.position;if(i.asleep)return 0;s.y-=20*Qo,l.addScaledVector(s,Qo);let c=r.length();c>1e-4&&n.quaternion.premultiply(Xv.setFromAxisAngle(Jn.copy(r).divideScalar(c),c*Qo)).normalize(),r.multiplyScalar(.996);let h=0;for(let f of["x","z"]){let d=4.18-a,g=l[f]+t[f];Vu(g)>d&&(l[f]=Math.sign(g)*d-t[f],s[f]=-Math.sign(g)*Vu(s[f])*.26)}for(let f of e){if(l.y>f.height+a)continue;Nt.copy(l).sub(f),Nt.y=0;let d=Nt.length(),g=.29+a*.81;d>0&&d<g&&(Nt.divideScalar(d),l.addScaledVector(Nt,g-d),s.addScaledVector(Nt,-1.24*zs(0,s.dot(Nt))))}let u=Kv(i);if(l.y+u<=.002){if(l.y=.002-u,Pi.crossVectors(r,kn).add(s),Pi.y<0){h=-Pi.y;let d=h*(h>.88?1+i.restitution:1)/(1+o*(kn.x*kn.x+kn.z*kn.z));Nt.set(0,d,0),r.addScaledVector(Qp.crossVectors(kn,Nt),o),s.y+=d,Pi.crossVectors(r,kn).add(s),Pi.y=0;let g=Pi.length();g>1e-6&&(Pi.multiplyScalar(-zs(d*.58,g/(1+o*kn.lengthSq()))/g),s.add(Pi),r.addScaledVector(Qp.crossVectors(kn,Pi),o))}i.contacts++;let f=i.contacts>8?.8:.94;r.multiplyScalar(f*.95),s.x*=f,s.z*=f,i.contacts>12&&Vu(s.y)<.5&&(s.y*=.52),s.lengthSq()<.025&&r.lengthSq()<.24&&++i.quiet>3&&(i.asleep=!0,r.setScalar(0),s.setScalar(0))}return h}function $v(i,e){let t=i.node.position,n=e.node.position;Nt.subVectors(n,t);let s=Nt.length(),r=(i.radius+e.radius)*.76;if(s<1e-5||s>=r||i.asleep&&e.asleep)return;Nt.divideScalar(s);let o=i.asleep?0:e.asleep?1:e.mass/(i.mass+e.mass),a=Jn.subVectors(e.velocity,i.velocity).dot(Nt),l=(r-s)*.55,c=Nt.y;Nt.y=0,t.addScaledVector(Nt,-l*o),n.addScaledVector(Nt,l*(1-o)),Nt.y=c,a<0&&(i.velocity.addScaledVector(Nt,1.21*a*o),e.velocity.addScaledVector(Nt,-1.21*a*(1-o)))}function jp(i,e,t,n,s,r){let{root:o,body:a,head:l,limbs:c,mantle:h}=i.rig,u=a.children[0],f=new qt,d=[],g=[],_=i.position.clone();i.updateWorldMatrix(!0,!0);let m=i.matrixWorld.clone().invert(),p=new Set,y=b=>{let x=[];return b?.traverseVisible(w=>{w.isMesh&&!p.has(w)&&(p.add(w),x.push(w))}),x},M=[y(l)];for(let b of c)b.arm&&M.push(y(b.arm).concat(y(b.socket))),M.push(y(b.hip));h&&M.push(y(h));let v=[];for(let b of[y(u),y(a)]){let x=b.find(w=>w.geometry.type==="LatheGeometry");if(x){b.splice(b.indexOf(x),1);let w=Zp(x.geometry).map(D=>[{geometry:D,material:x.material,matrixWorld:x.matrixWorld}]),L=x.matrixWorld.clone().invert();for(let D of b)if(D.geometry.type==="CylinderGeometry")Zp(D.geometry,!0).forEach((N,H)=>w[H].push({geometry:N,material:D.material,matrixWorld:D.matrixWorld}));else{Jn.setFromMatrixPosition(D.matrixWorld).applyMatrix4(L);let N=(Math.atan2(Jn.x,Jn.z)+2*Hu)%(2*Hu);w[N<.31||N>=4.53?2:N<2.17?0:1].push(D)}v.push(...w)}else b.length&&M.push(b)}M.push(...v),o.visible=!1,i.add(f);let T=i.children[1]?.isMesh?i.children[1]:null;T&&(T.visible=!1);for(let b of t.children)if(b!==i&&b.visible&&b.position.distanceTo(_)<2.1){let x=b.position.clone().sub(_);x.height=b===e?1.35:b.userData.t==="p"?.82:1.29,g.push(x)}let E=new U(n.z,0,-n.x),R={p:1.38,n:1.17,r:.95,b:.72,q:.62,k:.73}[s],C={p:.65,n:2.38,r:1.54,b:.51,q:1.78,k:-.8}[s];for(let b of M){if(!b.length)continue;let x=new qt,w=[],L=new U(-1/0,-1/0,-1/0),D=L.clone().negate(),N=d.length,H=N+r*19;for(let ye of b){let G=new Lt(ye.geometry,qv(ye.material));G.castShadow=G.receiveShadow=!0,G.matrixAutoUpdate=!1,G.matrix.multiplyMatrices(m,ye.matrixWorld);let ce=ye.geometry.attributes.position;for(let de=0;de<ce.count;de++)Jn.fromBufferAttribute(ce,de).applyMatrix4(G.matrix),L.max(Jn),D.min(Jn),w.push(Jn.x,Jn.y,Jn.z);x.add(G)}let k=x.position.addVectors(D,L).multiplyScalar(.5);for(let ye of x.children)ye.matrix.premultiply(new ct().makeTranslation(-k.x,-k.y,-k.z));for(let ye=0;ye<w.length;ye+=3)w[ye]-=k.x,w[ye+1]-=k.y,w[ye+2]-=k.z;f.add(x);let K=bc(.056,zs(.332,L.distanceTo(D)*.282)),O=K**3,Q=new U(k.x,0,k.z);Q.lengthSq()<.001&&Q.set(Wu(N*2.4),0,Jp(N*2.4)),Q.normalize();let re=n.clone().multiplyScalar(R*(.46+.47*zs(1,k.y)));re.addScaledVector(Q,N===0?.17:.61+ns(H)*.63),re.addScaledVector(E,(ns(H+42)-.5)*.96+(s==="q"?.78*Math.sign(Q.dot(n)):0)),re.y=C+.85*ns(H+9)-(N===0?.32:0);let ee=E.clone().multiplyScalar((N===0?4:6)+ns(H+4)*4);ee.y=(ns(H+61)-.5)*14,ee.addScaledVector(n,(ns(H+72)-.5)*12);let pe=T?.clone();pe&&(pe.visible=!0,i.add(pe)),d.push({node:x,radius:K,mass:O,shadow:pe,points:new Float32Array(w),omega:ee,velocity:re,invI:1.67/(K*K),restitution:.21+.18*ns(H+1),quiet:0,contacts:0})}return i.breakup={parts:d,container:f,walls:g,origin:_,contacts:[],frame:0,lastSound:-1,opacity:1}}function em(i,e,t){let n=i.breakup,{parts:s,walls:r,origin:o}=n,a=0,l=Math.floor(zs(1.4,e)/Qo);for(;n.frame<l;){for(let u=0;u<s.length;u++){let f=s[u],d=Yv(f,r,o);a=bc(a,d),d>2.1&&!f.struck&&(f.struck=!0,n.contacts.push({at:n.frame*Qo,x:f.node.position.x+kn.x,z:f.node.position.z+kn.z,size:f.radius}));for(let g=0;g<u;g++)$v(f,s[g])}n.frame++}if(a>1.4&&e-n.lastSound>.075){let u=362+539*ns(n.frame);t(u,u*.67,.11,zs(.073,a*.012),"triangle"),t(u*2.5,u*2.23,.067,.022),n.lastSound=e}let c=zs(1,bc(0,(e-.87)/.35)),h=n.opacity=1-c*c*(3-2*c);for(let u of Sc.values())u.opacity=h;for(let u of s)if(u.shadow){let f=u.node.position;u.shadow.position.set(f.x,.009,f.z),u.shadow.scale.setScalar(3.4*u.radius*h/(1+bc(0,f.y-u.radius)*2.5))}i.visible=h>.001}var Jo=Math.PI,Cr=Math.sin,Zv=Math.cos,wc=i=>Math.max(0,Math.min(1,i)),Qv=i=>wc(i)**2*(3-2*wc(i)),St=(i,e,t)=>Qv((i-e)/(t-e)),Jv=(i,e)=>i.clone().add(new U(0,e,0)),qu={p:.67,n:1.09,b:1.71,r:.873,q:1.78,k:1.18};function tm(i,e,t,n){let r=320+(n?0:yc(i,Math.max(0,e-qu[i]),t)),o=r+{p:586,r:825,k:963,n:777,q:1030,b:909}[i]+(t===2?152:0),a=o+1160,l=a+(n?1050:yc(i,Math.min(e,qu[i]),t));return{start:r,impact:o,recover:a,end:l,total:l+305}}var nm=(i,e,t,n)=>tm(i,e,t,i==="n"&&n).total;function jv(i,e,t,n,s,r,o,a,l){let c=n.clone().addScaledVector(s,.21);c.y=(a?.97:.39)+.16*l;let h=Math.max(a?6.42:5.16,1.46/(.287*i.aspect))*(1+.19*l),u=r.clone().addScaledVector(c.normalize(),h);i.position.lerpVectors(e,u,o),i.lookAt(t.clone().lerp(r,o)),i.updateMatrixWorld()}function ey(i,e,t,n,s){let r=i.rig.t,{body:o,head:a,limbs:l,mantle:c}=i.rig,h=St(n,s.start,s.impact-226),u=n-s.impact,f=St(n,s.impact-228,s.impact+14),d=St(n,s.impact+85,s.impact+780),g=u>0?Math.sin(u*.026)*Math.exp(-u/142)*(1-St(u,430,710)):0,_=h*(1-f),m=f*(1-d)*(1+.117*g),p=h*(1-d),y=Cr(Jo*St(n,s.start,s.impact)),M=t===1?-1:1,v={p:.108,n:.093,b:.05,r:.127,q:.041,k:.06}[r];On(i,e,1,0,0,0,0,0,t,_*v+.048*m+.026*g),o.rotation.x+=g*.058,a.rotation.x-=g*.092;function T(E,R,C,b,x=0){E.arm.rotation.set(-R,-E.side*x,E.side*(.13+b),"YXZ"),E.elbow.rotation.x=-.53-C,E.hand.rotation.z=-E.side*(.086+.39*p)}if(r==="p"){let E=t===2?Cr(Jo*St(n,s.start+64,s.impact-123)):0;o.rotation.y+=M*(.51*_-.37*m)-.57*E,o.rotation.x+=.23*m-(t===1?.33:.12)*_,a.rotation.y-=.74*o.rotation.y;for(let R of l){let C=R.side===M,b=C?m:E;T(R,(C?t===1?-.48:.07:.63)*_+b*(t===1?1.89:1.3),.92*_-.42*b,.23*_-.11*b,.44*b)}}else if(r==="n"){let E=t===2?Cr(Jo*St(n,s.start,s.impact-226))**2:0,R=(t===1?.31:.61)*_+.19*E;o.rotation.x+=-R+.28*m,o.rotation.y+=t===1?.83*y:0,o.rotation.z+=t===1?.23*y:0,a.rotation.x+=.41*_+.24*m;for(let C of l)C.pair>0&&(C.hip.rotation.x-=1.57*R,C.knee.rotation.x+=.62*R,C.ankle.rotation.x+=.41*R)}else if(r==="r"){let E=Cr(Jo*St(n,s.start,s.impact-163))**2;a.rotation.y+=t===0?.79*_:t===2?.46*Cr(2*Jo*y):0,o.rotation.x+=t===0?.28*m:.23*m-.13*_;for(let R of l)if(t===0&&T(R,.73*_+1.19*m,.72*_-.42*m,.19*_,.28*m),t===1&&T(R,2.76*_+.72*m,-.34*p,.24*_,.19*m),t===2){let C=R.side===1?m:E;T(R,1.44*C+.17*_,.93*p-1.24*C,.12*_,.38*C),o.rotation.y-=R.side*.34*C}}else if(r==="b"){o.rotation.x+=.29*m-.12*_,a.rotation.x+=.13*m-.21*_;for(let E of l)t===0&&T(E,E.side===1?2.71*_+1.42*m:.52*p,-.33*p,.36*_,.18*m),t===1&&T(E,1.39*p,.46*_-.46*m,.63*_,.56*m),t===2&&T(E,1.38*_+.18*m,-.29*p,1.14*_+.33*m)}else if(r==="q"){let E=St(n,s.start,s.impact-250)*(1-St(n,s.impact+127,s.recover));i.position.y=[.29,.44,.19][t]*E,o.rotation.y+=(t===2?.76:.34)*y,o.rotation.x+=-.12*_+.11*m;for(let R of l)R.knee.rotation.x+=.39*E,R.ankle.rotation.x+=.31*E,t===0&&T(R,.45*_+1.42*m,.51*_-.34*m,1.34*_,.51*m),t===1&&T(R,R.side===1?2.79*_+.56*m:p,-.32*p,.51*p),t===2&&T(R,1.27*_+.29*m,.71*_-.28*m,1.39*m,.49*_)}else{a.rotation.x+=-.21*_+.28*m,o.rotation.x+=.14*m;for(let E of l)t===0&&T(E,E.side===1?2.61*_+1.24*m:.21*p,-.28*p,.15*_),t===1&&T(E,1.35*p,.67*_-.34*m,.77*_,.45*m),t===2&&T(E,1.36*_+.33*m,.24*_,1.51*m,.48*_)}return c&&(c.rotation.x+=.52*p),r==="n"?a:l[M>0?1:0].hand}function im({u:i,t:e,att:t,foe:n,from:s,to:r,target:o,home:a,aim:l,camera:c,actors:h,flash:u,beep:f,state:d,plan:g,variant:_=0}){let m=o.clone().sub(s).normalize(),p=g.side,y=e==="n"&&g.obstacle,M=y?s.distanceTo(o):Math.min(qu[e],s.distanceTo(o)),v=o.clone().addScaledVector(m,-M),T=tm(e,s.distanceTo(o),_,y),E=T.total*i,R=St(E,0,320),C=St(E,T.end,T.total),b=wc((E-320)/Math.max(1,T.start-320)),x=wc((E-T.recover)/(T.end-T.recover)),w=E-T.impact,L=null;if(E<T.start)s.distanceTo(v)<.001?(t.position.copy(v),On(t,m,R)):Mc(t,s,v,b,R,_);else if(E<=T.recover)t.position.copy(v),L=ey(t,m,_,E,T);else if(y)Uu(t,s,r,x,1-C,_,g.clearance);else{let ee=r.clone().sub(v).normalize(),pe=Math.atan2(m.x,m.z),ye=Math.atan2(ee.x,ee.z)-pe;Mc(t,v,r,x,1-C,_),t.rig.root.rotation.y-=Math.atan2(Cr(ye),Zv(ye))*(1-St(x,0,.35))}let D=88;if(!d.debris){let ee=Math.min(D,w),pe=St(E,T.start-515,T.start+27)*(1-St(ee,0,146));On(n,m.clone().negate(),R,0,0,0,0,pe),n.position.copy(o);for(let G of n.rig.limbs)G.arm&&(G.arm.rotation.order="YXZ",G.arm.rotation.y=-G.side*pe*.45,G.arm.rotation.z-=G.side*.15*pe);let ye=St(ee,0,115);n.rig.body.rotation.x-=ye*{p:.24,n:.17,b:.14,r:.31,q:.12,k:.1}[e],n.rig.head.rotation.x-=.135*ye,n.rig.body.rotation.z+=(_===1?-.08:.08)*ye,w>=D&&(d.debris=jp(n,t,h,m,e,_))}d.debris&&em(n,(w-D)/1e3,f);let N=o.clone().addScaledVector(m,-M*.43);N.y=e==="p"?.69:e==="q"?1.02:.84;let H=St(w,85,620)*(1-St(w,940,1550));N.y-=H*.14;let k=St(w,20,531)*(1-St(w,1080,1750));N.addScaledVector(m,k*.32),y&&(N.y+=t.position.y*.54);let K=St(E,Math.max(0,T.start-840),T.start+223)*(1-St(E,y?T.end-212:T.recover+65,T.total));if(jv(c,a,l,p,m,N,K,h.children.length>2,k),L&&(w<0||!d.struck)){let ee=L.localToWorld(e==="n"?new U(0,.323,.34):new U(0,-.058,0));d.point=ee}if(w>=0&&!d.struck){d.struck=!0,f.crack?.(e);let ee={p:142,n:85,b:212,r:63,q:292,k:108}[e];f(ee,32,.48,.32),f(ee*4,ee,.18,.09,"triangle"),"bqk".includes(e)&&f(ee*2,ee*3,.71,.075)}let O=d.point||Jv(o,.62),Q=St(E,T.start,T.impact-215),re=Q*(1-St(w,0,353));u.color.set({p:16742434,n:3398911,b:7445247,r:16734226,q:13324543,k:16763461}[e]),u.position.copy(o),u.position.y=1.01,u.intensity=re*1.68+(w>=0?6*(1-St(w,0,295)):0),E<T.start?Yo({g:t,camera:c,v:_,u:b,state:d,elapsed:E}):w<1150?Ap({t:e,v:_,att:t,target:o,camera:c,point:O,dt:w,wind:Q,now:E,debris:d.debris}):E>=T.recover?Yo({g:t,camera:c,v:_,u:x,state:d,elapsed:E}):Ko()}var wt=i=>document.querySelector(i),Ir=wt("canvas"),Vn=Ir.getContext("webgl2",{alpha:!0,antialias:!0})?new dc({canvas:Ir,alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1}):fy(),Pn=new co,yt=new Wt(33,1,.05,90),An=U,ta=Math.PI;Vn.shadowMap.enabled=!0;Vn.shadowMap.type=xl;Pn.add(new Io(16773081,10383476,1.45));function ju(i,e,t,n,s){let r=new Do(i,e);return r.position.set(t,n,s),Pn.add(r),r}var sa=ju(16770757,2.15,-5,10,4);sa.castShadow=!0;sa.shadow.mapSize.set(1536,1536);Object.assign(sa.shadow.camera,{left:-7,right:7,bottom:-7,top:7});sa.shadow.bias=-4e-4;sa.shadow.normalBias=.018;ju(16740669,4,2,3,-6);ju(11586559,1.25,6,4,1);var ss=(i,e=.15,t=.34)=>new ws({color:i,metalness:e,roughness:t}),Ec=ss(15115853,.62,.24),Xu=ss(2431008),ty=ss(16772822,.19,.26),ny=ss(2433329,.36,.255),iy=ss(11280433),sy=ss(556179);function na(i,e,t,n=0,s=0,r=0){let o=new Lt(e,t);return o.position.set(n,s,r),i.add(o),o.receiveShadow=!0,o.castShadow=!0,o}function om(i,e,t,n,s,r,o,a){return na(i,new si(t,n,s),e,r,o,a)}var Rc=new qt;Pn.add(Rc);for(let[i,e,t,n]of[[8.48,.32,-.23,Xu],[8.55,.055,-.12,Ec],[8.42,.08,-.055,Xu],[8.5,.045,-.37,Ec],[8.32,.12,-.443,Xu],[8.065,.02,-.02,Ec]])om(Rc,n,i,e,i,0,t,0);var Nr="abcdefgh",zn=i=>new An(Nr.indexOf(i[0])-3.5,0,4.5-Number(i[1])),ry=[ss(4403770,.25),ss(14334096,.2)];for(let i=0;i<8;i++)for(let e=0;e<8;e++){let t=om(Rc,ry[(i+e+1)%2],.993,.05,.993,i-3.5,-.025,e-3.5);t.castShadow=!1}function am(i){let e=document.createElement("canvas");return e.width=e.height=128,i(e.getContext("2d")),new fo(e)}function oy(i,e,t,n,s,r){let o=na(i,new bi(t,t),e,n,s,r);return o.rotation.x=-ta/2,o.castShadow=o.receiveShadow=!1,o}for(let i=0;i<8;i++)for(let e=0;e<2;e++)oy(Rc,new yi({map:am(t=>{t.fillStyle="#f4c989",t.textAlign="center",t.font="bold 92px Georgia",t.fillText(e?8-i:Nr[i].toUpperCase(),64,98)}),transparent:!0}),.194,e?-4.11:i-3.5,-.01,e?i-3.5:4.11);var Yu=new yi({transparent:!0,depthWrite:!1,map:am(i=>{let e=i.createRadialGradient(64,64,15,64,64,64);e.addColorStop(0,"#10040af0"),e.addColorStop(1,"#10040a00"),i.fillStyle=e,i.fillRect(0,0,128,128)})}),vt=new ui,ln=new qt,ra=new qt,Cn={},Ot=null,Lr=[],mn=null,$u=!1,ia=new An,Dr=new An,tn,ea=!1;Pn.add(ln,ra);ECFX.init({renderer:Vn,scene:Pn,camera:yt,group:ln,marks:ra,board:Rc,sq:zn,pieces:()=>Cn,busy:()=>!!mn,film:()=>document.body.classList.contains("film"),home:ia,aim:Dr,relayout:()=>ef(),overlay:Ei,T:{CanvasTexture:fo,PMREM:fc,Box:si,Basic:yi,Std:ws,Mat4:ct,Quat:bn,BufferGeometry:Ct,Float32Attr:it,InstAttr:ho,InstancedMesh:uo,ShaderMaterial:Yn,Mesh:Lt,PlaneGeometry:bi,Color:lt,Vector2:Me,Vector3:U,PointLight:Lo,Scene:co,OrthoCam:No,RenderTarget:ni}});Hp(Pn,ln,Vn);function ef(){let i=innerWidth,e=innerHeight,t=i/e;Vn.setSize(i,e),Vn.setPixelRatio(ECFX.pixelRatio()),yt.aspect=t,yt.updateProjectionMatrix();let n=$u?1.363:t<=1.2?1.12:1.104,s=Math.max(4.35/(.296*Math.min(t*.94,t>1.2?t*.69:10))+4.3*Math.cos(n),(4.4*Math.sin(n)+.8)/(.296*(t<=1.2?.54:e<570?.68:.79))+1);s*=ECFX.zoom(t),Dr.set(0,.18,ECFX.flip?-.18:.18),ia.set(0,s*Math.sin(n),s*Math.cos(n)*(ECFX.flip?-1:1)).add(Dr),(!mn||!document.body.classList.contains("film"))&&lm()}function lm(){yt.position.copy(ia),yt.lookAt(Dr),yt.updateMatrixWorld()}onresize=ef;ef();var Ri={p:"Pawn",b:"Bishop",n:"Knight",q:"Queen",k:"King",r:"Rook"},Zu={p:"\u265F",r:"\u265C",b:"\u265D",q:"\u265B",n:"\u265E",k:"\u265A"},Ac=()=>kt.cpu(),sm=new bi(.96,.96);function Pr(i,e,t){let n=new qt;n.position.copy(zn(i)),n.userData={t:e,c:t},Np(n,e,t,t=="w"?ty:ny,Ec,t=="w"?sy:iy);let s=na(n,sm,Yu,0,.006,0);if(s.rotation.x=-ta/2,s.castShadow=s.receiveShadow=!1,Vn.isWebGLRenderer)for(let r of n.rig.limbs){let o=na(n,sm,Yu);o.rotation.x=-ta/2,o.castShadow=o.receiveShadow=!1,o.visible=!1,r.contact=o}ln.add(n),Cn[i]=n}var Cc=new Co(.385,.44,48),ay=new Mo(.128,32),Qu=new bi(.98,.98),ly={};function jo(i,e,t=Qu){let n=ly[e]??=new yi({color:e,transparent:!0,opacity:t==Qu?.55:.95,depthWrite:!1}),s=na(ra,t,n);s.rotation.x=-ta/2,s.position.copy(zn(i)),s.position.y=.016,s.castShadow=s.receiveShadow=!1}function tf(){let i=vt.history({verbose:!0}),e=vt.turn(),t=vt.isGameOver(),n=e=="w"?"White":"Black";for(let r of["w","b"]){let o=wt(r=="w"?"#white":"#black");o.className=e==r&&!t?"active":"",o.innerHTML="<div class=crest>"+(r=="w"?"\u2654":"\u265A")+"</div><div class=name>"+(r=="w"?"Ivory":"Obsidian")+"</div><small>"+(r=="w"?Ac()?"You":"Player 1":Ac()?"CPU \xB7 "+kt.label():"Player 2")+"</small><div class=taken>"+i.filter(a=>a.color==r&&a.captured).map(a=>Zu[a.captured]).join("")+"</div>"}if(wt("#undo").disabled=!i.length||!!mn,wt("#call").innerHTML=(vt.isCheckmate()?(e=="w"?"Black":"White")+" wins":t?"Draw":n+" to move")+"<small>"+(vt.isCheckmate()?"Checkmate":t?vt.isStalemate()?"Stalemate":"Game over":vt.inCheck()?"Check":Ot?Zu[vt.get(Ot).type]+" "+Ri[vt.get(Ot).type]+" \xB7 "+Ot:e=="b"&&Ac()?"Thinking\u2026":i.length?"Last move \xB7 "+i.at(-1).san:"Select a piece")+"</small>",ra.clear(),i.length)for(let r of[i.at(-1).from,i.at(-1).to])jo(r,14255666);vt.inCheck()&&jo(vt.board().flat().find(r=>r?.type=="k"&&r.color==e).square,16719904);let s=kt.matchHud(i,e,Ot);if(Ot){jo(Ot,16766018);for(let r of Lr)jo(r.to,r.captured?16720914:35713,r.captured?Cc:ay)}s&&jo(s,16763202,Cc);ECFX.board(Ot,Lr,vt)}function nf(){ln.clear(),Cn={},Ot=null,Lr=[];for(let i of vt.board().flat())i&&Pr(i.square,i.type,i.color);tf(),lm(),ECFX.render(),kt.schedule()}function Ii(i,e,t,n=.12,s="sine"){if(!tn||ea)return;let r=tn.createOscillator(),o=tn.createGain(),a=tn.currentTime;r.type=s,r.frequency.value=i,r.frequency.exponentialRampToValueAtTime(e,a+t),o.gain.value=n,o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(tn.destination),r.start(),r.stop(a+t)}var Tc;Ii.crack=i=>{if(!tn||ea)return;if(!Tc){Tc=tn.createBuffer(1,Math.ceil(tn.sampleRate*.48),tn.sampleRate);let n=Tc.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1}let e=tn.currentTime;function t(n,s,r,o){let a=tn.createBufferSource(),l=tn.createBiquadFilter(),c=tn.createGain(),h=e+n;a.buffer=Tc,l.type="bandpass",l.Q.value=.87,l.frequency.setValueAtTime(s,h),l.frequency.exponentialRampToValueAtTime(s*.34,h+r),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(o,h+.004),c.gain.exponentialRampToValueAtTime(1e-4,h+r),a.connect(l).connect(c).connect(tn.destination),a.start(h),a.stop(h+r)}t(0,i==="r"?179:317,.31,.52),t(.061,3730,.127,.26),t(.103,i==="n"?2810:1310,i==="n"?.46:.24,.26),t(.161,4950,.117,.072)};document.addEventListener("pointerdown",()=>{window.AudioContext&&(tn??=new AudioContext,tn.resume())},{capture:!0});var is=wt("#menu");function oa(i,e){is.innerHTML="<h2>"+i+"</h2>";for(let[t,n]of e){let s=document.createElement("button");s.textContent=t,s.onclick=()=>{is.close(),n?.()},is.append(s)}is.showModal()}var Ku=new Uo;Ir.onclick=i=>{if(kt.locked()||vt.isGameOver())return;kt.clearError(),Ku.setFromCamera({x:i.clientX/innerWidth*2-1,y:1-i.clientY/innerHeight*2},yt);let e=Ku.ray.intersectPlane(new Dn(new An(0,1,0),-Rc.position.y),new An),t=Nr[Math.floor(e.x+4)]+String(4-Math.floor(e.z)),n=Ku.intersectObjects(ln.children,!0).find(r=>{if(r.object.material===Yu)return!1;for(let o=r.object;o!==ln;o=o.parent)if(!o.visible)return!1;return!0});if(n&&!Lr.some(r=>r.to==t)){let r=n.object;for(;r.parent!=ln;)r=r.parent;t=Object.keys(Cn).find(o=>Cn[o]==r)}let s=Lr.filter(r=>r.to==t);if(!kt.puzzle()&&Ot&&!s.length&&t!==Ot&&/^[a-h][1-8]$/.test(t)&&vt.get(t)?.color!==vt.turn()){let r=zn(Ot),o=zn(t),a=Math.abs(r.x-o.x),l=Math.abs(r.z-o.z),c=vt.get(Ot).type,h=(a===0||l===0)&&"rq".includes(c),u=a===l&&"bq".includes(c),f=c==="p"&&!a&&l<=2&&(o.z-r.z)*(vt.turn()==="w"?-1:1)>0;if(h||u||f){let d=Math.max(a,l);for(let g=1;g<=(f?d:d-1);g++){let _=r.clone().lerp(o,g/d),m=Nr[Math.round(_.x+3.5)]+Math.round(4.5-_.z);if(Cn[m]){uy(Ot,m);return}}}}if(s.length>1)return oa("Promote pawn",s.map(r=>[Ri[r.promotion],()=>kt.attempt(r)]));if(s.length)return kt.attempt(s[0]);Ot=t!=Ot&&vt.get(t)?.color==vt.turn()?t:null,Lr=Ot?vt.moves({square:Ot,verbose:!0}):[],Ot&&(kt.match.start(),Ii(480,720,.14,.05)),tf(),ECFX.render()};var kt=Ef({initial:vt,board:()=>vt,swap:i=>{vt=i},busy:()=>!!mn,play:um,menu:oa,sound:Ii,skip:()=>mn?.(!0),reset:nf,refresh:()=>{tf(),ECFX.render()},select:i=>{Ot=i,Lr=i?vt.moves({square:i,verbose:!0}):[]}});wt("#sound").onclick=i=>{ea=!ea,i.target.textContent=ea?"\xD7":"\u266B",Ii(330,660,.3)};wt("#view").onclick=()=>{mn||($u=!$u,ef(),ECFX.render())};wt("#help").onclick=()=>oa("How to play",[["Close"]])||is.querySelector("h2").insertAdjacentHTML("afterend",'<p>Tap a piece, then a teal dot to move or a red ring to capture.</p><p>New game sets the time per side. Select a piece to start. Only moves in progress stop the clock automatically. Pause time is shared, up to five minutes per game. Switching modes uses the same allowance. Menus and chat leave the clock running.</p><p>Capture points show material taken. Win by checkmate or time. Scores include completed matches on this device.</p><p>Tap a portrait to change your name and avatar. Tap Taunts to throw a sticker at your opponent or open Quick phrases. Online, chat and taunts reach your opponent live. CPU replies are scripted. In 2 players, select the sender. Choose Modes to switch games. Match boards stay here until you reload.</p><p>Tap the difficulty beside Modes to adjust the CPU, even during a game.</p><p>Solve It \xB7 Play White. Use Hint to reveal the piece, then Show move for the destination. In mate in two, Black replies automatically.</p><p>Puzzle Rush \xB7 Find as many mates in one as you can in 90 seconds. Three mistakes end the run.</p><p>\u25C8 Camera &nbsp; \xB7 &nbsp; \u266B Sound</p><details><summary>Download sprite sheets</summary><p class="downloads"><a href="avatars.png" download>Avatars</a><a href="taunts.png" download>Taunts</a><a href="impacts.webp" download>Impact frames</a></p></details>');var cm=["p","n","b","r","q","k"],Ju=i=>Math.max(0,Math.min(1,i)),Rr=i=>Ju(i)**2*(3-2*Ju(i)),Vs=new Lo(16746547,0,6);Pn.add(Vs);function sf(i="Moves"){if(mn||Ac()&&vt.turn()==="b"&&!vt.isGameOver()&&!kt.match.over())return;let e=i==="Scenes"?[["The royal parade \xB7 All six",hy],["Knight \xB7 Over the pawns",()=>Gs("n","pass")],["Bishop \xB7 Part the ranks",()=>Gs("b","pass")],["King & rook \xB7 Castling",()=>Gs("k","pass")],["Rook \xB7 Through the gate",()=>Gs("r","pass")]]:cm.map(n=>[Zu[n]+"   "+Ri[n]+" \xB7 3 "+i.toLowerCase(),()=>cy(n,i)]);i==="Attacks"&&e.unshift(["\u25B6  Play all six attacks",()=>hm(0)]),oa("Piece animations",e.concat([["Close"]])),i==="Attacks"&&is.querySelector("button").classList.add("gold");let t=document.createElement("div");t.className="tabs";for(let n of["Moves","Attacks","Scenes"]){let s=document.createElement("button");s.textContent=n,s.setAttribute("aria-pressed",i===n),s.onclick=()=>{is.close(),sf(n)},t.append(s)}is.querySelector("h2").after(t)}wt("#demo").onclick=()=>mn&&kt.puzzle()?mn(!0):kt.center(()=>sf("Attacks"));var rm=[["n",0],["r",1],["p",2],["b",0],["q",2],["k",0]];function hm(i){let[e,t]=rm[i];Gs(e,"Attacks",t,i+1<rm.length?()=>hm(i+1):null)}function cy(i,e){let t=(e==="Moves"?gc:Au)[i];oa(Ri[i]+" \xB7 "+e,[["Shuffle",()=>Gs(i,e)],...t.map((n,s)=>[s+1+" \xB7 "+n,()=>Gs(i,e,s)]),["\u2039 Back",()=>sf(e)],["Close"]])}function Gs(i,e,t,n){let s=e==="Attacks",r=e==="pass";ln.clear(),Cn={};let[o,a]=s?[{n:"c4",r:"e3",q:"c3",b:"c3",k:"d4",p:"d4"}[i],"e5"]:{p:["d2","d4"],n:["d2","f3"],r:["b4","g4"],q:["b3","f7"],b:["b2","f6"],k:r?["e1","g1"]:["d4","e4"]}[i];Pr(o,i,"w");let l={p:"r",n:"b",b:"n",r:"r",q:"q",k:"p"}[i];s&&Pr(a,l,"b"),r&&({n:["c2","d3","e2","e3","f2","c3"],r:["c3","c5","d3","d5","e3","e5","f3","f5"],b:["c2","b3","c4","d3","e4","d5","e6","f5"],k:["e2","f2","g2","h2"]}[i].forEach(h=>Pr(h,"p","w")),i==="k"&&Pr("h1","r","w")),um({from:o,to:a,piece:i,captured:s?l:null,castle:r&&i==="k"},!0,t,n)}function Pc(i,e){wt("#call").innerHTML=i+"<small>"+e+"</small>"}function rf(i,e,t,n,s){ECON.keepChat()||kt.match.closeChat(),kt.match.controls(!1),ra.clear(),wt("#demo").disabled=!0,wt("#undo").disabled=!0,wt("#mode").disabled=!0,wt("#level").disabled=!0,wt("#view").disabled=!0,wt("#reset").disabled=!0,wt("#help").disabled=!0,e?document.body.classList.add("film"):kt.puzzle()&&(wt("#demo").disabled=!1,wt("#demo").textContent="Skip move \u203A");let r;function o(l=!1){if(mn===o){if(mn=null,Vs.intensity=0,Ko(),document.body.classList.remove("film"),wt("#mode").disabled=!1,wt("#level").disabled=!1,wt("#view").disabled=!1,wt("#reset").disabled=!1,wt("#help").disabled=!1,s&&!l){s();return}kt.match.controls(!0),n&&n(),nf()}}mn=o;function a(l){if(mn!==o)return;r||(r={last:l,elapsed:0}),r.elapsed+=Math.min(l-r.last,136),r.last=l;let c=Ju(r.elapsed/i);t(c);for(let h of ln.children){if(h.breakup){for(let f of h.rig.limbs)f.contact&&(f.contact.visible=!1);continue}for(let f of h.rig.limbs)if(f.contact){let d=f.contact;if(d.visible=f.hip.visible&&h.position.y<.18&&h.visible,d.visible){let g=h.worldToLocal(f.ankle.getWorldPosition(new An)),_=1-Rr((g.y*h.scale.x+h.position.y-.094)/.16);d.scale.setScalar(.405*_*f.hip.scale.x),d.position.set(g.x,.009,g.z)}}let u=h.children[1];u.visible=Math.abs(h.rotation.x)+Math.abs(h.rotation.z)<.03,h.position.y>.001?(u.position.y=.006-h.position.y,u.scale.setScalar(1/(1+.42*h.position.y))):(u.position.y=.006,u.scale.setScalar(1))}ECFX.render(),c>=1?o():ECFX.raf(a)}ECFX.raf(a)}wt("#skip").onclick=()=>mn?.(!0);function hy(){ln.clear(),Cn={};let i=cm.map((t,n)=>{let s=(n-2.5)*1.33,r=new An(s,0,-1.25),o=new An(s,0,1.25),a=Nr[n+1]+"6";Pr(a,t,"w");let l=Cn[a];return l.position.copy(r),{g:l,from:r,to:o,x:s,variant:Cu(t,!1,!0)}}),e=null;rf(16200,!0,t=>Gp(i,yt,t,ia,Dr,(n,s)=>{e!==n&&(Pc(Ri[n],gc[n][s]),e=n,Ii(360,540,.29,.043))}))}function uy(i,e){let t=zn(i),n=zn(e),s=Cn[i],r=Cn[e],o=Ou(ln,t,n,[s,r]),a=o.along;Pc("Path blocked",Ri[r.userData.t]+" on "+e+" \xB7 Choose another route");let l=[1,-1].map(f=>{let d=o.side.clone().multiplyScalar(f),g=n.clone().addScaledVector(d,.39),_=4.4-Math.max(Math.abs(g.x),Math.abs(g.z));for(let m of ln.children)m!==r&&m!==s&&(_=Math.min(_,m.position.distanceTo(g)));return{axis:d,room:_}}).sort((f,d)=>d.room-f.room),{axis:c,room:h}=l[0],u=h>.88?.38:h>.66?.23:.12;Ii(280,143,.31,.07),s.moving=r.moving=!0,rf(970,!1,f=>{let d=Rr(f/.29)*(1-Rr((f-.71)/.29)),g=Rr((f-.14)/.31)*(1-Rr((f-.55)/.31));On(s,a,d,0,0,.62*d),r.rig.length=u/r.rig.root.scale.x,On(r,c,d,g<=.5?Math.sqrt(g*.5):1-Math.sqrt((1-g)*.5),2,.43*g,0,.09*d),r.position.copy(n).addScaledVector(c,u*g),s.rig.body.rotation.x+=.17*g,s.rig.head.rotation.y+=Math.sin(2*Math.PI*f)*.24*d,r.rig.head.rotation.y+=.29*Math.sin(f*Math.PI*5)*d,Vs.position.copy(r.position),Vs.position.y=.78,Vs.color.set(16726034),Vs.intensity=d*2.5})}function um(i,e=!1,t,n){if(!e&&!kt.move())return;e||ECON.played(i);let s=!!i.captured,r=i.piece,o=zn(i.from),a=zn(i.to),l=i.flags?.includes("e")?i.to[0]+i.from[1]:i.to,c=zn(l),h=Cn[i.from],u=Cn[l],f={};s&&(h.moving=u.moving=!0);let d=i.castle||i.isKingsideCastle?.()||i.isQueensideCastle?.(),g=i.from[1],_=i.to[0]==="g",m=(_?"h":"a")+g,p=d?Cn[m]:null,y=Ou(ln,o,d?zn(m):c,[h,u,p]),M=t??Cu(r,s,e),v=Cp(s,d,r,y),T=v||e,E=v||e&&y.packed,R=(s?Au:gc)[r][M],b=(s?nm(r,2,M,y.obstacle):d?3e3:(r==="n"&&y.obstacle?1610:1500))*(e&&!s?1.24:1)*ECFX.speed();!e&&!d&&(y.ranks=y.ranks.filter(x=>x.under)),s?Pc(R,Ri[r]+" \xD7 "+Ri[i.captured]):Pc(d?"Castling":R,d?"King & rook":Ri[r]+" \xB7 "+i.from+" \u2192 "+i.to),rf(b,T,x=>{ECFX.move(i,x,h,u,c,a,r,s);if(E&&y.packed&&kp(y,s&&r==="n"&&y.obstacle?Math.max(0,(x-.48)/.52):x,r),s)im({u:x,t:r,att:h,foe:u,from:o,to:a,target:c,home:ia,aim:Dr,camera:yt,actors:ln,flash:Vs,beep:Ii,state:f,plan:y,variant:M});else{let w=h;d?w={position:Vp(h,p,o,a,zn(m),zn((_?"f":"d")+g),x,M),userData:h.userData}:Er(h,r,o,a,x,e,y.obstacle&&y.clearance,M),v&&zp({camera:yt,plan:y,g:w,u:x,home:ia,aim:Dr,show:e,castle:d}),Yo({g:h,camera:yt,v:M,u:x,state:f,elapsed:b*x})}if(h.footfall>0&&h.footfall!==f.last){let w={p:168,b:148,n:116,r:79,k:108,q:164}[r]*(h.footfall%2?1.08:.94);Ii(w,42,r==="r"?.133:.081,r==="r"?.092:.055,"triangle"),Ii(w*2.4,w,.043,.019)}f.last=h.footfall},e?null:()=>kt.commit(i),n)}window.ECGAME={kt,board:()=>vt,relayout:ef,busy:()=>!!mn,skip:()=>mn?.(!0),menu:oa,sound:Ii,showcase:sf,render:()=>ECFX.render(),toggleView:()=>wt("#view").onclick(),camHigh:()=>$u,muted:()=>ea,refresh:()=>{tf();ECFX.render()}};nf();window.addEventListener("resize",()=>{mn||ECFX.render()});function fy(){let i=Ir.getContext("2d"),e,t;function n(o){let a=o.clone().project(yt);return[(a.x+1)*e/2,(1-a.y)*t/2]}function s(o,a,l,c,h){i.fillStyle=h,i.beginPath();let u=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([f,d])=>new An(o+l*f/2,c,a+l*d/2).applyMatrix4(yt.matrixWorldInverse));for(let f=0;f<4;f++){let _=function(m){let p=m.clone().applyMatrix4(yt.projectionMatrix);i.lineTo((1+p.x)*e/2,(1-p.y)*t/2)},d=u[f],g=u[(f+1)%4];d.z<=-.1&&_(d),d.z<=-.1!=g.z<=-.1&&_(d.clone().lerp(g,(-.1-d.z)/(g.z-d.z)))}i.closePath(),i.fill()}function r(o){return t*1.69/Math.max(.1,-o.clone().applyMatrix4(yt.matrixWorldInverse).z)}return{shadowMap:{},setSize(o,a){e=o,t=a},setPixelRatio(o){Ir.width=e*o,Ir.height=t*o,i.setTransform(o,0,0,o,0,0)},render(){yt.updateMatrixWorld(),Pn.updateMatrixWorld(),i.clearRect(0,0,e,t),s(0,0,8.5,-.31,"#875131"),s(0,0,8.5,-.26,"#221219"),s(0,0,8.5,0,"#e7b66b"),s(0,0,8.44,0,"#301c21");for(let l=0;l<8;l++)for(let c=0;c<8;c++)s(l-3.5,c-3.5,1,0,(l+c)%2?"#493842":"#dcbf98");if(i.textAlign="center",i.font="bold "+Math.max(7,r(new An)*.14)+"px Georgia",i.fillStyle="#ffe5b6",!document.body.classList.contains("film"))for(let l=0;l<8;l++)i.fillText(Nr[l].toUpperCase(),...n(new An(l-3.5,0,4.14))),i.fillText(8-l,...n(new An(-4.12,0,l-3.46)));for(let l of ra.children){let c=l.position,h=l.material.color.getStyle();if(l.geometry==Qu)i.globalAlpha=.65,s(c.x,c.z,.99,0,h),i.globalAlpha=1;else{i.beginPath();let u=r(c)*(l.geometry==Cc?.43:.13);i.ellipse(...n(c),u,u*.8,0,0,ta*2),i.fillStyle=i.strokeStyle=h,i.lineWidth=4,l.geometry==Cc?i.stroke():i.fill()}}let o=document.body.classList.contains("film"),a=ln.children.filter(l=>l.visible&&l.scale.x>.02).sort((l,c)=>l.position.clone().applyMatrix4(yt.matrixWorldInverse).z-c.position.clone().applyMatrix4(yt.matrixWorldInverse).z);for(let l of a){if(l.breakup){for(let{node:g,radius:_}of l.breakup.parts){let m=l.position.clone().add(g.position),p=m.y;m.y=.008;let[y,M]=n(m),v=r(m)*_*1.79;i.save(),i.translate(y,M),i.scale(v,.48*v);let T=i.createRadialGradient(0,0,0,0,0,1);T.addColorStop(0,"#150b11df"),T.addColorStop(1,"#150b1100"),i.globalAlpha=l.breakup.opacity/(1+Math.max(0,p-_)*3.5),i.fillStyle=T,i.fillRect(-1,-1,2,2),i.restore()}continue}let c=l.position.clone();c.y=.01;let[h,u]=n(c),f=r(c)*l.scale.x;for(let g of l.rig.limbs)if(g.hip.visible){let _=new An().setFromMatrixPosition(g.ankle.matrixWorld),m=(1-Rr((_.y-.094)/.16))*g.hip.scale.x;if(m>.02){_.y=.007;let[p,y]=n(_);i.save(),i.translate(p,y),i.scale(f*.172,f*.11);let M=i.createRadialGradient(0,0,.22,0,0,1);M.addColorStop(0,"#12090bd0"),M.addColorStop(1,"#12090b00"),i.fillStyle=M,i.globalAlpha=m,i.fillRect(-1,-1,2,2),i.restore()}}i.save(),i.translate(h,u),i.scale(f*.55,f*.55*Math.max(.27,Math.abs(yt.position.y)/yt.position.distanceTo(c)));let d=i.createRadialGradient(0,0,.15,0,0,1);d.addColorStop(0,"#190c13ca"),d.addColorStop(1,"#190c1300"),i.globalAlpha=(l.rig.limbs[0].hip.visible?.56:1)/(1+l.position.y*2),i.fillStyle=d,i.fillRect(-1,-1,2,2),i.restore()}i.imageSmoothingQuality=o?"low":"medium";for(let l of a)$p(i,l,yt,e,t,o||l.yielding||l.moving||!!(l.position.y||l.rotation.y||l.position.x%1!=.5&&l.position.x%1!=-.5||Math.abs(l.position.z%1)!=.5))}}}})();
/*! Bundled license information:

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

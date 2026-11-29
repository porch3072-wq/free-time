// ==UserScript==
// @name         빈 시간 찾기
// @namespace    https://github.com/porch3072-wq/free-time
// @version      1.0.2
// @description  스케줄표에서 원하는 조건의 빈 시간을 찾아 달력에 색칠해요
// @match        *://smmate.com/*
// @match        *://*.smmate.com/*
// @grant        none
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/porch3072-wq/free-time/main/free-time.user.js
// @downloadURL  https://raw.githubusercontent.com/porch3072-wq/free-time/main/free-time.user.js
// ==/UserScript==

(() => {
  const openFinder = () => {
    const main=async()=>{
    const PAR=6,WAIT=400,DAY_TO=19*60,SKIP_WEEKDAYS=[1,2],KEY="ffLastResult";
    const OP=window.opener;
    const p2=n=>String(n).padStart(2,"0");
    const ns=s=>(s||"").replace(/\s/g,"");
    const hm=t=>`${p2(Math.floor(t/60))}:${p2(t%60)}`;
    const sleep=ms=>new Promise(r=>setTimeout(r,ms));
    const esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[c]);
    const W="일월화수목금토";
    document.title="빈 시간 찾기";
    const st=document.createElement("style");
    st.textContent="body{font-family:'Malgun Gothic',sans-serif;font-size:13px;margin:0;background:#fafafa}#bar{position:sticky;top:0;background:#fff;border-bottom:1px solid #ddd;padding:8px 12px;z-index:5;display:flex;gap:6px;align-items:center;flex-wrap:wrap}#bar button{padding:4px 12px;font-size:13px;cursor:pointer}#info{margin-left:8px;color:#333}#wrap{display:flex;gap:14px;padding:10px 12px;align-items:flex-start}#cals{display:flex;flex-wrap:wrap;gap:12px;flex:0 0 auto;max-width:560px}#list{flex:1;column-width:240px;column-gap:14px}.day{break-inside:avoid;margin:0 0 8px;padding:6px 8px;border-left:4px solid #43a047;background:#f1f8f1;border-radius:4px}.day.err{border-color:#bbb;background:#f3f3f3}.day b{display:block;margin-bottom:2px}.row{display:flex;gap:8px}.row .r{min-width:80px;color:#2e7d32;font-weight:bold}.row .m{color:#888}.cal{background:#fff;border:1px solid #ddd;border-radius:6px;padding:6px}.cal .t{text-align:center;font-weight:bold;margin-bottom:3px}.grid{display:grid;grid-template-columns:repeat(7,26px);gap:2px;font-size:11px;text-align:center}.grid div{line-height:22px;border-radius:3px}#form{max-width:460px;margin:30px auto;padding:18px 22px;font-size:15px;line-height:2.1;background:#fff;border:2px solid #555;border-radius:12px}#legend{color:#888;font-size:12px;padding:0 12px 10px}";
    document.head.appendChild(st);
    let painted=[],results=[],opt=null,runId=0,paused=false,stopped=false,queue=[],cnt=0,total=0,saved=false;
    const curYM=doc=>{const sels=[...doc.querySelectorAll("select")];const ms=sels.find(s=>s.options.length===12&&/^\d{1,2}$/.test(s.value));const ys=sels.find(s=>/^20\d\d$/.test(s.value));return ms&&ys?{y:+ys.value,m:+ms.value}:null;};
    const calTableOf=doc=>[...doc.querySelectorAll("table")].filter(t=>!t.querySelector("table")&&/일월화수목금토/.test(ns(t.textContent)))[0];
    const dayCellOf=(ct,d)=>{if(!ct)return null;const cells=[...ct.querySelectorAll("td")].filter(td=>ns(td.textContent)===String(d));if(!cells.length)return null;return d<15?cells[0]:cells[cells.length-1];};
    const colorOf=o=>o.err?"#bbb":o.gaps.length?"#a5d6a7":"#ef9a9a";
    const msgOf=o=>o.err?o.err:o.gaps.length?o.gaps.map(g=>`${g.room} ${g.from}~${g.to}`+(g.mu?` (메이크업 ${g.mu})`:"")).join(", "):"빈 곳 없음";
    const paint=()=>{
     try{
      painted.forEach(c=>{try{c.style.removeProperty("background");c.style.removeProperty("outline");c.title="";}catch(e){}});painted=[];
      if(!OP||OP.closed)return;
      const doc=OP.document,ym=curYM(doc),ct=calTableOf(doc);
      if(!ym||!ct)return;
      results.filter(o=>o.y===ym.y&&o.m===ym.m).forEach(o=>{const c=dayCellOf(ct,o.d);if(!c)return;c.style.setProperty("background",colorOf(o),"important");c.style.setProperty("outline","2px solid #333","important");c.title=msgOf(o);painted.push(c);});
     }catch(e){}
    };
    setInterval(paint,1000);
    const render=()=>{
     if(!opt)return;
     const sorted=[...results].sort((p,q)=>(p.y-q.y)||(p.m-q.m)||(p.d-q.d));
     const hit=sorted.filter(o=>o.gaps&&o.gaps.length).length;
     const state=saved?"📂 저장된 결과":stopped?(cnt<total?"⏹ 중지됨":"✔ 완료"):cnt>=total?"✔ 완료":paused?"⏸ 일시정지 중":"⏳ 확인 중...";
     const WHAT=opt.mode==="B"?`${hm(opt.s)}~${hm(opt.e)} 비는 곳`:`${opt.min}분 이상 빈 곳 (${opt.ab?"10:00":"10:20"}~19:00)`;
     const ROOMS=(opt.x9?"1-돌1~7-대, 9-+주, 10-빌+주":"1-돌1~7-대")+(opt.ab?", 아반포함":"")+(opt.mu90?", 직전 1시간30분 메이크업+피팅 여유":opt.mu60?", 직전 1시간 메이크업 여유":"");
     document.getElementById("info").innerHTML=`<b>${opt.a[0]}.${opt.a[1]} ~ ${opt.b[0]}.${opt.b[1]} · ${esc(WHAT)}</b> <span style="color:#777">(${esc(ROOMS)}, 월·화 제외)</span> &nbsp; ${state} ${cnt}/${total} · 빈 곳 있는 날 <b>${hit}일</b>`;
     const byKey={};results.forEach(o=>{byKey[`${o.y}-${o.m}-${o.d}`]=o;});
     let h="";
     for(let y=opt.a[0],m=opt.a[1];y*12+m<=opt.b[0]*12+opt.b[1];m===12?(y++,m=1):m++){
      const first=new Date(y,m-1,1).getDay(),last=new Date(y,m,0).getDate();
      let g=`<div class="cal"><div class="t">${y}년 ${m}월</div><div class="grid">`+[...W].map((w,i)=>`<div style="color:${i===0?"#d32f2f":i===6?"#1565c0":"#555"};font-weight:bold">${w}</div>`).join("");
      for(let i=0;i<first;i++)g+=`<div></div>`;
      for(let d=1;d<=last;d++){
       const wd=new Date(y,m-1,d).getDay(),o=byKey[`${y}-${m}-${d}`];
       let bg="#fff",fg="#333",bd="1px solid #ddd",tip="확인 전";
       if(SKIP_WEEKDAYS.includes(wd)){bg="#f3f3f3";fg="#bbb";tip="제외";}
       else if(o){bg=colorOf(o);tip=msgOf(o);if(o.err){fg="#333";}else if(o.gaps.length){fg="#1b5e20";bd="1px solid #43a047";}else fg="#7f1d1d";}
       g+=`<div title="${esc(tip)}" style="background:${bg};color:${fg};border:${bd};font-weight:${o&&o.gaps&&o.gaps.length?"bold":"normal"}">${d}</div>`;
      }
      h+=g+`</div></div>`;
     }
     document.getElementById("cals").innerHTML=h;
     const shown=sorted.filter(o=>o.err||o.gaps.length);
     let l="";
     if(!shown.length&&cnt)l=`<div style="color:#888">아직 빈 곳 있는 날이 없어요.</div>`;
     shown.forEach(o=>{
      const dd=`${o.m}/${o.d}(${W[new Date(o.y,o.m-1,o.d).getDay()]})`;
      if(o.err){l+=`<div class="day err"><b>❓ ${dd}</b><div style="color:#777">${esc(o.err)}</div></div>`;return;}
      l+=`<div class="day"><b>✅ ${dd}</b>`+o.gaps.map(g=>`<div class="row"><span class="r">${esc(g.room)}</span><span>${g.from} ~ ${g.to}</span><span class="m">(${g.min}분)</span></div>`+(g.mu?`<div style="color:#6a1b9a;font-size:12px;padding-left:4px">↳ 메이크업 ${esc(g.mu)}</div>`:"")).join("")+`</div>`;
     });
     document.getElementById("list").innerHTML=l;
     paint();
    };
    const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({opt,results:results.map(({y,m,d,err,gaps})=>({y,m,d,err,gaps})),cnt,total,at:Date.now()}));}catch(e){}};
    const showForm=prev=>{
     document.body.innerHTML="";
     let ym0={y:new Date().getFullYear(),m:new Date().getMonth()+1};
     try{ym0=curYM(OP.document)||ym0;}catch(e){}
     const ymOpts=()=>{let h="";for(let y=ym0.y-1;y<=ym0.y+1;y++)for(let m=1;m<=12;m++)h+=`<option value="${y}-${m}">${y}년 ${m}월</option>`;return h;};
     const tOpts=sel=>{let h="";for(let t=9*60;t<=21*60;t+=10){const H=Math.floor(t/60),mm=t%60;h+=`<option value="${t}"${t===sel?" selected":""}>${p2(H)}:${p2(mm)}${H>12?` (오후 ${H-12}:${p2(mm)})`:""}</option>`;}return h;};
     let minOpts="";for(let v=10;v<=300;v+=10)minOpts+=`<option value="${v}"${v===60?" selected":""}>${v}분</option>`;
     let last=null;try{last=JSON.parse(localStorage.getItem(KEY)||"null");}catch(e){}
     const f=document.createElement("div");f.id="form";
     f.innerHTML=`<b>빈 시간 찾기</b> (월·화 제외)<br>찾는 방법: <select id="ff-mode"><option value="A">① 필요한 시간으로 찾기</option><option value="B">② 원하는 시간대로 찾기</option></select><br>시작: <select id="ff-a">${ymOpts()}</select><br>끝: <select id="ff-b">${ymOpts()}</select><br><div id="ff-pa">필요한 시간: <select id="ff-m">${minOpts}</select> 이상 (<span id="ff-win">10:20</span>~19:00 안에서)</div><div id="ff-pb" style="display:none">시간대: <select id="ff-s">${tOpts(16*60+50)}</select> ~ <select id="ff-e">${tOpts(18*60)}</select> 이 비는 곳</div><label><input type="checkbox" id="ff-x9"> 9-+주, 10-빌+주도 포함</label><br><label><input type="checkbox" id="ff-ab"> 아반포함 (10:00부터 확인)</label><br><label><input type="checkbox" id="ff-mu60"> 1시간 여유 (메이크업)</label><br><label><input type="checkbox" id="ff-mu90"> 1시간30분 여유 (메이크업+피팅)</label><br><button id="ff-go" style="padding:4px 16px">찾기</button> <button id="ff-x">취소</button>`+(last?` <button id="ff-last">📂 지난 결과 보기</button><div style="font-size:12px;color:#888">지난 결과: ${new Date(last.at).toLocaleString()}</div>`:"");
     document.body.appendChild(f);
     const q=id=>f.querySelector("#"+id);
     const setMode=()=>{const b=q("ff-mode").value==="B";q("ff-pa").style.display=b?"none":"";q("ff-pb").style.display=b?"":"none";};
     q("ff-mode").onchange=setMode;
     q("ff-ab").onchange=()=>{q("ff-win").textContent=q("ff-ab").checked?"10:00":"10:20";};
     q("ff-a").value=`${ym0.y}-${ym0.m}`;q("ff-b").value=`${ym0.y}-${ym0.m}`;
     if(prev){q("ff-a").value=prev.a.join("-");q("ff-b").value=prev.b.join("-");q("ff-m").value=prev.min;q("ff-s").value=prev.s;q("ff-e").value=prev.e;q("ff-x9").checked=prev.x9;q("ff-ab").checked=prev.ab;q("ff-mu60").checked=!!prev.mu60;q("ff-mu90").checked=!!prev.mu90;q("ff-mode").value=prev.mode;q("ff-win").textContent=prev.ab?"10:00":"10:20";setMode();}
     q("ff-x").onclick=()=>{if(opt)layout();else window.close();if(opt)render();};
     if(last)q("ff-last").onclick=()=>{opt=last.opt;results=last.results;cnt=last.cnt;total=last.total;saved=true;stopped=true;layout();render();};
     q("ff-go").onclick=()=>{
      const o={a:q("ff-a").value.split("-").map(Number),b:q("ff-b").value.split("-").map(Number),min:+q("ff-m").value,mode:q("ff-mode").value,s:+q("ff-s").value,e:+q("ff-e").value,x9:q("ff-x9").checked,ab:q("ff-ab").checked,mu60:q("ff-mu60").checked,mu90:q("ff-mu90").checked};
      if(o.a[0]*12+o.a[1]>o.b[0]*12+o.b[1]){alert("시작 달이 끝 달보다 뒤예요.");return;}
      if(o.mode==="B"&&o.e<=o.s){alert("끝 시간이 시작 시간보다 뒤여야 해요.");return;}
      start(o);
     };
    };
    const layout=()=>{
     document.body.innerHTML=`<div id="bar"><button id="b-p">⏸ 일시정지</button><button id="b-s">⏹ 중지</button><button id="b-a">🔁 조건 바꿔 다시 찾기</button><button id="b-c">닫기</button><span id="info"></span></div><div id="wrap"><div id="cals"></div><div id="list"></div></div><div id="legend">달력 색: 초록=있음 / 빨강=없음 / 진회색=확인 실패 / 흐린 칸=월·화 제외 · 날짜에 마우스를 올리면 빈 시간이 보여요 · 이 창은 원래 페이지를 새로고침하거나 이동해도 남아 있어요</div>`;
     const b=id=>document.getElementById(id);
     b("b-p").onclick=()=>{paused=!paused;b("b-p").textContent=paused?"▶ 계속":"⏸ 일시정지";render();};
     b("b-s").onclick=()=>{stopped=true;queue.length=0;paused=false;render();};
     b("b-a").onclick=()=>{stopped=true;queue.length=0;runId++;showForm(opt);};
     b("b-c").onclick=()=>{stopped=true;queue.length=0;painted.forEach(c=>{try{c.style.removeProperty("background");c.style.removeProperty("outline");}catch(e){}});window.close();};
     if(stopped){b("b-p").style.display="none";b("b-s").style.display="none";}
    };
    const start=async o=>{
     const myRun=++runId;
     opt=o;results=[];cnt=0;paused=false;stopped=false;saved=false;
     let doc,href;
     try{doc=OP.document;href=OP.location.href;}catch(e){alert("원래 스케줄 페이지를 찾을 수 없어요. 스케줄 페이지에서 북마크를 다시 눌러 주세요.");return;}
     const DAY_FROM=o.ab?10*60:10*60+20;
     const ym=curYM(doc)||{y:new Date().getFullYear(),m:new Date().getMonth()+1};
     const urlFrom=el=>{
      for(let e=el;e&&e.getAttribute&&e!==doc.body;e=e.parentElement){
       const h=e.getAttribute("href");
       if(h&&!/^javascript:|^#$/i.test(h))return new URL(h,href).href;
       const js=[e.getAttribute("onclick")||"",h||""].join(" ");
       const m=js.match(/['"]([^'"]*(\?|\.php|\.asp|\.jsp|\.html?|\/)[^'"]*)['"]/);
       if(m)return new URL(m[1],href).href;
      }
      return null;
     };
     const fmts=[[/20\d\d-\d\d-\d\d/,(y,m,d)=>`${y}-${p2(m)}-${p2(d)}`],[/20\d\d\/\d\d\/\d\d/,(y,m,d)=>`${y}/${p2(m)}/${p2(d)}`],[/20\d\d\.\d\d\.\d\d/,(y,m,d)=>`${y}.${p2(m)}.${p2(d)}`],[/20\d\d[01]\d[0-3]\d/,(y,m,d)=>`${y}${p2(m)}${p2(d)}`]];
     const baseCell=dayCellOf(calTableOf(doc),10);
     const base=(baseCell&&urlFrom(baseCell.querySelector("a,[onclick]")||baseCell))||href;
     const makeUrl=(y,m,d)=>{
      for(const [re,f] of fmts)if(re.test(base))return base.replace(re,f(y,m,d));
      if(baseCell){
       const u=new URL(base);const keys={};
       for(const [k,v] of u.searchParams){if(+v===ym.y&&/^20\d\d$/.test(v))keys.y=k;else if(+v===ym.m&&!keys.m)keys.m=k;else if(+v===10)keys.d=k;}
       if(keys.y&&keys.m&&keys.d){const pad=(k,v)=>u.searchParams.get(k).length===2?p2(v):String(v);u.searchParams.set(keys.y,y);u.searchParams.set(keys.m,pad(keys.m,m));u.searchParams.set(keys.d,pad(keys.d,d));return u.href;}
      }
      return null;
     };
     const dates=[];
     for(let y=o.a[0],m=o.a[1];y*12+m<=o.b[0]*12+o.b[1];m===12?(y++,m=1):m++){const last=new Date(y,m,0).getDate();for(let d=1;d<=last;d++){if(!SKIP_WEEKDAYS.includes(new Date(y,m-1,d).getDay()))dates.push([y,m,d]);}}
     total=dates.length;
     layout();
     if(!makeUrl(ym.y,ym.m,1)){stopped=true;layout();render();document.getElementById("list").innerHTML=`<div class="day err"><b>❓ 날짜 주소 모양을 알아내지 못했어요.</b>달력에서 날짜 하나를 눌렀을 때 주소창 주소를 알려주세요.</div>`;console.log("base:",base);return;}
     render();
     const toMin=t=>{const m=t.match(/^(\d{1,2}):(\d{2})$/);if(!m)return null;let h=+m[1];if(h<8)h+=12;return h*60+ +m[2];};
     const isEmpty=td=>{const v=(td.innerText||td.textContent||"").replace(/\d{1,2}:\d{2}/g,"").replace(/[\s\-~:·.,]/g,"");return v==="";};
     const loadFrame=url=>new Promise(res=>{
      const f=document.createElement("iframe");
      f.style.cssText="position:fixed;left:-30000px;top:0;width:2200px;height:4000px;border:0;visibility:hidden";
      let fin0=false;const fin=async()=>{if(fin0)return;fin0=true;await sleep(WAIT);res(f);};
      f.onload=fin;setTimeout(fin,15000);f.src=url;document.documentElement.appendChild(f);
     });
     const check=d=>{
      const leaf=[...d.querySelectorAll("td,th")].filter(c=>!c.querySelector("td"));
      const rect=new Map(leaf.map(c=>[c,c.getBoundingClientRect()]));
      const find=re=>leaf.find(c=>re.test(ns(c.textContent)));
      const a=find(/^1-돌1/),b=find(/^7-대/);
      if(!a||!b)return{err:"'1-돌1' / '7-대(주말)' 칸을 못 찾음"};
      const ra=rect.get(a),rb=rect.get(b);
      const extra=o.x9?leaf.filter(h=>Math.abs(rect.get(h).top-ra.top)<3&&/^(9|10)-/.test(ns(h.textContent))):[];
      if(o.x9&&extra.length<2)return{err:"'9-+주' / '10-빌+주' 칸을 못 찾음"};
      const R7=rb.right,L=ra.left,R=Math.max(R7,...extra.map(h=>rect.get(h).right)),T=ra.bottom;
      const cols=leaf.filter(h=>{const r=rect.get(h),x=r.left+r.width/2;return Math.abs(r.top-ra.top)<3&&x>=L&&x<=R&&ns(h.textContent)&&(x<=R7||extra.includes(h));}).map(h=>({name:ns(h.textContent).slice(0,12),r:rect.get(h)}));
      const times=leaf.map(c=>({c,r:rect.get(c),t:toMin(ns(c.textContent))})).filter(x=>x.t!=null&&x.r.right<=L+2&&x.r.top>=T-2).sort((x,y)=>x.r.top-y.r.top);
      if(!times.length)return{err:"왼쪽 시간 칸(09:00 같은)을 못 찾음"};
      times.forEach((x,i)=>{const nx=times[i+1];x.end=nx&&nx.t>x.t?nx.t:x.t+10;});
      const body=leaf.filter(c=>{const r=rect.get(c);return r.top>=T-2&&r.left>=L-2&&r.right<=R+2;});
      const cellAt=(mine,x)=>{const my=x.r.top+x.r.height/2;return mine.find(c=>{const r=rect.get(c);return my>=r.top&&my<=r.bottom;});};
      const P=o.mu90?90:o.mu60?60:0;
      let muFree=null;
      if(P){
       let mh=leaf.filter(h=>Math.abs(rect.get(h).top-ra.top)<3&&/^1[23]-/.test(ns(h.textContent)));
       if(!mh.length)mh=leaf.filter(h=>/^1[23]-/.test(ns(h.textContent))&&rect.get(h).top<=T+2);
       if(!mh.length)return{err:"'12-' / '13-' 메이크업 칸을 못 찾음"};
       const below=leaf.filter(c=>rect.get(c).top>=T-2);
       const muCols=mh.map(h=>{const r=rect.get(h),mx=r.left+r.width/2;return{name:ns(h.textContent).slice(0,12),mine:below.filter(c=>{const q=rect.get(c);return mx>=q.left&&mx<=q.right;})};});
       muFree=(a,b)=>{
        const need=times.filter(x=>x.t<b&&x.end>a);
        if(!need.length||need[0].t>a||need[need.length-1].end<b||!need.every((x,i)=>!i||need[i-1].end===x.t))return null;
        return muCols.find(k=>need.every(x=>{const c=cellAt(k.mine,x);return c&&isEmpty(c);}))||null;
       };
      }
      const gaps=[];
      if(o.mode==="B"){
       const need=times.filter(x=>x.t<o.e&&x.end>o.s);
       const ok=need.length&&need[0].t<=o.s&&need[need.length-1].end>=o.e&&need.every((x,i)=>!i||need[i-1].end===x.t);
       if(!ok)return{err:`${hm(o.s)}~${hm(o.e)} 시간 줄을 못 찾음`};
       cols.forEach(k=>{const mx=k.r.left+k.r.width/2;const mine=body.filter(c=>{const r=rect.get(c);return mx>=r.left&&mx<=r.right;});if(need.every(x=>{const c=cellAt(mine,x);return c&&isEmpty(c);}))gaps.push({room:k.name,from:hm(o.s),to:hm(o.e),min:o.e-o.s});});
       if(P&&gaps.length){const mk=muFree(o.s-P,o.s);if(!mk)return{gaps:[]};gaps.forEach(g=>{g.mu=`${mk.name} ${hm(o.s-P)}~${hm(o.s)}`;});}
       return{gaps};
      }
      const inWin=times.filter(x=>x.t>=DAY_FROM&&x.t<DAY_TO).map(x=>Object.assign({},x,{end:Math.min(x.end,DAY_TO)}));
      cols.forEach(k=>{
       const mx=k.r.left+k.r.width/2;
       const mine=body.filter(c=>{const r=rect.get(c);return mx>=r.left&&mx<=r.right;});
       let run=null;
       const flush=()=>{if(run&&run.e-run.s>=o.min)gaps.push({room:k.name,from:hm(run.s),to:hm(run.e),min:run.e-run.s});run=null;};
       inWin.forEach(x=>{const c=cellAt(mine,x);if(c&&isEmpty(c)){if(run&&run.e===x.t)run.e=x.end;else{flush();run={s:x.t,e:x.end};}}else flush();});
       flush();
      });
      if(P){
       const kept=[];
       gaps.forEach(g=>{
        const s0=toMin(g.from),e0=toMin(g.to);
        for(let t=s0;t+o.min<=e0;t+=10){const mk=muFree(t-P,t);if(mk){kept.push({room:g.room,from:hm(t),to:g.to,min:e0-t,mu:`${mk.name} ${hm(t-P)}~${hm(t)}`});break;}}
       });
       return{gaps:kept};
      }
      return{gaps};
     };
     queue=[...dates];
     const myQueue=queue;
     const work=async()=>{
      while(myQueue.length&&runId===myRun&&!stopped){
       while(paused&&!stopped&&runId===myRun)await sleep(200);
       if(stopped||runId!==myRun||!myQueue.length)break;
       const [y,m,d]=myQueue.shift();
       let r;
       const f=await loadFrame(makeUrl(y,m,d));try{r=check(f.contentDocument);}catch(e){r={err:"페이지 읽기 실패: "+e.message};}f.remove();
       if(runId!==myRun)return;
       results.push(Object.assign({y,m,d},r));cnt++;save();render();
      }
     };
     await Promise.all(Array.from({length:PAR},work));
     if(runId!==myRun)return;
     stopped=true;save();layout();render();
    };
    window.__ffAlive=true;
    showForm(null);
    };
    let w=window.open("","freeTimeFinder","width=1250,height=850");
    if(!w){alert("팝업이 막혔어요. 주소창 오른쪽의 팝업 차단 아이콘을 눌러 '항상 허용'으로 바꾼 뒤 다시 눌러 주세요.");return;}
    if(w.__ffAlive){let same=false;try{same=w.opener===window;}catch(e){}if(same){w.focus();return;}w.close();w=window.open("","freeTimeFinder","width=1250,height=850");if(!w)return;}
    w.document.open();w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>빈 시간 찾기</title></head><body></body></html>');w.document.close();
    const sc=w.document.createElement("script");sc.textContent="("+main.toString()+")();";w.document.body.appendChild(sc);
    w.focus();
    setTimeout(()=>{if(!w.__ffAlive)alert("팝업 창에서 코드가 실행되지 않았어요. 화면을 캡처해서 알려주세요.");},800);
  };

  const isSchedule = () => {
    const txt = (document.body && document.body.innerText || "").replace(/\s/g, "");
    return /일월화수목금토/.test(txt) || /1-돌1/.test(txt);
  };
  const addBtn = () => {
    if (!document.body || document.getElementById("ff-open-btn")) return true;
    if (!isSchedule()) return false;
    const btn = document.createElement("button");
    btn.id = "ff-open-btn";
    btn.textContent = "🔍 빈 시간 찾기";
    btn.style.cssText = "position:fixed;right:20px;bottom:20px;z-index:2147483647;padding:10px 16px;font-size:14px;font-weight:bold;border:1px solid #43a047;border-radius:10px;background:#e8f5e9;color:#1b5e20;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)";
    btn.onclick = openFinder;
    document.body.appendChild(btn);
    return true;
  };
  if (!addBtn()) {
    let tries = 0;
    const timer = setInterval(() => { if (addBtn() || ++tries > 30) clearInterval(timer); }, 500);
  }
})();

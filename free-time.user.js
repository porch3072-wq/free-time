// ==UserScript==
// @name         빈 시간 찾기
// @namespace    https://github.com/porch3072-wq/free-time
// @version      1.0.41
// @description  스케줄표에서 원하는 조건의 빈 시간을 찾아 팝업에 보여줘요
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
    const VER="1.0.41",CHANGES=["🔠 빈 일정 목록 글씨 20% 크게 · 결과창은 처음에 빈 일정 화면으로(막대그래프는 › 눌러서 열기, 마지막 화면 기억)","📋 빈 일정 목록을 표처럼 정렬: 왼쪽 회색 'N라인', 오른쪽 굵은 시간으로 나눠 한눈에 보기 쉽게","📦 화면 압축: 설정창은 방법 버튼·기간 한 줄·조건 알약 버튼으로 작게, 결과창은 왼쪽 달력+날짜 목록 / 오른쪽 라인별 막대로 한 화면에 · 날짜 목록엔 가장 긴 빈 시간 2개를 글자로, +개수를 누르면 전부 펼쳐져요 · ‹ › 화살표로 막대그래프 ↔ 빈 일정 넓게 보기 전환(마지막 화면 기억) · 조건 이름 '주니어 라인 포함'으로 변경 · 창 크기도 작아졌어요","🗂 결과 화면 새 배치: 위에 달력+라인별 세로 막대(모든 라인 표시, 빈 시간만 초록), 아래 날짜 카드 · 빈 시간이 많을수록 달력이 진한 초록 (1.0.39)","📌 결과 화면에서 아래로 내려도 달력이 위쪽에 고정, 휠은 달력(양옆 전달·다음달 포함) 위에서만 넘어가고 더 빠르게, 달력 위 휠로는 일정 목록이 안 움직여요 (1.0.38)","🧒 조건에 '주니어 라인만 찾기'(9-+주·10-빌+주만), 달력은 마우스 휠로도 넘기기(올리면 전달·내리면 다음달), 시간대는 10:00~19:00, 미니멀 테마 삭제 (1.0.37)","🪟 모든 테마(기본 제외)를 글래스 디자인으로, 글래스 달력 크기를 다른 테마와 같게 (1.0.36)","🔄 새 버전이 나오면 팝업에 업데이트 알림이 떠요, 최신이면 ✅ 표시 (1.0.35)","✨ 새 디자인: 데스크탑 앱 느낌의 팝업·결과 화면, 깔끔한 ✨ 글래스 테마가 기본 (1.0.34)","안 쓰는 코드 정리 (기능 변화 없음) (1.0.33)","🐣 쉬운모드에 몬나니(30분) 버튼 추가, 스위치 흰 동그라미가 안 보이던 문제 수정 (1.0.32)","📅 달력 캐러셀: 고른 달은 가운데 진하게, 그 아래 그 달 빈 일정만 · 다른 달은 양옆 반투명, 누르거나 좌우로 밀어서 넘기기 (1.0.31)","🐣 쉬운모드 스위치: 돌1T(20분)·돌2T(40분)·돌3T(60분) 버튼 한 번으로 오늘~2달 뒤 말일까지 찾기 (1.0.30)","찾기를 누르면 항상 그 순간 스케줄을 새로 읽어요, 이전 결과는 '지난 결과 보기'에서만, 처음 테마는 🌸 파스텔 (1.0.29)","SM메이트 달력에 빨강·초록 색칠 안 해요, 결과는 팝업에서만 (1.0.28)","🎄 크리스마스 테마 추가, 찾는 동안 산타가 루돌프 썰매를 타고 집으로 가요, 필요한 시간 아래 줄 간격 (1.0.27)","고객 정보 화면(칸 클릭 후)에서도 빈 시간 찾기가 돼요 (1.0.26)","🎨 테마를 골라 쓸 수 있어요 (기본·다크·파스텔·오션·미니멀) (1.0.25)","업데이트 내역은 최신 1줄만, ...더보기를 누르면 전체가 보여요 (1.0.24)","설 연휴 날짜에 빨간 줄 표시 (1.0.23)","설 연휴(2027년 2/6·2/7)는 찾지 않고 회색으로 막아요 (1.0.22)","찾는 중에 날짜를 눌러 이동하면 잠깐 검색을 멈추고 이동부터 해요 (1.0.21)","내일부터 찾아요 (오늘·지난 날짜 제외), 달력에 오늘 ▶ 표시 (1.0.20)","돋보기 창을 내용에 맞게 작게 (1.0.19)","찾는 동안 캐릭터가 달려가고, 다 찾으면 춤을 춰요 (1.0.18)","고객관리·월스케줄 화면에서도 빈 시간 찾기가 돼요 (1.0.17)","🔍 버튼이 고객관리·월스케줄·일스케줄 화면에 떠요, 탭마다 1개만 (1.0.15)","🔍 버튼이 여러 개 뜨던 문제 수정, 스케줄표 강조 테두리를 주황색으로 (1.0.11)","스케줄표 강조를 얇은 테두리로만 바꿨어요, 칸 클릭도 그대로 돼요 (1.0.10)","날짜를 클릭해 이동하면 스케줄표에서 빈 시간(초록)과 메이크업 시간(보라)이 강조돼요 (1.0.9)","🔍 버튼 위치를 옮길 수 있어요 (마우스를 올리면 ✋ 옮기기 / 🔒 잠금) (1.0.8)","강조된 날짜를 클릭하면 원래 스케줄표가 그 날짜로 이동해요 (1.0.7)","달력 초록 칸에 마우스를 올리면 목록의 그 날짜가 강조돼요 (1.0.6)","시작·끝 달은 지금 기준 2달 전부터 고를 수 있어요 (1.0.5)","찾는 속도 개선, 다시 찾기는 5분 동안 기억해서 빨라요 (1.0.4)","② 원하는 시간대: 범위 안에서 필요한 시간 찾기 (1.0.3)","메이크업 1시간 / 1시간30분 여유 옵션 (1.0.2)"];
    const PAR=8,CACHE_MS=5*60*1000,DAY_TO=19*60,SKIP_WEEKDAYS=[1,2],KEY="ffLastResult";
    // 쉬는 날(설 연휴 등): "년-월-일" 형식으로 추가
    const HOLIDAYS=["2027-2-6","2027-2-7"];
    const isHoli=(y,m,d)=>HOLIDAYS.includes(`${y}-${m}-${d}`);
    const OP=window.opener;
    const p2=n=>String(n).padStart(2,"0");
    const ns=s=>(s||"").replace(/\s/g,"");
    const hm=t=>`${p2(Math.floor(t/60))}:${p2(t%60)}`;
    const sleep=ms=>new Promise(r=>setTimeout(r,ms));
    const esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[c]);
    const W="일월화수목금토";
    document.title="빈 시간 찾기";
    const st=document.createElement("style");
    st.textContent="body{font-family:'Malgun Gothic',sans-serif;font-size:13px;margin:0;background:#fafafa}#bar{position:sticky;top:0;background:#fff;border-bottom:1px solid #ddd;padding:8px 12px;z-index:5;display:flex;gap:6px;align-items:center;flex-wrap:wrap}#bar button{padding:4px 12px;font-size:13px;cursor:pointer}#info{margin-left:8px;color:#333}#wrap{display:flex;gap:14px;padding:10px 12px;align-items:flex-start}#cals{display:flex;flex-wrap:wrap;gap:12px;flex:0 0 auto;max-width:560px}#list{flex:1;column-width:240px;column-gap:14px}.day{break-inside:avoid;margin:0 0 8px;padding:6px 8px;border-left:4px solid #43a047;background:#f1f8f1;border-radius:4px}.day.err{border-color:#bbb;background:#f3f3f3}.day b{display:block;margin-bottom:2px}.row{display:flex;gap:8px}.row .r{min-width:80px;color:#2e7d32;font-weight:bold}.row .m{color:#888}.cal{background:#fff;border:1px solid #ddd;border-radius:6px;padding:6px}.cal .t{text-align:center;font-weight:bold;margin-bottom:3px;display:flex;align-items:center;justify-content:space-between;gap:6px}.ff-nav{border:1px solid #ccc;background:#fff;border-radius:50%;width:26px;height:26px;padding:0;font-size:12px;line-height:24px;cursor:pointer;color:#555}.ff-nav:hover:not(:disabled){background:#e8f5e9;border-color:#43a047;color:#2e7d32}.ff-nav:disabled{opacity:.25;cursor:default}.ff-dots{text-align:center;margin-top:5px;line-height:8px}.ff-dots i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#ccc;margin:0 2px;cursor:pointer}.ff-dots i.on{background:#43a047}#wrap{flex-direction:column;align-items:stretch!important}#cals{display:block!important;max-width:none!important;width:100%;overflow:hidden;position:relative;touch-action:pan-y;padding:8px 0 2px;user-select:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}#ff-trk{display:flex;gap:14px;align-items:flex-start;width:max-content;will-change:transform}#ff-trk.anim{transition:transform .45s cubic-bezier(.25,.8,.25,1)}#ff-trk .cal{flex:0 0 auto;transition:opacity .45s,transform .45s;transform-origin:center top}#ff-trk .cal.off{opacity:.35;transform:scale(.85);cursor:pointer}#ff-trk .cal.off:hover{opacity:.6}#ff-trk .cal.on{box-shadow:0 4px 14px rgba(0,0,0,.12)}#ff-trk .cal.off .ff-nav{visibility:hidden}#list{width:100%}#ff-mh{column-span:all;font-weight:bold;margin:0 0 8px;font-size:14px}.grid{display:grid;grid-template-columns:repeat(7,26px);gap:2px;font-size:11px;text-align:center}.grid div{line-height:22px;border-radius:3px}#form{max-width:440px;margin:8px auto;padding:10px 14px;font-size:14px;line-height:1.8;background:#fff;border:2px solid #555;border-radius:12px}.hl{outline:3px solid #ff9800!important;outline-offset:-1px;background:#fff3e0!important}.grid div[data-k],.day[data-k]{cursor:pointer}#ff-pa,#ff-pb{margin-bottom:12px}#legend{color:#888;font-size:12px;padding:0 12px 10px}#fun{position:relative;height:64px;margin:8px 12px 0;background:linear-gradient(#e3f2fd,#fff);border:1px solid #e0e0e0;border-radius:10px;overflow:hidden}#fun .trk{position:absolute;left:10px;right:50px;bottom:12px;height:6px;background:#e0e0e0;border-radius:3px}#fun .fill{position:absolute;left:0;top:0;bottom:0;width:0;background:#66bb6a;border-radius:3px;transition:width .4s}#fun .rn{position:absolute;bottom:14px;left:0;transition:left .4s;transform:translateX(-50%);white-space:nowrap}#fun .rn>span{display:inline-flex;align-items:flex-end;animation:ffFly .6s infinite alternate ease-in-out}#fun .rd{display:inline-block;font-size:24px;transform:scaleX(-1);animation:ffGal .3s infinite alternate ease-in-out}#fun .sg{position:relative;display:inline-block;font-size:28px;margin-right:-2px}#fun .sg b{position:absolute;left:3px;bottom:15px;font-size:18px;font-weight:normal}#fun .rope{display:inline-block;width:10px;height:2px;background:#8d6e63;margin:0 -2px 14px}#fun.pz .rn>span,#fun.pz .rd{animation:none}#fun.dn .rn>span{animation:ffDance .5s infinite alternate ease-in-out}#fun .goal{position:absolute;right:10px;bottom:10px;font-size:28px}#fun .msg{position:absolute;left:12px;top:6px;font-size:12px;color:#555}#fun .dust{position:absolute;bottom:22px;font-size:12px;opacity:.8;animation:ffDust .7s infinite}#fun.pz .dust,#fun.dn .dust{display:none}@keyframes ffFly{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-8px) rotate(2deg)}}@keyframes ffGal{from{transform:scaleX(-1) translateY(0)}to{transform:scaleX(-1) translateY(-4px)}}@keyframes ffDance{from{transform:rotate(-10deg) translateY(0)}to{transform:rotate(10deg) translateY(-6px)}}@keyframes ffDust{from{transform:translateX(0);opacity:.8}to{transform:translateX(-16px);opacity:0}}";
    st.textContent+=".ff-sw{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:normal;cursor:pointer;vertical-align:middle;user-select:none;margin-left:6px}.ff-sw input{position:absolute;opacity:0;width:0;height:0}.ff-sw span{position:relative;display:inline-block;flex:0 0 auto;width:44px;height:26px;background:#e5e5ea;border-radius:13px;box-shadow:inset 0 0 0 2px #e5e5ea;transition:background .25s,box-shadow .25s}.ff-sw span::after{content:'';position:absolute;left:2px;top:2px;width:22px;height:22px;background:#fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.25),0 0 1px rgba(0,0,0,.2);transition:transform .25s cubic-bezier(.4,0,.2,1)}.ff-sw input:checked+span{background:#34c759;box-shadow:inset 0 0 0 2px #34c759}.ff-sw input:checked+span::after{transform:translateX(18px)}";
    st.textContent+="#ff-ttl,#ff-sp{display:none}#form{line-height:1.5}.ff-f{display:grid;grid-template-columns:84px 1fr;align-items:center;gap:8px;margin:0 0 7px}.ff-f>label{text-align:right;opacity:.6;font-size:13px}.ff-f select{width:100%}.ff-2{display:flex;gap:4px;align-items:center}.ff-2 select{flex:1;min-width:0}.ff-hint{margin:-2px 0 6px 92px;font-size:12px;opacity:.6}#ff-pa,#ff-pb{margin-bottom:2px}.ff-sh{font-size:11px;font-weight:bold;opacity:.55;margin:12px 2px 6px}.ff-box{display:flex;flex-direction:column;gap:6px;padding:9px 12px;border:1px solid rgba(0,0,0,.1);border-radius:8px}.ff-cb{display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer}.ff-cb input{margin:0;width:15px;height:15px}.ff-cb small{opacity:.55}.ff-go{display:flex;gap:8px;margin-top:14px}.ff-go button{flex:1;padding:6px 0;font-size:14px;font-weight:bold;cursor:pointer}.ff-past{display:flex;justify-content:space-between;align-items:center;width:100%;margin-top:10px;padding:6px 10px;font-size:13px;font-weight:600;cursor:pointer}.ff-past small{opacity:.6;font-weight:normal}#ff-hd{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#ff-hd .ff-sp2{flex:1}";
    st.textContent+="#ff-calbox{position:sticky;z-index:4;background:#fafafa;margin:-10px -12px 0;padding:10px 12px 4px;box-shadow:0 10px 14px -12px rgba(0,0,0,.25)}";
    document.head.appendChild(st);
    // ===== 🎨 테마 (1.0.25) =====
    const TH_KEY="ffTheme3";
    const mkTheme=p=>`#ff-calbox{background:${p.bg}}body{background:${p.bg};color:${p.tx};font-family:${p.font}}#bar{background:${p.card};border-bottom-color:${p.line}}#info{color:${p.tx}}#bar button,#form button{background:${p.btn};color:${p.btnTx};border:1px solid ${p.btnLine||p.line};border-radius:${p.r}px}#bar button:hover,#form button:hover{filter:brightness(.93)}select{background:${p.card};color:${p.tx};border:1px solid ${p.line};border-radius:${p.r}px}#form{background:${p.card};color:${p.tx};border-color:${p.ac};border-radius:${p.r*2+2}px${p.shadow?";box-shadow:"+p.shadow:""}}#form a{color:${p.sub}!important}.cal{background:${p.card};border-color:${p.line};border-radius:${p.r+2}px${p.shadow?";box-shadow:"+p.shadow:""}}.cal .t{color:${p.tx}}.grid div{border-radius:${Math.max(2,p.r-2)}px}.grid div[style*="background:#fff;"]{background:${p.cell}!important;color:${p.tx}!important;border-color:${p.line}!important}.grid div[style*="background:#f3f3f3;"]{background:${p.off}!important}.day{border-left-color:${p.ac};background:${p.acBg};border-radius:${p.r}px}.day.err{background:${p.off};border-left-color:${p.line}}.row .r{color:${p.acTx}}.row .m,#legend{color:${p.sub}}#fun{background:linear-gradient(${p.funTop},${p.card});border-color:${p.line};border-radius:${p.r+4}px}#fun .trk{background:${p.line}}#fun .fill{background:${p.ac}}#fun .msg{color:${p.sub}}.ff-pl span{background:${p.card};color:${p.tx}}.ff-pl input:checked+span{background:${p.ac};border-color:${p.ac};color:#fff}`+(p.g?gx(p.g):"")+(p.extra||"");
    const gx=c=>`body{letter-spacing:-.15px}#form{width:360px;max-width:none;margin:14px auto;padding:0 16px 14px;border:1px solid ${c.edge};border-radius:16px;background:${c.panel};box-shadow:0 20px 50px rgba(30,40,70,.16),0 0 0 .5px rgba(0,0,0,.08);line-height:1.5}#ff-hd{display:flex;align-items:center;gap:8px;margin:0 -16px 6px!important;padding:10px 14px;border-bottom:1px solid ${c.line}}#ff-hd b{font-size:14.5px}#ff-hd small{display:none}#ff-hd .ff-th{width:104px;height:26px;font-size:12px}#ff-hd .ff-sw{margin-left:0;font-size:12.5px}#form select{height:28px;padding:0 6px;border-radius:7px;font-size:13px;box-shadow:0 1px 1px rgba(0,0,0,.03)}.ff-box{background:${c.card};border-color:${c.line}!important;border-radius:10px!important}.ff-cb input{accent-color:${c.ac}}#form button{height:32px;border-radius:8px;font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.05)}#form button:not(#ff-go):not(.ff-ezb),#bar button:not(#b-a){background:${c.card};color:${c.tx};border-color:${c.line}}#form #ff-go{background:${c.ac};color:${c.acTx};border-color:${c.ac};box-shadow:0 4px 12px ${c.glow}}.ff-past{background:${c.card}!important;border-radius:9px!important;height:auto!important;padding:8px 12px!important}#form a{color:${c.link}!important}.ff-ezb{height:auto!important;border-radius:12px!important}#bar{background:${c.panel};border-bottom:1px solid ${c.line};padding:10px 16px;gap:8px}#bar button{height:30px;padding:0 13px;border-radius:8px;font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.05)}#bar #b-a{background:${c.ac};color:${c.acTx};border-color:${c.ac};box-shadow:0 4px 12px ${c.glow}}#ff-ttl,#ff-sp{display:inline-block!important}#ff-ttl{font-size:14.5px;margin-right:4px}#ff-sp{flex:1}#info{order:9;flex-basis:100%;margin:4px 0 0;font-size:12.5px;color:${c.info}}#wrap{padding:14px 22px}#ff-calbox{margin:-14px -22px 0;padding:14px 22px 4px}.cal{padding:8px 8px 6px;border:1px solid ${c.line}!important;border-radius:12px!important}#ff-trk .cal.off{box-shadow:none!important}.cal .t{font-size:13.5px;font-weight:800;margin-bottom:4px}.ff-nav{width:24px;height:24px;line-height:24px;border:0!important;background:${c.soft}!important;color:${c.link}!important;font-size:11px}.grid{grid-template-columns:repeat(7,26px)!important;gap:2px!important;font-size:11.5px!important;justify-items:center}.grid div{width:24px;line-height:24px!important;border-radius:50%!important}.grid div[style*='background:#fff;']{border-color:transparent!important}.grid div[style*='background:#f3f3f3']{background:transparent!important;border-color:transparent!important;color:${c.muted}!important}.grid div[style*='background:#a5d6a7']{background:${c.ok}!important;color:${c.okTx}!important;border-color:${c.ok}!important}.grid div[style*='background:#ef9a9a']{background:${c.bad}!important;color:${c.badTx}!important;border-color:transparent!important}.grid div[style*='background:#bbb']{background:${c.soft}!important;border-color:transparent!important}.grid div.hl[style]{box-shadow:0 0 0 2px ${c.card},0 0 0 4px ${c.ac};outline:0!important}.ff-dots i{width:7px;height:7px;border-radius:4px;background:${c.line}}.ff-dots i.on{width:18px;background:${c.ac}}#list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;column-width:auto}#ff-mh{grid-column:1/-1;font-size:19px!important;font-weight:800;margin:6px 2px 0!important}.day{margin:0!important;background:${c.card}!important;border:1px solid ${c.line}!important;border-radius:14px!important;padding:11px 14px!important;box-shadow:0 1px 3px rgba(0,0,0,.04)}.day b{font-size:15px}.day.hl{border-color:${c.ac}!important;box-shadow:0 0 0 1px ${c.ac};outline:0!important}.row{flex-wrap:wrap}.row .r{color:${c.room};min-width:60px}#legend{padding:0 22px 14px}#ff-tl{background:${c.card};border-color:${c.line}}#fun{margin:10px 22px 0;border-radius:14px;background:${c.card}!important}#fun .fill{background:${c.ac}}.ff-pl span{border-color:${c.line}}.ff-pl input:checked+span{background:${c.ac};color:${c.acTx};border-color:${c.ac}}.ff-seg span.on{background:${c.card};color:${c.tx}}#ff-left .day{background:${c.card}!important}.ff-gtx i u{color:${c.muted}}.ff-gtx i s{color:${c.tx};border-left-color:${c.room}}#bar .ff-pg,.ff-pg{background:${c.card};color:${c.link};border-color:${c.line}}.ff-pdots i.on{background:${c.ac}}.ff-pdots{color:${c.tx}}`;
    const THEMES={
     basic:{name:"기본",css:""},
     dark:{name:"🌙 다크",css:mkTheme({g:{tx:"#e6e6e6",edge:"rgba(255,255,255,.08)",panel:"rgba(43,45,49,.94)",line:"rgba(255,255,255,.09)",info:"#b5b7bd",card:"#33353a",ac:"#66bb6a",acTx:"#0f230f",glow:"rgba(102,187,106,.3)",link:"#81c784",soft:"#3d4046",muted:"#55585e",ok:"#4caf50",okTx:"#fff",bad:"#4a2c2c",badTx:"#ff8a80",room:"#81c784"},bg:"linear-gradient(135deg,#1b1c1f,#26282d) fixed",card:"#2b2d31",cell:"#383a40",off:"#26272b",tx:"#e6e6e6",sub:"#9a9ca3",line:"#45474d",ac:"#66bb6a",acBg:"#24352a",acTx:"#81c784",btn:"#383a40",btnTx:"#e6e6e6",funTop:"#22303c",r:6,font:"'Malgun Gothic',sans-serif",extra:"#form [style*='border-top']{border-top-color:#45474d!important}"})},
     pastel:{name:"🌸 파스텔",css:mkTheme({g:{tx:"#8e2c55",edge:"rgba(255,255,255,.95)",panel:"rgba(255,250,252,.94)",line:"#f6dde7",info:"#8e6a7a",card:"#fff",ac:"#f48fb1",acTx:"#fff",glow:"rgba(244,143,177,.35)",link:"#d81b60",soft:"#fde4ee",muted:"#e2cbd4",ok:"#81c784",okTx:"#fff",bad:"#fde7ec",badTx:"#c2185b",room:"#c2185b"},bg:"linear-gradient(135deg,#fff7fa,#fdeef4 50%,#fff5f8) fixed",card:"#ffffff",cell:"#fff",off:"#f7f0f3",tx:"#4a3a42",sub:"#a08a95",line:"#f3d6e1",ac:"#f48fb1",acBg:"#fff0f5",acTx:"#c2185b",btn:"#fde4ee",btnTx:"#8e2c55",btnLine:"#f8bbd0",funTop:"#fde4ee",r:12,font:"'Malgun Gothic',sans-serif",shadow:"0 2px 8px rgba(244,143,177,.15)"})},
     ocean:{name:"🌊 오션",css:mkTheme({g:{tx:"#1f3446",edge:"rgba(255,255,255,.95)",panel:"rgba(248,251,254,.94)",line:"#d9e7f2",info:"#4f6a80",card:"#fff",ac:"#1e88e5",acTx:"#fff",glow:"rgba(30,136,229,.3)",link:"#1e88e5",soft:"#e8f2fc",muted:"#bfcfdc",ok:"#43a047",okTx:"#fff",bad:"#fdecea",badTx:"#c62828",room:"#1565c0"},bg:"linear-gradient(135deg,#f2f7fb,#e2edf7) fixed",card:"#ffffff",cell:"#fff",off:"#eef2f5",tx:"#1f3446",sub:"#6b8399",line:"#cfe0ec",ac:"#1e88e5",acBg:"#e8f2fc",acTx:"#1565c0",btn:"#1e88e5",btnTx:"#fff",btnLine:"#1976d2",funTop:"#d6ebfa",r:8,font:"'Malgun Gothic',sans-serif"})},
     xmas:{name:"🎄 크리스마스",css:mkTheme({g:{tx:"#3b2a20",edge:"rgba(255,255,255,.95)",panel:"rgba(255,252,247,.95)",line:"#efe0cf",info:"#6d5a4a",card:"#fff",ac:"#c62828",acTx:"#fff",glow:"rgba(198,40,40,.3)",link:"#c62828",soft:"#fdf1f0",muted:"#d9cbbb",ok:"#2e7d32",okTx:"#fff",bad:"#fdecea",badTx:"#c62828",room:"#1b5e20"},bg:"linear-gradient(135deg,#fbf7f0,#f4ece0) fixed",card:"#ffffff",cell:"#fff",off:"#f3eee6",tx:"#3b2a20",sub:"#8a7a6a",line:"#ead8c4",ac:"#c62828",acBg:"#fdf1f0",acTx:"#1b5e20",btn:"#c62828",btnTx:"#fff",btnLine:"#a31515",funTop:"#0d2b45",r:10,font:"'Malgun Gothic',sans-serif",shadow:"0 0 0 4px #fff,0 0 0 7px #2e7d32",extra:"#form{border-width:3px;box-shadow:0 0 0 4px #fff,0 0 0 7px #2e7d32,0 20px 50px rgba(0,0,0,.15)!important}#form::after{content:'🎄 ❄ Merry Christmas ❄ 🎄';display:block;text-align:center;margin-top:6px;color:#2e7d32;font-weight:bold;font-size:13px}#bar{border-bottom:3px solid #2e7d32}#fun{background:linear-gradient(#0d2b45,#25507a)!important}#fun .msg{color:#fff!important;font-weight:bold}#fun .trk{background:rgba(255,255,255,.35)!important}#fun .fill{background:repeating-linear-gradient(45deg,#c62828 0 6px,#fff 6px 12px)!important}#fun::before{content:'❄　　·　❅　　·　　❄　　　·　❆　　·　　❄　　·　❅　　　·　❄';position:absolute;left:0;right:0;top:-18px;color:#fff;opacity:.7;font-size:11px;letter-spacing:4px;white-space:nowrap;animation:ffSnow 6s linear infinite}@keyframes ffSnow{from{transform:translateY(0)}to{transform:translateY(90px)}}.day b{color:#1b5e20}"})},
     glass:{name:"✨ 글래스",css:mkTheme({g:{tx:"#1d1d1f",edge:"rgba(255,255,255,.9)",panel:"rgba(246,247,250,.92)",line:"rgba(0,0,0,.07)",info:"#555",card:"#fff",ac:"#0a84ff",acTx:"#fff",glow:"rgba(10,132,255,.3)",link:"#0a84ff",soft:"#f2f3f6",muted:"#c7c7cc",ok:"#34c759",okTx:"#fff",bad:"#ffe9e7",badTx:"#d70015",room:"#1f9d4c"},bg:"linear-gradient(135deg,#eef1f6,#e4e9f2 50%,#eef0f4) fixed",card:"#ffffff",cell:"#fff",off:"transparent",tx:"#1d1d1f",sub:"#86868b",line:"rgba(0,0,0,.1)",ac:"#0a84ff",acBg:"#ffffff",acTx:"#1f9d4c",btn:"#ffffff",btnTx:"#1d1d1f",btnLine:"rgba(0,0,0,.12)",funTop:"#f5f7fa",r:8,font:"'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif",shadow:"0 10px 30px rgba(30,40,70,.10)"})}
    };
    const thSt=document.createElement("style");thSt.id="ff-theme";document.head.appendChild(thSt);
    let curTh="glass";try{curTh=localStorage.getItem(TH_KEY)||"glass";}catch(e){}
    const applyTheme=id=>{if(!THEMES[id])id="glass";curTh=id;thSt.textContent=THEMES[id].css;try{localStorage.setItem(TH_KEY,id);}catch(e){}document.querySelectorAll(".ff-th").forEach(s=>s.value=id);};
    applyTheme(curTh);
    const themeSel=()=>`<select class="ff-th" title="테마 바꾸기" style="font-size:12px">${Object.entries(THEMES).map(([k,t])=>`<option value="${k}">🎨 ${t.name}</option>`).join("")}</select>`;
    const bindTheme=()=>document.querySelectorAll(".ff-th").forEach(s=>{s.value=curTh;s.onchange=()=>applyTheme(s.value);});
    const pageCache=new Map();let fastOK=null;
    let hov=null,vk=null,vkOpt=null,lastOff=null;
    const setHl=(k,scroll)=>{document.querySelectorAll(".hl").forEach(e=>e.classList.remove("hl"));hov=k;if(!k)return;document.querySelectorAll(`[data-k="${k}"]`).forEach(e=>{e.classList.add("hl");if(scroll&&e.classList.contains("day"))e.scrollIntoView({block:"nearest",behavior:"smooth"});});};
    let results=[],opt=null,runId=0,paused=false,holdUntil=0,stopped=false,queue=[],cnt=0,total=0,saved=false;
    const curYM=doc=>{const sels=[...doc.querySelectorAll("select")];const ms=sels.find(s=>s.options.length===12&&/^\d{1,2}$/.test(s.value));const ys=sels.find(s=>/^20\d\d$/.test(s.value));return ms&&ys?{y:+ys.value,m:+ms.value}:null;};
    const calTableOf=doc=>[...doc.querySelectorAll("table")].filter(t=>!t.querySelector("table")&&/일월화수목금토/.test(ns(t.textContent)))[0];
    const dayCellOf=(ct,d)=>{if(!ct)return null;const cells=[...ct.querySelectorAll("td")].filter(td=>ns(td.textContent)===String(d));if(!cells.length)return null;return d<15?cells[0]:cells[cells.length-1];};
    const colorOf=o=>o.err?"#bbb":o.gaps.length?"#a5d6a7":"#ef9a9a";
    const msgOf=o=>o.err?o.err:o.gaps.length?o.gaps.map(g=>`${g.room} ${g.from}~${g.to}`+(g.mu?` (메이크업 ${g.mu})`:"")).join(", "):"빈 곳 없음";
    let focus=null;
    const paintSched=()=>{
     try{
      if(!focus||!OP||OP.closed)return;
      const doc=OP.document;
      const norm=u=>{try{return decodeURIComponent(String(u)).replace(/#.*$/,"");}catch(e){return String(u);}};
      if(norm(OP.location.href)!==norm(focus.url))return;
      if(doc.__ffHL===focus.url)return;
      if(doc.readyState==="loading")return;
      const leaf=[...doc.querySelectorAll("td,th")].filter(c=>!c.querySelector("td"));
      const a=leaf.find(c=>/^1-돌1/.test(ns(c.textContent)));
      if(!a)return;
      const rect=new Map(leaf.map(c=>[c,c.getBoundingClientRect()]));
      const ra=rect.get(a),L=ra.left,T=ra.bottom;
      const tm=t=>{const m=t.match(/^(\d{1,2}):(\d{2})$/);if(!m)return null;let h=+m[1];if(h<8)h+=12;return h*60+ +m[2];};
      const times=leaf.map(c=>({r:rect.get(c),t:tm(ns(c.textContent))})).filter(x=>x.t!=null&&x.r.right<=L+2&&x.r.top>=T-2);
      if(!times.length)return;
      const heads=leaf.filter(h=>rect.get(h).top<=T+2&&ns(h.textContent));
      const below=leaf.filter(c=>rect.get(c).top>=T-2&&rect.get(c).left>=L-2);
      const mark=(room,from,to,bg,line)=>{
       const h=heads.find(x=>ns(x.textContent).slice(0,12)===room);if(!h)return null;
       const r=rect.get(h),mx=r.left+r.width/2;
       const f=tm(from),e=tm(to);let first=null;
       times.filter(x=>x.t>=f&&x.t<e).forEach(x=>{
        const my=x.r.top+x.r.height/2;
        const c=below.find(c=>{const q=rect.get(c);return mx>=q.left&&mx<=q.right&&my>=q.top&&my<=q.bottom;});
        if(c){c.style.setProperty("outline",line,"important");c.style.setProperty("outline-offset","-1px","important");if(!first)first=c;}
       });
       return first;
      };
      let first=null;
      focus.gaps.forEach(g=>{
       const c=mark(g.room,g.from,g.to,"","1px solid #ef6c00");if(c&&!first)first=c;
       const mm=g.mu&&g.mu.match(/^(.*) (\d\d:\d\d)~(\d\d:\d\d)$/);
       if(mm)mark(mm[1],mm[2],mm[3],"","1px dashed #8e24aa");
      });
      doc.__ffHL=focus.url;
      if(first)first.scrollIntoView({block:"center",inline:"center"});
     }catch(e){}
    };
    setInterval(paintSched,1000);
    const centerTrk=from=>{
     const cs=document.getElementById("cals"),tr=document.getElementById("ff-trk");if(!cs||!tr)return;
     const on=tr.querySelector(".cal.on");if(!on)return;
     const off=Math.round(cs.clientWidth/2-(on.offsetLeft+on.offsetWidth/2));
     tr.classList.remove("anim");tr.style.transform=`translateX(${from!=null?from:off}px)`;
     if(from!=null&&from!==off){void tr.offsetWidth;tr.classList.add("anim");tr.style.transform=`translateX(${off}px)`;}
     lastOff=off;
    };
    window.addEventListener("resize",()=>centerTrk(null));
    // ===== 🗂 1.0.39: 색 농도 · 세로 막대 타임라인 · 날짜 카드 =====
    const totMin=o=>(o.gaps||[]).reduce((a,g)=>a+(+g.min||0),0);
    const fmtMin=t=>(Math.floor(t/60)?Math.floor(t/60)+"시간":"")+(t%60?(t>=60?" ":"")+t%60+"분":"")||"0분";
    const lvSt=o=>{const t=totMin(o),a=t<=60?.3:t<=120?.48:t<=240?.68:t<=420?.85:1;return `;background-color:rgba(52,199,89,${a})!important;border-color:rgba(52,199,89,${Math.min(1,a+.15).toFixed(2)})!important;color:${a>.55?"#fff":"#1b5e20"}!important`;};
    const toM=t=>{const x=/(\d+):(\d+)/.exec(t||"");return x?+x[1]*60+ +x[2]:0;};
    const roomNo=r=>{const x=/^(\d+)/.exec(r||"");return x?+x[1]:99;};
    let selK=null;
    const lineSet=()=>[...new Set(results.flatMap(o=>[...(o.lines||[]),...(o.gaps||[]).map(g=>g.room)]))];
    const sparkHtml=(o,rooms)=>`<div class="ff-spk">${rooms.map(r=>{const gs=o.gaps.filter(g=>g.room===r);return `<span title="${esc(r)}">${gs.map(g=>{const a=Math.max(600,toM(g.from)),b=Math.min(1140,toM(g.to));return `<em style="top:${((a-600)/540*100).toFixed(1)}%;height:${(Math.max(0,b-a)/540*100).toFixed(1)}%"></em>`;}).join("")}</span>`;}).join("")}</div>`;
    const openK=new Set();
    const gapTx=o=>{const op=openK.has(`${o.y}-${o.m}-${o.d}`);const G=o.gaps.slice().sort((a,b)=>(toM(b.to)-toM(b.from))-(toM(a.to)-toM(a.from)));const it=(g,x)=>`<i class="${x?"ff-x":""}" title="${esc(g.room)}"><u>${esc(String(g.room).split("-")[0])}라인</u><s>${esc(g.from)}~${esc(g.to)}</s></i>`;return `<div class="ff-gtx">${G.map((g,i)=>it(g,i>=2)).join("")}${G.length>2?`<span class="ff-more" data-n="${G.length-2}">${op?"접기":"+"+(G.length-2)}</span>`:""}</div>`;};
    const fitBox=()=>{const bx=document.getElementById("ff-calbox");if(!bx)return;const t=bx.getBoundingClientRect().top+(window.scrollY||0);bx.style.height=Math.max(330,window.innerHeight-t-10)+"px";};
    if(!window.__ffRz){window.__ffRz=1;window.addEventListener("resize",()=>{fitBox();drawTL();});}
    const drawTL=()=>{const el=document.getElementById("ff-tl");if(!el)return;fitBox();
     document.querySelectorAll(".ff-sel").forEach(x=>x.classList.remove("ff-sel"));
     const o=selK&&results.find(r=>`${r.y}-${r.m}-${r.d}`===selK);
     if(!o||!o.gaps||!o.gaps.length){el.innerHTML=`<div class="tl-e">날짜나 아래 카드를 누르면<br>그날 라인별 빈 시간이 여기에 보여요</div>`;return;}
     document.querySelectorAll(`.grid [data-k="${selK}"],.day[data-k="${selK}"]`).forEach(x=>x.classList.add("ff-sel"));
     const T0=600,T1=1140,WD=T1-T0,H=Math.max(200,Math.min(560,(el.clientHeight||420)-80)),by={};o.gaps.forEach(g=>{(by[g.room]=by[g.room]||[]).push(g);});const fr=Object.keys(by).length;const rooms=[...new Set([...(o.lines&&o.lines.length?o.lines:lineSet()),...Object.keys(by)])].sort((a,b)=>roomNo(a)-roomNo(b));
     const ln=[],ax=[];for(let t=T0+30;t<T1;t+=30)ln.push(`<i class="${t%60?"hf":""}" style="top:${((t-T0)/WD*H).toFixed(1)}px"></i>`);for(let h=10;h<=19;h++){const y=((h*60-T0)/WD*H).toFixed(1);ax.push(`<b style="top:${y}px">${h}시</b>`);}
     const tot=totMin(o);
     el.innerHTML=`<div class="tl-h"><b>${o.m}/${o.d} (${W[new Date(o.y,o.m-1,o.d).getDay()]})</b><span>빈 시간 합계 <b>${fmtMin(tot)}</b> · 빈 라인 ${fr}/${rooms.length}</span><button class="ff-gos" data-k="${selK}" title="스케줄표를 이 날짜로 이동">📅 스케줄표에서 보기</button></div><div class="tl-v"><div class="tl-ax" style="height:${H}px">${ax.join("")}</div>`+rooms.map(r=>{const gs=by[r]||[];return `<div class="tl-c${gs.length?"":" tl-off"}"><span class="tl-n">${esc(r)}</span><div class="tl-b" style="height:${H}px">${ln.join("")}${gs.map(g=>{const a=Math.max(T0,toM(g.from)),b=Math.min(T1,toM(g.to)),hh=Math.max(0,b-a)/WD*H;return `<em style="top:${((a-T0)/WD*H).toFixed(1)}px;height:${Math.max(4,hh).toFixed(1)}px" title="${esc(r)} ${g.from}~${g.to} (${g.min}분)${g.mu?" · 메이크업 "+esc(g.mu):""}">${hh<30?`<u class="one">${g.from}~${g.to}</u>`:`<u style="top:-2px">${g.from}</u><u style="bottom:-2px">${g.to}</u>`}</em>`;}).join("")}</div>${gs.some(g=>g.mu)?`<span class="tl-mu">💄 ${esc(gs.map(g=>g.mu).filter(Boolean).join(", "))}</span>`:""}</div>`;}).join("")+`</div>`;
    };
    st.textContent+="#ff-calbox{display:grid;grid-template-columns:380px 1fr;gap:14px;align-items:start}#cals{min-width:0}#ff-tl{background:#fff;border:1px solid rgba(0,0,0,.08);border-radius:14px;padding:12px 14px;min-height:150px;min-width:0}#ff-tl .tl-e{opacity:.55;text-align:center;padding:50px 0;line-height:1.6}#ff-tl .tl-h{display:flex;align-items:baseline;gap:10px;margin-bottom:10px;flex-wrap:wrap}#ff-tl .tl-h>b{font-size:15px}#ff-tl .tl-h span{font-size:12px;opacity:.7}#ff-tl .ff-gos{margin-left:auto;font-size:12px;padding:4px 11px;cursor:pointer;height:auto!important;border-radius:8px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;font-weight:600;font-family:inherit}#ff-tl .ff-gos:hover{background:rgba(127,127,127,.12)}#ff-tl .tl-v{display:flex;gap:4px;align-items:flex-start;padding-bottom:4px}#ff-tl .tl-ax{position:relative;width:30px;margin-right:4px;font-size:10px;opacity:.55;margin-top:22px;flex:none}#ff-tl .tl-ax b{position:absolute;right:0;transform:translateY(-50%);font-weight:normal;white-space:nowrap}#ff-tl .tl-c{display:flex;flex-direction:column;align-items:flex-start;gap:6px;flex:1 1 0;min-width:0}#ff-tl .tl-c .tl-n{align-self:stretch;text-align:left;overflow:hidden;text-overflow:ellipsis}#ff-tl .tl-n{font-weight:700;font-size:11.5px;color:#1f9d4c;white-space:nowrap}#ff-tl .tl-b{position:relative;width:calc(100% - 58px);min-width:22px;background:rgba(127,127,127,.10);border:1px solid rgba(127,127,127,.22);border-radius:4px;box-sizing:content-box}#ff-tl .tl-b i{position:absolute;left:0;right:0;height:1px;background:rgba(127,127,127,.28)}#ff-tl .tl-b i.hf{background:rgba(127,127,127,.12)}#ff-tl .tl-b em{position:absolute;left:0;right:0;background:#34c759;border-radius:0;cursor:default;z-index:1;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}#ff-tl .tl-b u{position:absolute;left:calc(100% + 5px);text-decoration:none;font-size:9.5px;font-weight:600;color:#1f9d4c;white-space:nowrap}#ff-tl .tl-b u.one{top:50%;transform:translateY(-50%);font-size:9.5px;letter-spacing:-.3px}#ff-tl .tl-off .tl-n{color:inherit;opacity:.4}#ff-tl .tl-mu{font-size:9.5px;color:#8e24aa;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}html body #list{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important;gap:8px!important;column-width:auto!important}#ff-mh{grid-column:1/-1}html body .day{padding:8px 10px!important;margin:0!important;cursor:pointer}.day .dh{display:flex;justify-content:space-between;align-items:center;gap:6px}.day .dh b{margin:0!important}.ff-chip{font-size:10.5px;font-weight:700;color:#1f9d4c;background:rgba(52,199,89,.14);border-radius:999px;padding:1px 7px;white-space:nowrap}.ff-spk{display:flex;gap:2px;height:26px;margin:6px 0 3px}.ff-spk span{flex:0 0 6px;background:rgba(127,127,127,.13);border-radius:3px;position:relative;overflow:hidden}.ff-spk em{position:absolute;left:0;right:0;background:#34c759}.day .dr{font-size:10.5px;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body .day.ff-sel{box-shadow:0 0 0 2px #0a84ff!important;border-color:#0a84ff!important}html body .grid div.ff-sel{box-shadow:0 0 0 2px #fff,0 0 0 4px #0a84ff!important}";
    st.textContent+="#form{line-height:1.45}.ff-seg{display:flex;background:rgba(127,127,127,.14);border-radius:8px;padding:2px;margin:2px 0 7px}.ff-seg span{flex:1;text-align:center;padding:4px 2px;border-radius:6px;font-size:12px;font-weight:600;opacity:.7;cursor:pointer;user-select:none}.ff-seg span.on{opacity:1;background:#fff;color:#1d1d1f;box-shadow:0 1px 3px rgba(0,0,0,.14)}.ff-row{display:grid;grid-template-columns:1fr auto 1fr;gap:5px;align-items:center;margin-bottom:6px}.ff-row>span{opacity:.5}.ff-row2{display:grid;grid-template-columns:1fr 1.35fr;gap:6px;align-items:center;margin-bottom:6px}.ff-row select,.ff-row2 select{width:100%;min-width:0}.ff-h2{font-size:11.5px;opacity:.6;white-space:nowrap}#ff-pa,#ff-pb{margin:0!important}.ff-lab{font-size:11px;font-weight:700;opacity:.55;margin:4px 2px 4px}.ff-lab small{font-weight:normal}.ff-pills{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}.ff-pl{cursor:pointer;user-select:none}.ff-pl input{display:none}.ff-pl span{display:inline-block;border:1px solid rgba(127,127,127,.35);border-radius:999px;padding:3px 10px;font-size:12px;white-space:nowrap;line-height:1.5}.ff-pl:hover span{filter:brightness(.96)}.ff-pl input:checked+span{background:#0a84ff;color:#fff;border-color:#0a84ff}.ff-pl input:disabled+span{opacity:.35;cursor:default}#form .ff-go{display:flex;gap:6px;margin-top:0}#form .ff-go button{flex:0 0 auto;padding:0 11px;font-size:12.5px;height:32px}#form .ff-go #ff-go{flex:1;font-size:14px}.ff-ft{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;font-size:11px;opacity:.85}.ff-ft>span:first-child{opacity:.7}#ff-chgl{margin-top:6px;font-size:11px;line-height:1.5;opacity:.7;max-height:160px;overflow:auto}#ff-upb a{margin-top:8px!important}html body #form{width:330px;padding:0 12px 10px}html body #ff-hd{margin:0 -12px 8px!important;padding:8px 12px}html body #bar{padding:6px 12px;gap:6px;flex-wrap:nowrap}html body #bar button{white-space:nowrap;height:26px;padding:0 10px;font-size:12px}html body #ff-ttl,html body #ff-sp{display:none!important}html body #info{order:0;flex:1 1 auto;flex-basis:auto;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 0 0 4px}html body #wrap{padding:8px 12px;gap:8px}html body #ff-calbox{position:relative;top:auto!important;margin:0;padding:0;box-shadow:none;background:transparent!important;grid-template-columns:270px 1fr;grid-template-rows:minmax(0,1fr);gap:10px;align-items:stretch}#ff-left{display:flex;flex-direction:column;gap:6px;min-height:0;min-width:0}html body #ff-left #list{display:flex!important;flex-direction:column;gap:3px!important;overflow:auto;flex:1;min-height:0;padding:2px}html body #ff-left .day{display:grid!important;grid-template-columns:64px 1fr auto;align-items:center;gap:6px;padding:4px 8px!important;border-radius:9px!important}#ff-left .day .dh{display:contents}#ff-left .day .dh b{order:1;font-size:12.5px!important;white-space:nowrap}#ff-left .ff-spk{order:2;margin:0!important;height:14px!important}#ff-left .ff-chip{order:3;font-size:9.5px;padding:0 6px}#ff-left .day .dr{display:none}#ff-left .day.err b{grid-column:1/-1}html body #ff-left #ff-mh{font-size:12.5px!important;margin:4px 2px 2px!important}.grid{grid-template-columns:repeat(7,24px)!important}html body .grid div{width:22px;line-height:22px!important;font-size:11px}html body .cal .t{font-size:12.5px}html body #cals{padding:2px 0}html body #ff-tl{padding:8px 10px;min-height:0;overflow:hidden}#ff-tl .tl-h{margin-bottom:4px!important}#ff-tl .tl-h>b{font-size:13.5px!important}#ff-tl .ff-gos{padding:2px 8px!important;font-size:11px!important}#ff-tl .tl-n{font-size:10.5px!important}#ff-tl .tl-ax{margin-top:20px!important}html body #legend{display:none}html body #fun{margin:8px 12px 0;height:52px}";
    st.textContent+="html body #ff-left .day{grid-template-columns:62px 1fr!important;padding:6px 8px!important;align-items:center}#ff-left .day .dh b{align-self:center}.ff-gtx{order:2;display:flex;flex-wrap:wrap;gap:3px;min-width:0;align-items:center}.ff-gtx i{font-style:normal;font-size:11px;font-weight:600;padding:1px 7px;border-radius:5px;background:rgba(52,199,89,.15);color:#137a35;white-space:nowrap;line-height:1.6}.ff-gtx i.ff-x{display:none}.ff-open .ff-gtx i.ff-x{display:inline-block}.ff-more{font-size:11px;font-weight:700;padding:1px 7px;border-radius:5px;background:rgba(127,127,127,.14);color:inherit;opacity:.75;cursor:pointer;line-height:1.6;white-space:nowrap}.ff-more:hover{opacity:1;background:rgba(127,127,127,.24)}@keyframes ffIn{from{opacity:0;transform:translateY(-2px)}to{opacity:1}}";
    st.textContent+=".ff-pg{position:fixed;top:50%;left:276px;transform:translateY(-50%);width:34px;height:34px;border-radius:50%;border:1px solid rgba(127,127,127,.25);background:#fff;color:#0a84ff;box-shadow:0 2px 10px rgba(0,0,0,.18);font-size:20px;font-weight:800;line-height:1;padding:0 0 3px;cursor:pointer;z-index:9;font-family:inherit}.ff-pg:hover{filter:brightness(.95)}body.ff-vlist .ff-pg{left:auto;right:6px}.ff-pdots{position:fixed;bottom:8px;left:calc(50% + 140px);transform:translateX(-50%);display:flex;gap:5px;align-items:center;font-size:11px;font-weight:700;z-index:9;cursor:pointer;user-select:none}.ff-pdots span{opacity:.45}.ff-pdots span.on{opacity:.9}.ff-pdots i{width:7px;height:7px;border-radius:4px;background:rgba(127,127,127,.35)}.ff-pdots i.on{width:18px;background:#0a84ff}html body.ff-vlist #wrap{padding-right:46px}html body.ff-vlist #ff-calbox{grid-template-columns:1fr!important}html body.ff-vlist #ff-tl{display:none!important}html body.ff-vlist #ff-left{display:grid!important;grid-template-columns:270px 1fr;gap:12px;align-items:start;height:100%}html body.ff-vlist #ff-left #list{height:calc(100% - 22px);display:grid!important;grid-template-columns:repeat(auto-fill,minmax(400px,1fr))!important;align-content:start;gap:6px!important}html body.ff-vlist #ff-left #ff-mh{grid-column:1/-1}";
    st.textContent+="html body .ff-gtx{display:grid;grid-template-columns:repeat(2,max-content);gap:2px 12px;align-items:center}html body .ff-gtx i{background:transparent;padding:0;border-radius:0;display:grid;grid-template-columns:42px auto;font-size:13.8px;line-height:1.5}html body .ff-gtx i.ff-x{display:none}html body .ff-open .ff-gtx i.ff-x{display:grid}.ff-gtx i u{text-decoration:none;color:#8a8a8e;font-weight:600;font-size:12.6px;align-self:center;white-space:nowrap}.ff-gtx i s{text-decoration:none;color:#1d1d1f;font-weight:700;border-left:3px solid #34c759;padding-left:5px;white-space:nowrap}.ff-gtx .ff-more{justify-self:start}html body:not(.ff-vlist) .ff-gtx{grid-template-columns:max-content}";
    const render=()=>{
     if(!opt)return;
     const sorted=[...results].sort((p,q)=>(p.y-q.y)||(p.m-q.m)||(p.d-q.d));
     const hit=sorted.filter(o=>o.gaps&&o.gaps.length).length;
     const state=saved?"📂 저장된 결과":stopped?(cnt<total?"⏹ 중지됨":"✔ 완료"):cnt>=total?"✔ 완료":paused?"⏸ 일시정지 중":"⏳ 확인 중...";
     const WHAT=opt.mode==="B"?`${hm(opt.s)}~${hm(opt.e)} 안에서 ${opt.minB||60}분 이상 빈 곳`:`${opt.min}분 이상 빈 곳 (${opt.ab?"10:00":"10:20"}~19:00)`;
     const ROOMS=(opt.jr?"주니어 라인만 (9-+주, 10-빌+주)":opt.x9?"1-돌1~7-대, 9-+주, 10-빌+주":"1-돌1~7-대")+(opt.ab?", 아반포함":"")+(opt.mu90?", 직전 1시간30분 메이크업+피팅 여유":opt.mu60?", 직전 1시간 메이크업 여유":"");
     document.getElementById("info").innerHTML=`<b>${opt.a[0]}.${opt.a[1]} ~ ${opt.b[0]}.${opt.b[1]} · ${esc(WHAT)}</b> <span style="color:#777">(${esc(ROOMS)}, 월·화 제외)</span> &nbsp; ${state} ${cnt}/${total} · 빈 곳 있는 날 <b>${hit}일</b>`;
     const byKey={};results.forEach(o=>{byKey[`${o.y}-${o.m}-${o.d}`]=o;});
     let h="";
     const aK=opt.a[0]*12+opt.a[1]-1,bK=opt.b[0]*12+opt.b[1]-1;
     if(vkOpt!==opt){vkOpt=opt;vk=null;}
     if(vk==null||vk<aK||vk>bK){const nw=new Date(),tk=nw.getFullYear()*12+nw.getMonth();vk=Math.min(Math.max(tk,aK),bK);}
     const inM=o=>o.y*12+o.m-1===vk,mHit=k=>results.filter(o=>o.y*12+o.m-1===k&&o.gaps&&o.gaps.length).length;
     for(let k=aK;k<=bK;k++){const y=Math.floor(k/12),m=k%12+1,isOn=k===vk;
      const first=new Date(y,m-1,1).getDay(),last=new Date(y,m,0).getDate();
      let g=`<div class="cal ${isOn?"on":"off"}" data-mk="${k}"${isOn?"":` title="${y}년 ${m}월 · 빈 곳 ${mHit(k)}일 (눌러서 보기)"`}><div class="t"><button class="ff-nav" data-nav="-1" title="이전 달 (←)"${vk<=aK?" disabled":""}>◀</button><span>${y}년 ${m}월</span><button class="ff-nav" data-nav="1" title="다음 달 (→)"${vk>=bK?" disabled":""}>▶</button></div><div class="grid">`+[...W].map((w,i)=>`<div style="color:${i===0?"#d32f2f":i===6?"#1565c0":"#555"};font-weight:bold">${w}</div>`).join("");
      for(let i=0;i<first;i++)g+=`<div></div>`;
      for(let d=1;d<=last;d++){
       const wd=new Date(y,m-1,d).getDay(),o=byKey[`${y}-${m}-${d}`];
       let bg="#fff",fg="#333",bd="1px solid #ddd",tip="확인 전";
       const nw=new Date(),isT=y===nw.getFullYear()&&m===nw.getMonth()+1&&d===nw.getDate(),isP=new Date(y,m-1,d)<new Date(nw.getFullYear(),nw.getMonth(),nw.getDate()+1);
       if(SKIP_WEEKDAYS.includes(wd)||isHoli(y,m,d)){bg="#f3f3f3";fg="#bbb";tip=isHoli(y,m,d)?"휴무 (연휴)":"제외";}
       else if(isP&&!o){bg="#f3f3f3";fg="#bbb";tip=isT?"오늘 (검색 안 함)":"지난 날짜";}
       else if(o){bg=colorOf(o);tip=msgOf(o);if(o.err){fg="#333";}else if(o.gaps.length){fg="#1b5e20";bd="1px solid #43a047";}else fg="#7f1d1d";}
       g+=`<div${isOn&&o&&o.gaps&&o.gaps.length?` data-k="${y}-${m}-${d}"`:""} title="${esc(isT?"오늘 · "+tip:tip)}" style="background:${bg};color:${fg};border:${bd};font-weight:${o&&o.gaps&&o.gaps.length?"bold":"normal"}${isT?";outline:2px solid #e53935;outline-offset:-1px":""}${o&&o.gaps&&o.gaps.length?lvSt(o):""}${isHoli(y,m,d)?";text-decoration:line-through;text-decoration-color:#e53935;text-decoration-thickness:2px":""}">${isT?`<span style="color:#e53935;font-size:9px">▶</span>`:""}${d}</div>`;
      }
      g+=`</div>`;
      h+=g+`</div>`;
     }
     let dots="";if(bK>aK){dots=`<div class="ff-dots">`;for(let k=aK;k<=bK;k++)dots+=`<i data-go="${k}" class="${k===vk?"on":""}" title="${Math.floor(k/12)}년 ${k%12+1}월 · 빈 곳 ${mHit(k)}일"></i>`;dots+=`</div>`;}
     {const cs=document.getElementById("cals");{const br=document.getElementById("bar"),bx=document.getElementById("ff-calbox");if(bx){bx.style.top=(br?br.offsetHeight:0)+"px";if(br&&!br.__ro&&window.ResizeObserver){br.__ro=new ResizeObserver(()=>{const c=document.getElementById("ff-calbox");if(c)c.style.top=br.offsetHeight+"px";});br.__ro.observe(br);}}}cs.innerHTML=`<div id="ff-trk">${h}</div>${dots}`;const tr=cs.firstChild;centerTrk(lastOff);}
     const shown=sorted.filter(o=>inM(o)&&(o.err||o.gaps.length));
     const allRooms=lineSet().sort((a,b)=>roomNo(a)-roomNo(b));
     {const ks=shown.filter(o=>o.gaps&&o.gaps.length).map(o=>`${o.y}-${o.m}-${o.d}`);if(!ks.includes(selK))selK=ks[0]||null;}
     let l=`<div id="ff-mh">📅 ${vk%12+1}월 빈 일정 · ${mHit(vk)}일</div>`;
     if(!shown.length&&cnt)l+=`<div style="color:#888">${vk%12+1}월에는 아직 빈 곳 있는 날이 없어요.</div>`;
     shown.forEach(o=>{
      const dd=`${o.m}/${o.d}(${W[new Date(o.y,o.m-1,o.d).getDay()]})`;
      if(o.err){l+=`<div class="day err"><b>❓ ${dd}</b><div style="color:#777">${esc(o.err)}</div></div>`;return;}
      const rs=[...new Set(o.gaps.map(g=>g.room))].sort((a,b)=>roomNo(a)-roomNo(b));
      l+=`<div class="day${openK.has(`${o.y}-${o.m}-${o.d}`)?" ff-open":""}" data-k="${o.y}-${o.m}-${o.d}"><div class="dh"><b>${dd}</b></div>${gapTx(o)}<div class="dr" title="${esc(rs.join(", "))}">${rs.length}라인 · ${esc(rs.join(", "))}</div></div>`;
     });
     document.getElementById("list").innerHTML=l;drawTL();
     {const fu=document.getElementById("fun");
      if(fu){
       const pct=total?Math.min(100,cnt/total*100):0,trk=fu.querySelector(".trk"),x=trk.offsetLeft+trk.offsetWidth*pct/100;
       fu.querySelector(".fill").style.width=pct+"%";
       fu.querySelector(".rn").style.left=x+"px";fu.querySelector(".dust").style.left=(x-50)+"px";
       const done=!saved&&total&&(cnt>=total||stopped)&&!fu.dataset.gone;
       fu.className=paused?"pz":done?"dn":"";
       fu.querySelector(".rn").innerHTML=done?'<span style="font-size:28px">🎅🎁</span>':'<span><i class="sg">🛷<b>🎅</b></i><i class="rope"></i><i class="rd">🦌</i></span>';
       fu.querySelector(".msg").textContent=paused?`잠깐 쉬는 중... (${cnt}/${total}일)`:done?(cnt<total?`⏹ 멈췄어요 · 빈 곳 있는 날 ${hit}일`:`🎉 다 찾았어요! 빈 곳 있는 날 ${hit}일`):`찾는 중 · ${cnt}/${total}일 (${Math.round(pct)}%)`;
       if(saved&&fu.style.display!="none"){fu.style.display="none";setTimeout(()=>{fitBox();drawTL();},0);}
       if(done&&!fu.dataset.t)fu.dataset.t=setTimeout(()=>{fu.dataset.gone=1;fu.style.display="none";fitBox();drawTL();},6000);
      }}
     if(hov)setHl(hov,false);
    };
    const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({opt,results:results.map(({y,m,d,err,gaps,url,lines})=>({y,m,d,err,gaps,url,lines})),cnt,total,at:Date.now()}));}catch(e){}};
    // ===== 🔄 업데이트 확인 (1.0.35) =====
    const UPD_URL="https://raw.githubusercontent.com/porch3072-wq/free-time/main/free-time.user.js";
    const verCmp=(a,b)=>{const x=String(a).split(".").map(Number),y=String(b).split(".").map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0?1:-1;}return 0;};
    let latestVer=null;
    const showUpd=root=>{if(!latestVer||!root)return;const b=root.querySelector("#ff-upb"),ok=root.querySelector("#ff-upok"),nd=root.querySelector("#ff-upneed");if(!b||!ok)return;
     if(verCmp(latestVer,VER)>0){b.innerHTML=`<a href="${UPD_URL}" target="_blank" title="눌러서 Tampermonkey로 업데이트" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 0 0;padding:9px 12px;border-radius:10px;background:#fff4e5;border:1px solid #ffd8a8;text-decoration:none;color:#b45309;font-size:13px;font-weight:700;line-height:1.4"><span style="color:#b45309">🔔 새 버전 ${esc(latestVer)}가 나왔어요<br><span style="font-weight:500;font-size:11.5px;color:#c2410c">지금 쓰는 버전 ${VER} · 눌러서 업데이트</span></span><span style="flex:none;background:#ff9500;color:#fff;padding:5px 12px;border-radius:999px;font-size:12.5px">업데이트</span></a>`;ok.innerHTML="";if(nd)nd.innerHTML=` <span style="color:#ff9500;font-weight:700">· 업데이트 필요</span>`;}
     else{b.innerHTML="";if(nd)nd.innerHTML="";ok.innerHTML=`<span style="font-size:12px;font-weight:600;color:#1f9d4c;background:#e9f8ee;padding:3px 10px;border-radius:999px">✅ 최신 버전이에요</span>`;}
    };
    const checkUpd=root=>{if(latestVer){showUpd(root);return;}fetch(UPD_URL+"?t="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.text():"").then(t=>{const m=/@version\s+([\d.]+)/.exec(t||"");if(m){latestVer=m[1];showUpd(document.getElementById("form"));try{window.__ffFit&&window.__ffFit();}catch(e){}}}).catch(()=>{});};
    const showForm=prev=>{
     document.body.innerHTML="";
     let ym0={y:new Date().getFullYear(),m:new Date().getMonth()+1};
     try{ym0=curYM(OP.document)||ym0;}catch(e){}
     const td=new Date(),minK=td.getFullYear()*12+td.getMonth()-2,maxK=(td.getFullYear()+1)*12+11;
     const ymOpts=()=>{let h="";for(let k=minK;k<=maxK;k++){const y=Math.floor(k/12),m=k%12+1;h+=`<option value="${y}-${m}">${y}년 ${m}월</option>`;}return h;};
     {const k0=Math.min(Math.max(ym0.y*12+ym0.m-1,minK),maxK);ym0={y:Math.floor(k0/12),m:k0%12+1};}
     const tOpts=sel=>{let h="";for(let t=10*60;t<=19*60;t+=10){const H=Math.floor(t/60),mm=t%60;h+=`<option value="${t}"${t===sel?" selected":""}>${p2(H)}:${p2(mm)}</option>`;}return h;};
     let minOpts="";for(let v=10;v<=300;v+=10)minOpts+=`<option value="${v}"${v===60?" selected":""}>${v}분 이상</option>`;
     let last=null;try{last=JSON.parse(localStorage.getItem(KEY)||"null");}catch(e){}
     const f=document.createElement("div");f.id="form";
     f.innerHTML=`<select id="ff-mode" style="display:none"><option value="A">① 필요한 시간으로 찾기</option><option value="B">② 원하는 시간대로 찾기</option></select><div class="ff-seg"><span data-v="A" class="on">① 필요한 시간</span><span data-v="B">② 원하는 시간대</span></div><div class="ff-row" title="찾을 기간"><select id="ff-a">${ymOpts()}</select><span>~</span><select id="ff-b">${ymOpts()}</select></div><div id="ff-pa"><div class="ff-row2"><select id="ff-m" title="필요한 시간">${minOpts}</select><span class="ff-h2"><span id="ff-win">10:20</span>~19:00 · 월·화 제외</span></div></div><div id="ff-pb" style="display:none"><div class="ff-row" title="원하는 시간대"><select id="ff-s">${tOpts(14*60)}</select><span>~</span><select id="ff-e">${tOpts(16*60)}</select></div><div class="ff-row2"><select id="ff-mb" title="필요한 시간">${minOpts}</select><span class="ff-h2">시간대 안에서 · 월·화 제외</span></div></div><div class="ff-lab">조건 <small>누르면 켜져요</small></div><div class="ff-pills"><label class="ff-pl" title="9-+주, 10-빌+주도 포함"><input type="checkbox" id="ff-x9"><span>주니어 라인 포함</span></label><label class="ff-pl" title="9-+주·10-빌+주만 찾기"><input type="checkbox" id="ff-jr"><span>주니어 라인만</span></label><label class="ff-pl" title="10:00부터 확인"><input type="checkbox" id="ff-ab"><span>아반 포함</span></label><label class="ff-pl" title="앞에 1시간 여유"><input type="checkbox" id="ff-mu60"><span>메이크업 1시간</span></label><label class="ff-pl" title="앞에 1시간 30분 여유"><input type="checkbox" id="ff-mu90"><span>메이크업+피팅 1시간30분</span></label></div><div class="ff-go">`+(last?`<button id="ff-last" class="ff-lastb" title="${new Date(last.at).toLocaleString()} 결과">📂 지난 결과</button>`:"")+`<button id="ff-x">취소</button><button id="ff-go">찾기</button></div><div id="ff-upb"></div><div class="ff-ft"><span>v${VER}<span id="ff-upneed"></span> · <a id="ff-chm" href="javascript:void 0">변경 내역</a><span id="ff-chs"></span></span><span id="ff-upok"></span></div><div id="ff-chgl" style="display:none">${CHANGES.map(c=>"· "+c).join("<br>")} <a id="ff-chl" href="javascript:void 0">접기</a></div>`;
     {const nm=document.createElement("div");nm.id="ff-nm";while(f.firstChild)nm.appendChild(f.firstChild);const hd=document.createElement("div");hd.id="ff-hd";hd.innerHTML=`<b>빈 시간 찾기</b><small>v${VER}</small><span class="ff-sp2"></span><label class="ff-sw" title="쉬운모드 켜기/끄기"><input type="checkbox" class="ff-swi"><span></span>🐣 쉬운</label>${themeSel()}`;hd.style.cssText="margin-bottom:4px";f.appendChild(hd);f.appendChild(nm);
      const ez=document.createElement("div");ez.id="ff-ez";ez.style.display="none";
      const eb=new Date(td.getFullYear(),td.getMonth()+2,1);
      ez.innerHTML=`<div style="font-size:12px;color:#888;line-height:1.5">내일 ~ ${eb.getFullYear()}년 ${eb.getMonth()+1}월 말까지 · 10:20~19:00</div><div style="display:flex;gap:8px;margin:8px 0 10px">${[["돌1T",20],["몬나니",30],["돌2T",40],["돌3T",60]].map(([t,m])=>`<button class="ff-ezb" data-m="${m}" style="flex:1;padding:10px 0;font-size:17px;font-weight:bold;line-height:1.3">${t}<br><span style="font-size:11px;font-weight:normal">${m}분</span></button>`).join("")}</div>${last?`<button id="ff-ezl">📂 지난 결과 보기</button> `:""}<button id="ff-ezx">닫기</button>`;
      f.appendChild(ez);}
     document.body.appendChild(f);bindTheme();checkUpd(f);
     const fit=()=>{try{const r=f.getBoundingClientRect();window.resizeTo(Math.max(420,Math.ceil(r.width)+40+(window.outerWidth-window.innerWidth)),Math.min(screen.availHeight,Math.ceil(r.bottom)+24+(window.outerHeight-window.innerHeight)));}catch(e){}};
     window.__ffFit=fit;fit();setTimeout(fit,50);
     {const sh=f.querySelector("#ff-chs"),l=f.querySelector("#ff-chgl"),tg=o=>{sh.style.display=o?"none":"";l.style.display=o?"":"none";fit();};f.querySelector("#ff-chm").onclick=()=>tg(l.style.display=="none"?1:0);f.querySelector("#ff-chl").onclick=()=>tg(0);}
     const q=id=>f.querySelector("#"+id);
     const setMode=()=>{const b=q("ff-mode").value==="B";q("ff-pa").style.display=b?"none":"";q("ff-pb").style.display=b?"":"none";f.querySelectorAll(".ff-seg span").forEach(x=>x.classList.toggle("on",x.dataset.v===q("ff-mode").value));};
     q("ff-mode").onchange=setMode;f.querySelectorAll(".ff-seg span").forEach(x=>x.onclick=()=>{q("ff-mode").value=x.dataset.v;setMode();fit();});
     {const jr=q("ff-jr"),x9=q("ff-x9"),sync=()=>{x9.disabled=jr.checked;x9.parentNode.style.opacity=jr.checked?".4":"";};jr.addEventListener("change",sync);setTimeout(sync,0);}
     q("ff-ab").onchange=()=>{q("ff-win").textContent=q("ff-ab").checked?"10:00":"10:20";};
     q("ff-a").value=`${ym0.y}-${ym0.m}`;q("ff-b").value=`${ym0.y}-${ym0.m}`;
     if(prev){q("ff-a").value=prev.a.join("-");q("ff-b").value=prev.b.join("-");q("ff-m").value=prev.min;q("ff-s").value=prev.s;q("ff-mb").value=prev.minB||60;q("ff-e").value=prev.e;q("ff-x9").checked=prev.x9;q("ff-jr").checked=!!prev.jr;q("ff-ab").checked=prev.ab;q("ff-mu60").checked=!!prev.mu60;q("ff-mu90").checked=!!prev.mu90;q("ff-mode").value=prev.mode;["ff-a","ff-b"].forEach(id=>{if(!q(id).value)q(id).value=`${ym0.y}-${ym0.m}`;});q("ff-win").textContent=prev.ab?"10:00":"10:20";setMode();}
     q("ff-x").onclick=()=>{if(opt)layout();else window.close();if(opt)render();};
     if(last)q("ff-last").onclick=()=>{opt=last.opt;results=last.results;cnt=last.cnt;total=last.total;saved=true;stopped=true;layout();render();};
     {const EZ_KEY="ffEasy";
      const setEz=on=>{f.querySelectorAll(".ff-swi").forEach(c=>c.checked=on);q("ff-nm").style.display=on?"none":"";q("ff-ez").style.display=on?"":"none";try{localStorage.setItem(EZ_KEY,on?"1":"0");}catch(e){}fit();setTimeout(fit,50);};
      f.querySelectorAll(".ff-swi").forEach(c=>c.onchange=()=>setTimeout(()=>setEz(c.checked),180));
      q("ff-ezx").onclick=()=>q("ff-x").click();
      if(last)q("ff-ezl").onclick=()=>q("ff-last").click();
      const eb=new Date(td.getFullYear(),td.getMonth()+2,1);
      f.querySelectorAll(".ff-ezb").forEach(bt=>bt.onclick=()=>start({a:[td.getFullYear(),td.getMonth()+1],b:[eb.getFullYear(),eb.getMonth()+1],min:+bt.dataset.m,mode:"A",minB:60,s:14*60,e:16*60,x9:false,jr:false,ab:false,mu60:false,mu90:false,easy:1}));
      let on=false;try{on=localStorage.getItem(EZ_KEY)==="1";}catch(e){}
      if(on)setEz(true);}
     q("ff-go").onclick=()=>{
      const o={a:q("ff-a").value.split("-").map(Number),b:q("ff-b").value.split("-").map(Number),min:+q("ff-m").value,mode:q("ff-mode").value,minB:+q("ff-mb").value,s:+q("ff-s").value,e:+q("ff-e").value,x9:q("ff-x9").checked&&!q("ff-jr").checked,jr:q("ff-jr").checked,ab:q("ff-ab").checked,mu60:q("ff-mu60").checked,mu90:q("ff-mu90").checked};
      if(o.a[0]*12+o.a[1]>o.b[0]*12+o.b[1]){alert("시작 달이 끝 달보다 뒤예요.");return;}
      if(o.mode==="B"&&o.e<=o.s){alert("끝 시간이 시작 시간보다 뒤여야 해요.");return;}
          if(o.mode==="B"&&o.e-o.s<o.minB){alert("필요한 시간이 시간대보다 길어요.");return;}
      start(o);
     };
    };
    const layout=()=>{
     try{if(window.outerWidth<900||window.outerHeight<560)window.resizeTo(Math.min(screen.availWidth,960),Math.min(screen.availHeight,660));}catch(e){}
     document.body.innerHTML=`<div id="bar"><b id="ff-ttl">빈 시간 찾기 결과</b><span id="ff-sp"></span><button id="b-p">⏸ 일시정지</button><button id="b-s">⏹ 중지</button><button id="b-a">🔁 조건 바꿔 다시 찾기</button><button id="b-c">닫기</button>${themeSel()}<span id="info"></span></div><div id="fun"><div class="msg"></div><div class="trk"><div class="fill"></div></div><div class="dust">✨</div><div class="rn"><span><i class="sg">🛷<b>🎅</b></i><i class="rope"></i><i class="rd">🦌</i></span></div><div class="goal">🏠</div></div><div id="wrap"><div id="ff-calbox"><div id="ff-left"><div id="cals"></div><div id="list"></div></div><div id="ff-tl"></div></div></div><div id="legend">달력 색: 진한 초록일수록 빈 시간이 많아요 / 빨강=없음 / 진회색=확인 실패 / 흐린 칸=월·화 제외 · 날짜나 카드를 누르면 오른쪽에 그날 라인별 빈 시간이 보이고, 📅 스케줄표에서 보기를 누르면 스케줄표가 그 날짜로 이동해 빈 시간(주황 테두리)·메이크업(보라 점선)이 표시돼요 · 이 창은 원래 페이지를 새로고침하거나 이동해도 남아 있어요</div>`;
     {const VK="ffView";const pg=document.createElement("button");pg.className="ff-pg";const dt=document.createElement("div");dt.className="ff-pdots";dt.innerHTML=`<span data-v="list">빈 일정</span><i data-v="list"></i><i data-v="tl"></i><span data-v="tl">막대그래프</span>`;document.body.appendChild(pg);document.body.appendChild(dt);const setV=(v,sv)=>{const L=v==="list";document.body.classList.toggle("ff-vlist",L);pg.textContent=L?"›":"‹";pg.title=L?"막대그래프 보기":"빈 일정 넓게 보기";dt.querySelectorAll("[data-v]").forEach(x=>x.classList.toggle("on",x.dataset.v===v));if(sv){try{localStorage.setItem(VK,v);}catch(e){}}try{fitBox();drawTL();}catch(e){}};pg.onclick=()=>setV(document.body.classList.contains("ff-vlist")?"tl":"list",1);dt.onclick=e=>{const t=e.target.closest("[data-v]");if(t)setV(t.dataset.v,1);};let v0="list";try{v0=localStorage.getItem(VK)==="tl"?"tl":"list";}catch(e){}setV(v0,0);}
     const b=id=>document.getElementById(id);bindTheme();
     const wrap=b("wrap");
     wrap.addEventListener("mouseover",e=>{const t=e.target.closest("[data-k]");if(!t){if(hov)setHl(null);return;}if(t.dataset.k!==hov)setHl(t.dataset.k,!t.classList.contains("day"));});
     wrap.addEventListener("mouseleave",()=>setHl(null));
     let dragMoved=false;
     const goM=k=>{const aK=opt.a[0]*12+opt.a[1]-1,bK=opt.b[0]*12+opt.b[1]-1;k=Math.min(Math.max(k,aK),bK);if(k!==vk){vk=k;setHl(null);render();}else centerTrk(lastOff);};
     {const cs=b("cals");let sx=null,sy=0,base=0,dx=0,horiz=null,pid=null;
      cs.addEventListener("pointerdown",e=>{if(e.button!==0||!opt)return;sx=e.clientX;sy=e.clientY;dx=0;horiz=null;base=lastOff||0;pid=e.pointerId;});
      cs.addEventListener("pointermove",e=>{if(sx==null||e.pointerId!==pid)return;dx=e.clientX-sx;const dy=e.clientY-sy;if(horiz==null&&(Math.abs(dx)>6||Math.abs(dy)>6)){horiz=Math.abs(dx)>Math.abs(dy);if(horiz)try{cs.setPointerCapture(pid);}catch(_){}}if(!horiz)return;const tr=b("ff-trk");if(tr){tr.classList.remove("anim");tr.style.transform=`translateX(${base+dx}px)`;}});
      const end=e=>{if(sx==null)return;const was=horiz;sx=null;if(!was)return;dragMoved=true;setTimeout(()=>dragMoved=false,50);const tr=b("ff-trk"),on=tr&&tr.querySelector(".cal.on"),w=on?on.offsetWidth+14:200;lastOff=base+dx;const step=Math.abs(dx)<40?0:-Math.sign(dx)*Math.max(1,Math.round(Math.abs(dx)/w));goM(vk+step);};
      cs.addEventListener("pointerup",end);cs.addEventListener("pointercancel",end);
      let wt=0;cs.addEventListener("wheel",e=>{e.preventDefault();const on=cs.querySelector(".cal.on");if(!on||!opt)return;{const P=30,cr=cs.getBoundingClientRect(),hit=[on,on.previousElementSibling,on.nextElementSibling].some(c=>{if(!c||!c.classList||!c.classList.contains("cal"))return false;const r=c.getBoundingClientRect(),L=Math.max(r.left-P,cr.left),R=Math.min(r.right+P,cr.right);return L<R&&e.clientX>=L&&e.clientX<=R&&e.clientY>=r.top-P&&e.clientY<=r.bottom+P;});if(!hit)return;}const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)<8)return;const n=Date.now();if(n-wt<30)return;wt=n;goM(vk+(d>0?1:-1));},{passive:false});}
     window.onkeydown=e=>{if(!document.getElementById("cals")||/^(SELECT|INPUT|TEXTAREA)$/.test((e.target.tagName||"")))return;const d=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!d||!opt)return;const aK=opt.a[0]*12+opt.a[1]-1,bK=opt.b[0]*12+opt.b[1]-1,n=vk+d;if(n<aK||n>bK)return;e.preventDefault();vk=n;render();};
     wrap.addEventListener("click",e=>{
      if(dragMoved){dragMoved=false;return;}
      {const oc=e.target.closest(".cal.off");if(oc){goM(+oc.dataset.mk);return;}}
      {const nv=e.target.closest("[data-nav],[data-go]");if(nv){if(!nv.disabled){vk=nv.dataset.go!=null?+nv.dataset.go:vk+(+nv.dataset.nav);setHl(null);render();document.getElementById("list").scrollTop=0;}return;}}
      const mo=e.target.closest(".ff-more");if(mo){const d=mo.closest(".day"),op=!d.classList.contains("ff-open");d.classList.toggle("ff-open",op);if(op)openK.add(d.dataset.k);else openK.delete(d.dataset.k);mo.textContent=op?"접기":"+"+mo.dataset.n;}const t=e.target.closest("[data-k]");if(!t)return;if(!t.classList.contains("ff-gos")){selK=t.dataset.k;drawTL();return;}
      const o=results.find(x=>`${x.y}-${x.m}-${x.d}`===t.dataset.k);
      const note=msg=>{const n=document.getElementById("info");if(n){const sp=document.createElement("span");sp.style.cssText="margin-left:10px;color:#e65100;font-weight:bold";sp.textContent=msg;n.appendChild(sp);setTimeout(()=>sp.remove(),3000);}};
      if(!o||!o.url){note("이 날짜는 주소를 몰라서 이동할 수 없어요. 다시 찾기 후 눌러 주세요.");return;}
      try{if(!OP||OP.closed)throw 0;focus=o;holdUntil=Date.now()+6000;OP.location.href=o.url;OP.focus();{const t0=Date.now(),nm=u=>{try{return decodeURIComponent(String(u)).replace(/#.*$/,"");}catch(e){return String(u);}};const chk=()=>{if(holdUntil<Date.now())return;let ok=false;try{ok=nm(OP.location.href)===nm(o.url)&&OP.document.readyState==="complete";}catch(e){}if(ok&&Date.now()-t0>200){holdUntil=Date.now()+500;return;}setTimeout(chk,100);};setTimeout(chk,100);}note(`📅 ${o.m}/${o.d} 스케줄로 이동했어요`);}
      catch(err){note("원래 스케줄 창이 닫혀 있어요. 스케줄 페이지에서 다시 열어 주세요.");}
     });
     b("b-p").onclick=()=>{paused=!paused;b("b-p").textContent=paused?"▶ 계속":"⏸ 일시정지";render();};
     b("b-s").onclick=()=>{stopped=true;queue.length=0;paused=false;render();};
     b("b-a").onclick=()=>{stopped=true;queue.length=0;runId++;showForm(opt);};
     b("b-c").onclick=()=>{stopped=true;queue.length=0;window.close();};
     if(stopped){b("b-p").style.display="none";b("b-s").style.display="none";}
    };
    const start=async o=>{openK.clear();
     const myRun=++runId;
     opt=o;results=[];cnt=0;paused=false;stopped=false;saved=false;pageCache.clear();
     let doc,href;
     try{doc=OP.document;href=OP.location.href;}catch(e){alert("원래 스케줄 페이지를 찾을 수 없어요. 스케줄 페이지에서 북마크를 다시 눌러 주세요.");return;}
     let dayFrame=null;
     if(!/1-돌1/.test(ns(doc.body?doc.body.textContent:""))||!/schedule2n/i.test(href)){
      // 고객관리·월스케줄에서 연 경우: 일스케줄 페이지를 숨겨서 열고 날짜 주소 모양을 알아냄
      const n=document.getElementById("info");if(n)n.textContent="⏳ 일스케줄 페이지 확인 중...";
      dayFrame=document.createElement("iframe");dayFrame.style.cssText="position:fixed;left:-30000px;top:0;width:2200px;height:4000px;border:0;visibility:hidden";
      await new Promise(res=>{let done=false;const fin=async()=>{if(done)return;done=true;for(let i=0;i<50;i++){try{if(/1-돌1/.test(ns(dayFrame.contentDocument.body.textContent)))break;}catch(e){}await sleep(100);}res();};dayFrame.onload=fin;setTimeout(fin,15000);dayFrame.src=new URL("/schedule2n.htm",href).href;document.documentElement.appendChild(dayFrame);});
      try{doc=dayFrame.contentDocument;href=dayFrame.contentWindow.location.href;}catch(e){}
     }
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
     const tmr=new Date();tmr.setHours(0,0,0,0);tmr.setDate(tmr.getDate()+1);
     for(let y=o.a[0],m=o.a[1];y*12+m<=o.b[0]*12+o.b[1];m===12?(y++,m=1):m++){const last=new Date(y,m,0).getDate();for(let d=1;d<=last;d++){const dt=new Date(y,m-1,d);if(dt>=tmr&&!SKIP_WEEKDAYS.includes(dt.getDay())&&!isHoli(y,m,d))dates.push([y,m,d]);}}
     total=dates.length;
     layout();
     if(dayFrame)dayFrame.remove();
     if(!makeUrl(ym.y,ym.m,1)){stopped=true;layout();render();document.getElementById("list").innerHTML=`<div class="day err"><b>❓ 날짜 주소 모양을 알아내지 못했어요.</b>달력에서 날짜 하나를 눌렀을 때 주소창 주소를 알려주세요.</div>`;console.log("base:",base);return;}
     render();
     const toMin=t=>{const m=t.match(/^(\d{1,2}):(\d{2})$/);if(!m)return null;let h=+m[1];if(h<8)h+=12;return h*60+ +m[2];};
     const isEmpty=td=>{const v=(td.innerText||td.textContent||"").replace(/\d{1,2}:\d{2}/g,"").replace(/[\s\-~:·.,]/g,"");return v==="";};
     const blankFrame=()=>{const f=document.createElement("iframe");f.style.cssText="position:fixed;left:-30000px;top:0;width:2200px;height:4000px;border:0;visibility:hidden";return f;};
     const slowLoad=url=>new Promise(res=>{
      const f=blankFrame();
      let fin0=false;const fin=async()=>{if(fin0)return;fin0=true;for(let i=0;i<20;i++){try{if(/1-돌1/.test(ns(f.contentDocument.body.textContent)))break;}catch(e){}await sleep(100);}res(f);};
      f.onload=fin;setTimeout(fin,15000);f.src=url;document.documentElement.appendChild(f);
     });
     const fastLoad=async url=>{
      const r=await fetch(url,{credentials:"include",cache:"no-store"});
      const buf=await r.arrayBuffer();
      let cs=((r.headers.get("content-type")||"").match(/charset=([\w-]+)/i)||[])[1];
      if(!cs){const head=new TextDecoder("latin1").decode(buf.slice(0,4096));cs=(head.match(/charset\s*=\s*["']?([\w-]+)/i)||[])[1]||"utf-8";}
      let html;try{html=new TextDecoder(cs).decode(buf);}catch(e){html=new TextDecoder("utf-8").decode(buf);}
      const dt=(html.match(/^\s*<!doctype[^>]*>/i)||[""])[0];
      const pd=new DOMParser().parseFromString(html,"text/html");
      pd.querySelectorAll("script,iframe,frame,video,audio,embed,object").forEach(e=>e.remove());
      pd.querySelectorAll("img").forEach(e=>{e.removeAttribute("src");e.removeAttribute("srcset");});
      const bs=pd.createElement("base");bs.href=url;pd.head.prepend(bs);
      const f=blankFrame();f.setAttribute("sandbox","allow-same-origin");
      await new Promise(res=>{f.onload=res;setTimeout(res,10000);f.srcdoc=dt+pd.documentElement.outerHTML;document.documentElement.appendChild(f);});
      return f;
     };
     const extract=d=>{
      const leaf=[...d.querySelectorAll("td,th")].filter(c=>!c.querySelector("td"));
      const rect=new Map(leaf.map(c=>[c,c.getBoundingClientRect()]));
      const a=leaf.find(c=>/^1-돌1/.test(ns(c.textContent)));
      if(!a)return{err:"'1-돌1' 칸을 못 찾음"};
      const ra=rect.get(a),L=ra.left,T=ra.bottom;
      const hs=leaf.filter(h=>Math.abs(rect.get(h).top-ra.top)<3&&ns(h.textContent));
      leaf.filter(h=>/^1[23]-/.test(ns(h.textContent))&&rect.get(h).top<=T+2).forEach(h=>{if(!hs.includes(h))hs.push(h);});
      const times=leaf.map(c=>({c,r:rect.get(c),t:toMin(ns(c.textContent))})).filter(x=>x.t!=null&&x.r.right<=L+2&&x.r.top>=T-2).sort((x,y)=>x.r.top-y.r.top);
      if(!times.length)return{err:"왼쪽 시간 칸(09:00 같은)을 못 찾음"};
      times.forEach((x,i)=>{const nx=times[i+1];x.end=nx&&nx.t>x.t?nx.t:x.t+10;});
      const roomH=hs.filter(h=>/^(\d|10)-/.test(ns(h.textContent))&&!/^1[1-9]-/.test(ns(h.textContent)));
      const Rall=Math.max(ra.right,...roomH.map(h=>rect.get(h).right));
      const below=leaf.filter(c=>rect.get(c).top>=T-2);
      const body=below.filter(c=>{const r=rect.get(c);return r.left>=L-2&&r.right<=Rall+2;});
      const headers=hs.map(h=>{
       const r=rect.get(h),mx=r.left+r.width/2,name=ns(h.textContent).slice(0,12);
       const pool=(mx<=Rall?body:below).filter(c=>{const q=rect.get(c);return mx>=q.left&&mx<=q.right;});
       const free=times.map(x=>{const my=x.r.top+x.r.height/2;const c=pool.find(c=>{const q=rect.get(c);return my>=q.top&&my<=q.bottom;});return!!(c&&isEmpty(c));});
       return{name,mx,r:r.right,free};
      });
      return{M:{L,headers,times:times.map(x=>({t:x.t,end:x.end}))}};
     };
     const evaluate=(M,o)=>{
      const H=M.headers,times=M.times;
      const b7=H.find(h=>/^7-대/.test(h.name));
      if(!b7)return{err:"'7-대(주말)' 칸을 못 찾음"};
      const extra=(o.x9||o.jr)?H.filter(h=>/^(9|10)-/.test(h.name)):[];
      if((o.x9||o.jr)&&extra.length<2)return{err:"'9-+주' / '10-빌+주' 칸을 못 찾음"};
      const R7=b7.r,R=Math.max(R7,...extra.map(h=>h.r));
      const cols=o.jr?extra:H.filter(h=>h.mx>=M.L&&h.mx<=R&&(h.mx<=R7||extra.includes(h)));
      const P=o.mu90?90:o.mu60?60:0;
      let muFree=null;
      if(P){
       const muCols=H.filter(h=>/^1[23]-/.test(h.name));
       if(!muCols.length)return{err:"'12-' / '13-' 메이크업 칸을 못 찾음"};
       muFree=(a,b)=>{
        const idx=[];times.forEach((x,i)=>{if(x.t<b&&x.end>a)idx.push(i);});
        if(!idx.length||times[idx[0]].t>a||times[idx[idx.length-1]].end<b||!idx.every((n,i)=>!i||times[idx[i-1]].end===times[n].t))return null;
        return muCols.find(k=>idx.every(n=>k.free[n]))||null;
       };
      }
      const gaps=[];
      const LO=o.mode==="B"?o.s:DAY_FROM,HI=o.mode==="B"?o.e:DAY_TO,NEED=o.mode==="B"?o.minB:o.min;
      const win=[];times.forEach((x,i)=>{if(x.t>=LO&&x.t<HI)win.push({i,t:x.t,end:Math.min(x.end,HI)});});
      cols.forEach(k=>{
       let run=null;
       const flush=()=>{if(run&&run.e-run.s>=NEED)gaps.push({room:k.name,from:hm(run.s),to:hm(run.e),min:run.e-run.s});run=null;};
       win.forEach(x=>{if(k.free[x.i]){if(run&&run.e===x.t)run.e=x.end;else{flush();run={s:x.t,e:x.end};}}else flush();});
       flush();
      });
      if(P){
       const kept=[];
       gaps.forEach(g=>{
        const s0=toMin(g.from),e0=toMin(g.to);
        for(let t=s0;t+NEED<=e0;t+=10){const mk=muFree(t-P,t);if(mk){kept.push({room:g.room,from:hm(t),to:g.to,min:e0-t,mu:`${mk.name} ${hm(t-P)}~${hm(t)}`});break;}}
       });
       return{gaps:kept,lines:cols.map(h=>h.name)};
      }
      return{gaps,lines:cols.map(h=>h.name)};
     };
     const getModel=async url=>{
      const hit=pageCache.get(url);
      if(hit&&Date.now()-hit.at<CACHE_MS)return hit.r;
      let r=null;
      if(fastOK!==false){
       try{const f=await fastLoad(url);r=extract(f.contentDocument);f.remove();}catch(e){r={err:"빠른 읽기 실패"};}
       if(r.M)fastOK=true;else if(fastOK===null)fastOK=false;
      }
      if(!r||!r.M){
       const f=await slowLoad(url);try{r=extract(f.contentDocument);}catch(e){r={err:"페이지 읽기 실패: "+e.message};}f.remove();
      }
      if(r.M)pageCache.set(url,{at:Date.now(),r});
      return r;
     };
     let rs=0;const soon=()=>{if(rs)return;rs=setTimeout(()=>{rs=0;if(runId===myRun){save();render();}},200);};
     queue=[...dates];
     const myQueue=queue;
     const work=async()=>{
      while(myQueue.length&&runId===myRun&&!stopped){
       while(paused&&!stopped&&runId===myRun)await sleep(200);
        while(Date.now()<holdUntil&&!stopped&&runId===myRun)await sleep(100);
       if(stopped||runId!==myRun||!myQueue.length)break;
       const [y,m,d]=myQueue.shift();
       let r;
       try{const g=await getModel(makeUrl(y,m,d));r=g.M?evaluate(g.M,o):g;}catch(e){r={err:"페이지 읽기 실패: "+e.message};}
       if(runId!==myRun)return;
       results.push(Object.assign({y,m,d,url:makeUrl(y,m,d)},r));cnt++;soon();
      }
     };
     await Promise.all(Array.from({length:PAR},work));
     if(runId!==myRun)return;
     stopped=true;save();layout();render();
    };
    window.__ffAlive=true;
    showForm(null);
    };
    let w=window.open("","freeTimeFinder","width=480,height=560");
    if(!w){alert("팝업이 막혔어요. 주소창 오른쪽의 팝업 차단 아이콘을 눌러 '항상 허용'으로 바꾼 뒤 다시 눌러 주세요.");return;}
    if(w.__ffAlive){let same=false;try{same=w.opener===window;}catch(e){}if(same){w.focus();return;}w.close();w=window.open("","freeTimeFinder","width=480,height=560");if(!w)return;}
    w.document.open();w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>빈 시간 찾기</title></head><body></body></html>');w.document.close();
    const sc=w.document.createElement("script");sc.textContent="("+main.toString()+")();";w.document.body.appendChild(sc);
    w.focus();
    setTimeout(()=>{if(!w.__ffAlive)alert("팝업 창에서 코드가 실행되지 않았어요. 화면을 캡처해서 알려주세요.");},800);
  };

  // ===== 🔍 버튼 (1.0.12: 위치 고정·중복 방지·작게 접기) =====
  const POS_KEY = "ffBtnPos2", MINI_KEY = "ffBtnMini", LOCK_KEY = "ffBtnLock";
  const WRAP_ID = "ff-open-wrap";
  const txtOf = d => ((d && d.body && d.body.textContent) || "").replace(/\s/g, "");
  // 표시할 화면: 위쪽 메뉴의 '고객관리' / '월스케줄' / '일스케줄'
  const TABS = ["고객관리", "월스케줄", "일스케줄"];
  const DATEISH = /^(\d{1,4}|20\d\d[-./]?\d\d[-./]?\d\d)$/;
  const sameTab = (a, cur) => {
    if (a.origin !== cur.origin || a.pathname !== cur.pathname) return false;
    for (const [k, v] of a.searchParams) { if (DATEISH.test(v)) continue; if (cur.searchParams.get(k) !== v) return false; }
    return true;
  };
  const navDocs = () => {
    const ds = [document];
    try { const t = window.top.document; if (t !== document) ds.push(t); for (let i = 0; i < window.top.frames.length; i++) { try { const d = window.top.frames[i].document; if (!ds.includes(d)) ds.push(d); } catch (e) {} } } catch (e) {}
    return ds;
  };
  const isSchedule = () => {
    if (/1-돌1/.test(txtOf(document))) return true; // 일스케줄
    const cur = new URL(location.href);
    for (const d of navDocs()) {
      for (const a of d.querySelectorAll("a[href]")) {
        const label = [a.textContent, a.title, ...[...a.querySelectorAll("img")].map(i => (i.alt || "") + (i.title || ""))].join("").replace(/\s|NEW|new/g, "");
        if (!TABS.some(t => label === t || (label.includes(t) && label.length <= t.length + 4))) continue;
        const h = a.getAttribute("href") || "";
        if (/^(javascript:|#)/i.test(h)) continue;
        try { if (sameTab(new URL(h, d.baseURI || location.href), cur)) return true; } catch (e) {}
      }
    }
    // 메뉴가 클릭(onclick)으로 이동하는 경우: 위쪽 메뉴에 세 탭 글자가 모두 보이면 표시
    for (const d of navDocs()) {
      const t = txtOf(d) + [...d.querySelectorAll("img[alt],img[title]")].map(i => (i.alt || "") + (i.title || "")).join("").replace(/\s/g, "");
      if (TABS.every(x => t.includes(x))) return true;
    }
    // 메뉴가 그림이라 글자로 못 찾는 경우: 스케줄·고객 관련 주소면 표시
    if (/schedule|sch|cust|member|client|gogaek|guest/i.test(location.pathname)) return true;
    // 그래도 못 찾으면: 큰 메인 창(팝업 아님)이면 표시 — 탭마다 1개만
    return window === window.top && !window.opener;
  };
  const isSmallPopup = () => window === window.top && !!window.opener && window.innerWidth < 700;

  // 한 탭(최상위 창)에 버튼 1개만: 프레임이 여러 개면 먼저 차지한 프레임만 표시
  const claim = () => {
    let top;
    try { top = window.top; void top.document; } catch (e) { return window === window.top; }
    try { if (top.location.href === "about:blank") return false; } catch (e) {} // 빈 시간 찾기 창 안의 숨은 프레임
    const owner = top.__ffBtnOwner;
    if (owner && owner !== window) {
      try { if (!owner.closed && owner.document.getElementById(WRAP_ID)) return false; } catch (e) {}
    }
    top.__ffBtnOwner = window;
    return true;
  };

  const removeDupes = () => {
    const all = document.querySelectorAll("#" + WRAP_ID);
    for (let i = 1; i < all.length; i++) all[i].remove();
  };

  const addBtn = () => {
    if (!document.body) return false;
    try { const fe = window.frameElement; if (fe && (fe.style.visibility === "hidden" || parseFloat(fe.style.left) < -1000)) return true; } catch (e) {} // 찾기 창 안의 숨은 프레임
    removeDupes();
    if (document.getElementById(WRAP_ID)) return true;
    if (!isSchedule() || isSmallPopup()) return false;
    if (!claim()) return true; // 다른 프레임에 이미 있음

    const wrap = document.createElement("div");
    wrap.id = WRAP_ID;
    wrap.style.cssText = "position:fixed;right:20px;bottom:20px;z-index:2147483647;display:flex;align-items:center;gap:4px;opacity:.6;transition:opacity .15s";
    const miniCss = "width:24px;height:24px;padding:0;font-size:12px;line-height:22px;border:1px solid #bbb;border-radius:6px;background:#fff;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.15);display:none";
    const mk = (t, title) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.title = title; b.style.cssText = miniCss; return b; };
    const move = mk("✋", "끌어서 옮기기 (더블클릭: 원래 자리로)");
    move.style.cursor = "grab"; move.style.touchAction = "none";
    const lock = mk("🔒", "");
    const fold = mk("", "");
    const btn = document.createElement("button");
    btn.type = "button"; btn.id = "ff-open-btn"; btn.onclick = openFinder;
    wrap.append(move, lock, fold, btn);
    document.body.appendChild(wrap);

    let mini = localStorage.getItem(MINI_KEY) !== "0";   // 기본: 작게
    let locked = localStorage.getItem(LOCK_KEY) !== "0"; // 기본: 잠금
    let hover = false, dragging = false;
    const draw = () => {
      btn.textContent = mini ? "🔍" : "🔍 빈 시간 찾기";
      btn.title = "빈 시간 찾기";
      btn.style.cssText = mini
        ? "width:36px;height:36px;padding:0;font-size:16px;border:1px solid #43a047;border-radius:50%;background:#e8f5e9;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)"
        : "padding:8px 14px;font-size:13px;font-weight:bold;border:1px solid #43a047;border-radius:10px;background:#e8f5e9;color:#1b5e20;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)";
      fold.textContent = mini ? "↔" : "–";
      fold.title = mini ? "크게 보기" : "작게 접기";
      lock.textContent = locked ? "🔒" : "🔓";
      lock.title = locked ? "위치 잠김 (눌러서 풀기)" : "위치 풀림 (눌러서 잠그기)";
      const show = hover || dragging;
      lock.style.display = fold.style.display = show ? "" : "none";
      move.style.display = show && !locked ? "" : "none";
      wrap.style.opacity = show ? "1" : ".6";
    };

    // 위치: 오른쪽·아래 기준 거리로 저장 → 창 크기가 달라도 같은 모서리에 붙어 있음.
    // 창 크기가 바뀌면 화면 안으로만 보이게 하고, 저장은 직접 끌었을 때만.
    let pos = { r: 20, b: 20 };
    try { const p = JSON.parse(localStorage.getItem(POS_KEY) || "null"); if (p && isFinite(p.r) && isFinite(p.b)) pos = p; } catch (e) {}
    const place = () => {
      const w = wrap.offsetWidth || 40, h = wrap.offsetHeight || 40;
      const r = Math.min(Math.max(0, pos.r), Math.max(0, window.innerWidth - w));
      const b = Math.min(Math.max(0, pos.b), Math.max(0, window.innerHeight - h));
      wrap.style.right = r + "px"; wrap.style.bottom = b + "px"; wrap.style.left = "auto"; wrap.style.top = "auto";
    };
    draw(); place();

    wrap.addEventListener("mouseenter", () => { hover = true; draw(); place(); });
    wrap.addEventListener("mouseleave", () => { hover = false; if (!dragging) { draw(); place(); } });
    lock.onclick = () => { locked = !locked; localStorage.setItem(LOCK_KEY, locked ? "1" : "0"); draw(); };
    fold.onclick = () => { mini = !mini; localStorage.setItem(MINI_KEY, mini ? "1" : "0"); draw(); place(); };
    move.ondblclick = () => { pos = { r: 20, b: 20 }; localStorage.setItem(POS_KEY, JSON.stringify(pos)); place(); };
    window.addEventListener("resize", place);

    let sx = 0, sy = 0, s0 = null;
    move.addEventListener("pointerdown", e => {
      if (locked) return;
      e.preventDefault();
      sx = e.clientX; sy = e.clientY; s0 = { ...pos };
      dragging = true; move.style.cursor = "grabbing";
      move.setPointerCapture(e.pointerId);
    });
    move.addEventListener("pointermove", e => {
      if (!dragging) return;
      pos = { r: s0.r - (e.clientX - sx), b: s0.b - (e.clientY - sy) };
      place();
    });
    const end = () => {
      if (!dragging) return;
      dragging = false; move.style.cursor = "grab";
      pos = { r: parseFloat(wrap.style.right) || 0, b: parseFloat(wrap.style.bottom) || 0 };
      localStorage.setItem(POS_KEY, JSON.stringify(pos));
      draw();
    };
    move.addEventListener("pointerup", end);
    move.addEventListener("pointercancel", end);
    return true;
  };

  // 페이지가 늦게 그려지거나 내용이 바뀌어도 버튼은 항상 1개
  if (window.__ffBtnTimer) clearInterval(window.__ffBtnTimer);
  addBtn();
  let tries = 0, lastHref = location.href;
  window.__ffBtnTimer = setInterval(() => {
    const w = document.getElementById(WRAP_ID);
    if (w) {
      removeDupes();
      if (location.href !== lastHref) { lastHref = location.href; if (!isSchedule()) { w.remove(); try { if (window.top.__ffBtnOwner === window) window.top.__ffBtnOwner = null; } catch (e) {} } }
      return;
    }
    if (location.href !== lastHref) { lastHref = location.href; tries = 0; }
    if (tries++ < 60) addBtn();
  }, 1000);
})();

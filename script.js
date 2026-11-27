// ===== CONFIG: edit here =====
const C={start:"2027-01-16T16:15:00+08:00",end:"2027-01-16T19:00:00+08:00",title:"Engagement of Adila & Badrul",place:"DE Melatee Hall, Sugeh Resort, Sungai Buloh",music:"assets/music/music.mp3"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Embroidered-style rose + leaf, drawn as layered SVG
const rose=(c,sz)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 100 100" class="rs"><g fill="${c}" stroke="#fffdf7" stroke-width="1.2"><ellipse cx="50" cy="50" rx="44" ry="40"/><ellipse cx="50" cy="50" rx="34" ry="31" fill="#EBCDD5"/><ellipse cx="50" cy="50" rx="24" ry="22" fill="${c}"/><ellipse cx="50" cy="50" rx="14" ry="12" fill="#F9E8ED"/><path d="M50 40q10 4 4 12q-8 4-10-4" fill="none" stroke="#C99BA7" stroke-width="2"/></g></svg>`;
const leaf=sz=>`<svg width="${sz}" height="${sz*.5}" viewBox="0 0 100 50" class="lf"><path d="M2 25Q50-20 98 25Q50 70 2 25Z" fill="#B8C9AD" stroke="#D5E3CE" stroke-width="2"/><path d="M6 25H94" stroke="#fffdf7" stroke-width="1.5"/></svg>`;
$$(".fl").forEach(b=>{const n=+b.dataset.n;for(let i=0;i<n;i++){const l=i%3==2,c=["#F5DCE3","#C99BA7","#EBCDD5"][i%3],e=document.createElement("div");e.innerHTML=l?leaf(70):rose(c,48+(i*17)%40);const s=e.firstChild;s.style.cssText=`left:${(i*37)%88}%;${i%2?"top":"bottom"}:${(i*13)%14}%`;b.appendChild(s)}});
document.addEventListener("click",e=>{const s=e.target.closest(".fl svg");if(s)s.classList.toggle("on")});
// Envelope
const env=$("#env"),show=()=>{$("#main").classList.remove("hide");$("#nav").classList.remove("hide");$("#mu").classList.remove("hide")};
$("#seal").onclick=()=>{show();env.classList.add("open");$$("#cover .fl svg").forEach((s,i)=>setTimeout(()=>s.classList.add("on"),900+i*120))};
$("#rp").onclick=()=>{scrollTo(0,0);env.classList.remove("open");$("#main").classList.add("hide");$("#nav").classList.add("hide");$("#mu").classList.add("hide");a.pause();$$(".fl svg").forEach(s=>s.classList.remove("on"))};
$("#up").onclick=()=>scrollTo({top:0});
// Countdown (Malaysia UTC+8 via fixed offset in C.start)
setInterval(function t(){let d=Math.max(0,new Date(C.start)-Date.now())/1e3|0;$("#d").textContent=d/86400|0;$("#h").textContent=d%86400/3600|0;$("#m").textContent=d%3600/60|0;$("#s").textContent=d%60;return t}(),1e3);
// Calendar (.ics download)
const z=x=>new Date(x).toISOString().replace(/[-:]|\.\d+/g,"");
$$("[data-cal]").forEach(b=>b.onclick=()=>{const u=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nDTSTART:${z(C.start)}\r\nDTEND:${z(C.end)}\r\nSUMMARY:${C.title}\r\nLOCATION:${C.place}\r\nEND:VEVENT\r\nEND:VCALENDAR`],{type:"text/calendar"})),k=document.createElement("a");k.href=u;k.download="engagement.ics";k.click()});
// Dress code swatches
$$(".sw button").forEach(b=>b.onclick=()=>$("#cn").textContent=b.dataset.c);
// Share / copy
$("#wa").href="https://wa.me/?text="+encodeURIComponent("You are invited to the engagement of Adila & Badrul: "+location.href);
$("#cp").onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent="Link Copied ✓"}catch{e.target.textContent="Copy failed"}};
// Nav highlight
const io=new IntersectionObserver(r=>r.forEach(x=>x.isIntersecting&&$$("nav a").forEach(l=>l.classList.toggle("a",l.hash=="#"+x.target.id))),{threshold:.5});$$("section").forEach(s=>io.observe(s));
// Music (only after tap)
const a=new Audio(C.music);a.loop=true;$("#mu").onclick=()=>{a.paused?a.play().catch(()=>alert("Music file not found.")):a.pause()};
// RSVP via Netlify Forms
const f=$("#f");f.attend.forEach(r=>r.onchange=()=>$("#rs").hidden=r.value!="Regretfully Decline"||!r.checked);
f.onsubmit=async e=>{e.preventDefault();const b=$("#sb");if(b.disabled)return;b.disabled=true;
try{const r=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok)throw 0;
$("#msg").textContent=f.attend.value=="Regretfully Decline"?"Thank you for letting us know. You will be in our hearts on this special day.":"Thank you for your response. We look forward to celebrating this special occasion with you."}
catch{$("#msg").textContent="Sorry, something went wrong. Please try again.";b.disabled=false}};

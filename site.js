const CATS=[['animation','Animation','#ffda38'],['technical-art','Technical Art','#2448db'],['3d-art','3D Art','#fa5142'],['game-development','Game Development','#a8d94e']];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ACTIVE_CATS=CATS.filter(c=>PROJECTS.some(p=>Array.isArray(p.categories)&&p.categories.includes(c[0])));
const $=id=>document.getElementById(id), requestedCat=CATS.find(c=>location.pathname.endsWith(c[0]+'.html')), cat=ACTIVE_CATS.find(c=>c===requestedCat);
const external=(url,content,cls='')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${content}</a>`;
const email=PROFILE.email?`<a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a>`:'[it4040@gmail.com]';
const linkedin='<svg viewBox="0 0 42 42" aria-hidden="true"><rect x="4" y="4" width="36" height="36" fill="#191919"/><rect x="1" y="1" width="36" height="36" fill="#2448db" stroke="#191919"/><text x="19" y="29" font-size="29" font-weight="900" text-anchor="middle" fill="white">in</text></svg>';
const cv='<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M7 5H25L36 16V43H7Z" fill="#191919"/><path d="M3 1H24L33 11V39H3Z" fill="#ffda38" stroke="#191919" stroke-width="1.5"/><path d="M24 1V11H33" fill="#f5f0e4" stroke="#191919"/><text x="18" y="26" font-size="15" font-weight="900" text-anchor="middle">CV</text><path d="M10 31H26M10 34H22" stroke="#191919"/></svg>';
const nav=ACTIVE_CATS.map(c=>`<a href="${c[0]}.html" class="${cat===c?'active':''}">${c[0]==='game-development'?'Game Dev':c[1]}</a>`).join('');
if(requestedCat&&!cat)location.replace('index.html');
if(!cat)document.body.classList.add('home');else{document.documentElement.style.setProperty('--accent',cat[2]);document.title=cat[1]+' — '+PROFILE.name;}
$('header').innerHTML=`<div class="identity"><a href="index.html"><b>${esc(PROFILE.name)}</b></a><small>${email}</small></div><nav aria-label="Portfolio">${nav}</nav><div class="social">${PROFILE.linkedin?external(PROFILE.linkedin,linkedin):`<span title="LinkedIn link not added">${linkedin}</span>`}<div class="cvwrap"><button id="cvbutton" aria-label="Resumes" aria-expanded="false">${cv}</button><div id="cvmenu" class="cvmenu" hidden><b>Resumes</b>${PROFILE.resumes.map(r=>r.file?external(r.file,esc(r.title)+' ↗'):`<span>${esc(r.title)} — coming soon</span>`).join('')}</div></div></div>`;
$('cvbutton').onclick=()=>{let m=$('cvmenu');m.hidden=!m.hidden;$('cvbutton').setAttribute('aria-expanded',!m.hidden)};document.addEventListener('click',e=>{if(!e.target.closest('.cvwrap')){$('cvmenu').hidden=true;$('cvbutton').setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('cvmenu').hidden=true;$('cvbutton').setAttribute('aria-expanded','false')}});
const band=()=>`<div class="band">${ACTIVE_CATS.map(c=>`<i style="background:${c[2]}"></i>`).join('')}</div>`;
$('footer').innerHTML=`<h2>Projects</h2><div class="footnav category-count-${ACTIVE_CATS.length}">${ACTIVE_CATS.map((c,i)=>`<a href="${c[0]}.html" style="background:${c[2]};color:${c[2]==='#2448db'?'white':'#191919'}">${c[1]} ↗</a>`).join('')}</div><div class="footend"><div><b>${esc(PROFILE.name)}</b><br><small>${email}</small></div><button class="topbtn" aria-label="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button></div>`;
function cover(i){const defs=`<defs><radialGradient id="ball${i}" cx="29%" cy="22%" r="85%"><stop stop-color="#fffbd0"/><stop offset=".22" stop-color="#ffe36b"/><stop offset=".55" stop-color="#ff9c23"/><stop offset=".85" stop-color="#d93a25"/><stop offset="1" stop-color="#78223e"/></radialGradient><radialGradient id="clay${i}" cx="28%" cy="22%" r="85%"><stop stop-color="#fff7e5"/><stop offset=".3" stop-color="#e6c2a6"/><stop offset=".7" stop-color="#ad7869"/><stop offset="1" stop-color="#60404c"/></radialGradient><linearGradient id="metal${i}" x2="100%" y2="100%"><stop stop-color="#fff"/><stop offset=".3" stop-color="#9ba9c4"/><stop offset=".5" stop-color="#effaff"/><stop offset="1" stop-color="#535e7c"/></linearGradient><pattern id="dots${i}" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.5" fill="#191919"/></pattern><pattern id="check${i}" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#f5f0e4"/><path d="M0 0H14V14H0ZM14 14H28V28H14Z" fill="#191919"/></pattern></defs>`;
const art=[`<rect width="280" height="170" fill="#2448db"/><path d="M0 0H230L0 135Z" fill="#ffda38"/><circle cx="225" cy="45" r="38" fill="#f5f0e4"/><path d="M0 135L280 95V170H0Z" fill="#fa5142"/><path d="M0 150L280 130V170H0Z" fill="url(#check0)"/><path id="trail" d="M35 90Q90 0 225 110" fill="none"/><g id="dashes" stroke="#191919" stroke-width="2.5"/><ellipse cx="142" cy="143" rx="43" ry="8" opacity=".4"/><g class="object ballobject"><circle cx="140" cy="77" r="53" fill="url(#ball0)"/></g>`,
`<rect width="280" height="170" fill="#2448db"/><path d="M0 0H280L0 130Z" fill="#edabd0"/><path d="M0 140L280 80V170H0Z" fill="#ffda38"/><circle cx="240" cy="35" r="25" fill="#fa5142"/><rect y="100" width="60" height="70" fill="url(#dots1)"/><g class="object"><g transform="translate(140 85) rotate(-9)"><rect x="-83" y="-49" width="170" height="112" fill="#191919"/><rect x="-88" y="-55" width="170" height="112" fill="url(#metal1)" stroke="#191919" stroke-width="2"/><rect x="-78" y="-33" width="150" height="80" fill="#202538"/><circle cx="-76" cy="-44" r="4" fill="#fa5142"/><circle cx="-62" cy="-44" r="4" fill="#ffda38"/><path d="M-40 -10L-58 7L-40 24M30 -10L48 7L30 24M9 -20L-13 33" stroke="#a8d94e" stroke-width="7" fill="none"/></g></g>`,
`<rect width="280" height="170" fill="#edabd0"/><circle cx="140" cy="85" r="75" fill="#ffda38"/><path d="M0 0H280L0 105Z" fill="#fa5142"/><path d="M0 145L280 95V170H0Z" fill="#2448db"/><rect x="225" y="10" width="55" height="65" fill="url(#dots2)"/><ellipse cx="140" cy="150" rx="75" ry="8" opacity=".35"/><g class="object"><g transform="translate(29 -3)"><path d="M150 66C205 42 209 119 152 119" stroke="#674b50" stroke-width="18" fill="none"/><path d="M150 66C205 42 209 119 152 119" stroke="url(#clay2)" stroke-width="14" fill="none"/><path d="M66 80C38 84 36 45 16 43L14 59C34 68 30 119 76 118Z" fill="url(#clay2)"/><path d="M67 65C50 82 47 114 69 132C87 146 137 146 154 132C177 113 174 81 155 65Z" fill="url(#clay2)"/><ellipse cx="111" cy="65" rx="45" ry="12" fill="#987264"/><path d="M66 65Q111 30 156 65Z" fill="url(#clay2)"/><ellipse cx="111" cy="42" rx="12" ry="8" fill="url(#clay2)"/></g></g>`,
`<rect width="280" height="170" fill="#a8d94e"/><path d="M0 0H280L0 125Z" fill="#f5f0e4"/><circle cx="230" cy="37" r="32" fill="#ffda38"/><path d="M0 140L280 90V170H0Z" fill="#2448db"/><rect y="100" width="65" height="70" fill="url(#dots3)"/><g class="object"><g transform="translate(140 83) rotate(-12)"><rect x="-76" y="-34" width="152" height="82" rx="28" fill="#191919"/><rect x="-76" y="-44" width="152" height="82" rx="28" fill="url(#metal3)" stroke="#191919" stroke-width="2"/><path d="M-40 -25V14M-59 -6H-21" stroke="#191919" stroke-width="13"/><circle cx="36" cy="-18" r="12" fill="#fa5142" stroke="#191919"/><circle cx="57" cy="5" r="12" fill="#ffda38" stroke="#191919"/><path d="M-8 16L2 10M8 16L18 10" stroke="#191919" stroke-width="4"/></g></g>`];return `<svg viewBox="0 0 280 170" aria-hidden="true">${defs}${art[i]}</svg>`}
const shapes='<div class="dots"></div><div class="shape sun"></div><div class="shape bar"></div><div class="shape triangle"></div><div class="shape ring"></div>';
if(!cat){$('main').innerHTML=`<section class="hero">${shapes}<h1>ITAMAR SARUSI</h1><p>Technical Artist / 3D Animator / 3D Artist</p></section><div class="sectionbar"><i class="checker"></i>PROJECTS<i class="checker right"></i></div><section class="gallery category-count-${ACTIVE_CATS.length}">${ACTIVE_CATS.map((c,i)=>`<a class="tile" style="--i:${i}" href="${c[0]}.html">${cover(CATS.indexOf(c))}<div class="label" style="background:${c[2]};color:${c[2]==='#2448db'?'white':'#191919'}">${c[1]}</div></a>`).join('')}</section>${band()}<section class="about">${shapes}<h2>↓ ABOUT ME ↓</h2><div class="profile">${PROFILE.portrait?`<img class="portrait" src="${esc(PROFILE.portrait)}" alt="Itamar Sarusi">`:`<svg class="portrait" viewBox="0 0 200 250" aria-label="Portrait placeholder"><rect width="200" height="250" fill="#ffda38"/><path d="M0 0H200L0 200Z" fill="#2448db"/><circle cx="155" cy="57" r="37" fill="#fa5142"/><circle cx="100" cy="87" r="42" fill="#191919"/><path d="M20 250V205C20 162 54 143 100 143S180 162 180 205V250Z" fill="#191919"/></svg>`}<div class="copy">${PROFILE.about.map(p=>`<p>${esc(p)}</p>`).join('')}</div></div></section><section class="games"><h2>Games I've worked on</h2>${external(PROFILE.company,'Beach Bum','company')} · Technical Artist &amp; Animator · 2022–2026<div class="gamegrid">${PROFILE.games.map((g,i)=>external(g.url,`${g.icon?`<img class="gameicon" src="${esc(g.icon)}" alt="">`:`<div class="gameicon" style="background:${CATS[i][2]}">${['♥','♦','▥','!'][i]}</div>`}${esc(g.title)}`)).join('')}</div></section>`;const path=$('trail'),len=path.getTotalLength(),count=Math.ceil(len/13);for(let i=0;i<count;i++){let a=path.getPointAtLength(i*13),b=path.getPointAtLength(Math.min(i*13+6,len)),p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',`M${a.x} ${a.y}L${b.x} ${b.y}`);p.setAttribute('class','dash');p.style.setProperty('--d',299*i/Math.max(1,count-1));$('dashes').append(p)}}
else{let projects=PROJECTS.filter(p=>p.categories.includes(cat[0]));
projects.forEach(project=>{
  project.media=(project.media||[]).map(item=>{
    if(typeof item!=='string')return item;
    const path=item.toLowerCase();
    const type=/\.(mp4|webm|ogv|ogg|mov|m4v)(?:[?#].*)?$/.test(path)||path.includes('/videos/')?'video':'image';
    return {type,src:item};
  });
});
let selected=Math.max(0,projects.findIndex(p=>p.id===new URLSearchParams(location.search).get('project'))),offset=0,media=0;const visible=()=>innerWidth<=700?(projects.length>3?2:3):4;offset=Math.max(0,selected-visible()+1);$('main').innerHTML=`<section class="hero category">${shapes}<h1>${cat[1].toUpperCase()}</h1></section><section class="viewer"><h2 class="projecttitle" id="pt"></h2><div class="viewport" id="vp"></div><div class="strip"><button class="striparrow" id="prevp" aria-label="Previous projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2 7 12 17 22"/></svg></button><div class="thumbs" id="thumbs"></div><button class="striparrow" id="nextp" aria-label="Next projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2 17 12 7 22"/></svg></button></div><div class="info" id="info"></div></section>${band()}`;
const videoThumbCache=new Map();
function generateVideoThumbnail(src,timestamp=3){
  const key=`${src}|${timestamp}`;
  if(videoThumbCache.has(key))return videoThumbCache.get(key);
  const task=new Promise((resolve,reject)=>{
    const video=document.createElement('video');
    video.preload='auto';
    video.muted=true;
    video.playsInline=true;
    let settled=false;
    let timer=setTimeout(fail,15000);
    function cleanup(){
      clearTimeout(timer);
      video.removeAttribute('src');
      video.load();
    }
    function fail(){
      if(settled)return;
      settled=true;
      cleanup();
      reject(new Error('Unable to extract a frame from this video.'));
    }
    function capture(){
      if(settled)return;
      try{
        const canvas=document.createElement('canvas');
        canvas.width=video.videoWidth;
        canvas.height=video.videoHeight;
        if(!canvas.width||!canvas.height)throw new Error('Video frame is not available yet.');
        const context=canvas.getContext('2d');
        if(!context)throw new Error('Canvas is unavailable.');
        context.drawImage(video,0,0,canvas.width,canvas.height);
        const imageUrl=canvas.toDataURL('image/jpeg',0.88);
        settled=true;
        cleanup();
        resolve(imageUrl);
      }catch(error){fail();}
    }
    video.addEventListener('loadedmetadata',()=>{
      const duration=Number.isFinite(video.duration)?video.duration:0;
      const requested=Math.max(0,Number(timestamp)||0);
      const target=duration>0?Math.min(requested,Math.max(0,duration-0.15)):requested;
      if(target<0.05){
        if(video.readyState>=2)capture();
        else video.addEventListener('loadeddata',capture,{once:true});
      }else{
        video.addEventListener('seeked',capture,{once:true});
        video.currentTime=target;
      }
    },{once:true});
    video.addEventListener('error',fail,{once:true});
    video.src=src;
    video.load();
  });
  videoThumbCache.set(key,task);
  task.catch(()=>videoThumbCache.delete(key));
  return task;
}
function getVideoMedia(project){
  return project.media?.find(item=>item&&typeof item==='object'&&item.type==='video');
}
async function fillVideoThumbnail(project,index,button){
  const videoMedia=getVideoMedia(project);
  if(!videoMedia?.src||project.thumbnail)return;
  const frame=button.querySelector('.thumbimg');
  if(!frame||frame.querySelector('img'))return;
  try{
    const imageUrl=await generateVideoThumbnail(videoMedia.src,project.thumbnailTime??videoMedia.thumbnailTime??3);
    if(button.isConnected&&Number(button.dataset.project)===index&&!frame.querySelector('img')){
      frame.innerHTML=`<img src="${imageUrl}" alt="${esc(project.title)} preview" draggable="false">`;
    }
  }catch(error){
    frame.textContent='Preview unavailable';
  }
}
function renderMedia(){let p=projects[selected],m=p.media?.[media],n=p.media?.length||0;$('vp').innerHTML=!m?'<div class="placeholder">Project media placeholder<br><small>Add images or videos in projects.js</small></div>':m.type==='image'?`<img src="${esc(m.src)}" alt="${esc(m.alt||p.title)}"><button class="expand" id="expand" aria-label="Expand image">⤢</button>`:m.type==='embed'?`<iframe src="${esc(m.src)}" title="${esc(p.title)}" allowfullscreen allow="fullscreen; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe>`:`<video id="project-video" controls playsinline preload="metadata" src="${esc(m.src)}" ${m.poster?`poster="${esc(m.poster)}"`:''}></video>`;if(m?.type==='video'&&!m.poster){const player=$('project-video');generateVideoThumbnail(m.src,p.thumbnailTime??m.thumbnailTime??3).then(imageUrl=>{if(player?.isConnected&&!player.poster)player.poster=imageUrl;}).catch(()=>{});}if(n>1)$('vp').insertAdjacentHTML('beforeend',`<button class="mediaarrow prev" data-media="-1" aria-label="Previous media">‹</button><button class="mediaarrow next" data-media="1" aria-label="Next media">›</button><span class="counter">${media+1} / ${n}</span>`);if($('expand'))$('expand').onclick=()=>{$('fullscreen').querySelector('img').src=m.src;$('fullscreen').showModal()}}
const thumbs=$('thumbs');
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function updateArrows(){let max=thumbs.scrollWidth-thumbs.clientWidth; $('prevp').style.visibility=$('nextp').style.visibility=max>2?'visible':'hidden';$('prevp').disabled=thumbs.scrollLeft<2;$('nextp').disabled=thumbs.scrollLeft>=max-2;}
function strip(){
  thumbs.classList.toggle('centered',projects.length<=visible());
  if(!thumbs.children.length){
    thumbs.innerHTML=projects.map((p,i)=>{
      const image=p.thumbnail||p.media?.find(m=>m?.type==='image')?.src||p.media?.find(m=>m?.type==='video')?.poster;
      return `<button class="thumb" data-project="${i}" aria-pressed="false"><span class="thumbimg">${image?`<img src="${esc(image)}" alt="" draggable="false">`:'Preview'}</span>${esc(p.title)}</button>`;
    }).join('');
    projects.forEach((project,index)=>{
      if(!project.thumbnail&&!project.media?.some(m=>m?.type==='image')){
        const button=thumbs.querySelector(`[data-project="${index}"]`);
        if(button&&getVideoMedia(project))fillVideoThumbnail(project,index,button);
      }
    });
  }
  for(const button of thumbs.children){
    const active=Number(button.dataset.project)===selected;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',active);
  }
  // Center controls on the artwork, independent of wrapped project titles.
  const preview=thumbs.querySelector('.thumbimg');
  if(preview){
    const center=preview.getBoundingClientRect().top-thumbs.getBoundingClientRect().top+preview.getBoundingClientRect().height/2;
    thumbs.parentElement.style.setProperty('--preview-center',center+'px');
  }
  updateArrows();
}
function step(){let b=thumbs.firstElementChild;return b?b.getBoundingClientRect().width+parseFloat(getComputedStyle(thumbs).gap):0;}
thumbs.addEventListener('scroll',updateArrows,{passive:true});
let drag=null,suppress=false;
thumbs.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,left:thumbs.scrollLeft,id:e.pointerId,moved:false};suppress=false;});
thumbs.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(Math.abs(e.clientX-drag.x)>5&&!drag.moved){drag.moved=true;thumbs.setPointerCapture(e.pointerId);thumbs.classList.add('dragging');}if(drag.moved){e.preventDefault();thumbs.scrollLeft=drag.left+drag.x-e.clientX;}});
function endDrag(){if(!drag)return;suppress=drag.moved;drag=null;thumbs.classList.remove('dragging');if(suppress)setTimeout(()=>suppress=false,0);}
window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',endDrag);
thumbs.addEventListener('dragstart',e=>e.preventDefault());
function render(){if(!projects.length){$('pt').textContent='Projects coming soon';return}let p=projects[selected];$('pt').textContent=p.title;renderMedia();strip();let details=[['Software / Engine',p.software],['Role',p.role],['Project type',p.projectType],['Credits',p.credits],['Development time',p.duration]].filter(x=>x[1]);$('info').innerHTML=(p.description?`<h2>Description</h2><p>${esc(p.description)}</p>`:'')+(details.length?`<div class="details">${details.map(d=>`<div><small>${d[0]}</small><b>${esc(d[1])}</b></div>`).join('')}</div>`:'')+(p.itch?external(p.itch,'View on itch.io ↗','itch'):'');}
// Divide the available travel evenly, including the partial preview at each end.
function shift(direction){
  const stops=projects.length-visible();
  const travel=thumbs.scrollWidth-thumbs.clientWidth;
  if(stops<=0||travel<=0)return;
  const distance=travel/stops;
  const target=Math.round(thumbs.scrollLeft/distance)+direction;
  thumbs.scrollTo({left:target*distance,behavior:reduced()?'instant':'smooth'});
}function shiftMedia(d){let n=projects[selected]?.media?.length||0;if(n>1){media=(media+d+n)%n;renderMedia()}}$('prevp').onclick=()=>shift(-1);$('nextp').onclick=()=>shift(1);$('thumbs').onclick=e=>{if(suppress)return;let b=e.target.closest('[data-project]');if(b){selected=+b.dataset.project;media=0;let u=new URL(location.href);u.searchParams.set('project',projects[selected].id);history.replaceState(null,'',u);render()}};$('vp').onclick=e=>{let b=e.target.closest('[data-media]');if(b)shiftMedia(+b.dataset.media)};function swipe(el,fn){let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))fn(dx<0?1:-1)},{passive:true})}swipe($('vp'),shiftMedia);window.addEventListener('resize',strip);render();thumbs.scrollLeft=offset*step();updateArrows();}
$('close').onclick=()=>$('fullscreen').close();

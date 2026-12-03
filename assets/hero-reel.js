/* Existing recordings; capture assistance is disclosed beside the reel. */
(()=>{
'use strict';
const video=document.getElementById('hero-reel');
if(!video)return;
const toggle=document.getElementById('reel-toggle'), next=document.getElementById('reel-next');
const label=document.getElementById('reel-label'), note=document.getElementById('reel-note');
const clips=[
 {src:'assets/portal.mp4',poster:'assets/s_portal.jpg',title:'철과 묵 · 포탈 VFX',start:0,end:7,raw:false},
 {src:'assets/boss.mp4',poster:'assets/s_hero.jpg',title:'철과 묵 · 현무 보스전',start:2,end:13,raw:false},
 {src:'assets/grimoire-ultimate-groggy.mp4',poster:'assets/grimoire-ultimate-groggy.jpg',title:'그림모어 · 빨간 모자 보스전',start:0,end:16,raw:true,note:'궁극기 3회 패링 → 그로기 · 입력 자동화 · 무음'},
 {src:'assets/vr-hero-player.mp4',poster:'assets/vr_card.jpg',title:'스마트시티 · 플레이어 시점과 NPC',start:0,end:8,raw:true},
 {src:'assets/vr-hero-train.mp4',poster:'assets/vr_subway1.jpg',title:'스마트시티 · 열차 도착과 문 열림',start:0,end:10,raw:true},
 {src:'assets/nk_drag.mp4',poster:'assets/nk_drag.jpg',title:'냥코브 · 인벤토리',start:3,end:10,raw:true},
 {src:'assets/nk-distributed-crafting.mp4',poster:'assets/nk-distributed-crafting.jpg',title:'냥코브 · 제작대',start:10,end:22,raw:true,note:'실제 제작 UI · 입력 자동화 · 무음'},
 {src:'assets/pg-health-hud.mp4',poster:'assets/pg-health-hud.jpg',title:'페일가든 · 플레이',start:2,end:14,raw:true}
];
let index=0, wanted=!matchMedia('(prefers-reduced-motion: reduce)').matches, visible=true, failures=0;
function canPlay(){return wanted&&visible&&!document.hidden;}
function sync(){toggle.textContent=wanted?'일시정지':'재생';toggle.setAttribute('aria-pressed',String(wanted));if(canPlay())video.play().catch(()=>{if(canPlay()){wanted=false;toggle.textContent='재생';toggle.setAttribute('aria-pressed','false');}});else video.pause();}
function load(i){index=(i+clips.length)%clips.length;const clip=clips[index];video.pause();video.dataset.raw=String(clip.raw);video.poster=clip.poster;label.textContent=`${index+1} / ${clips.length} · ${clip.title}`;note.textContent=clip.note||'실제 프로젝트 영상 발췌 · 무음 재생';video.src=clip.src;video.load();}
video.addEventListener('loadedmetadata',()=>{video.currentTime=Math.min(clips[index].start,video.duration||0);sync();});
video.addEventListener('timeupdate',()=>{if(video.currentTime>=clips[index].end)load(index+1);});
video.addEventListener('ended',()=>load(index+1));
video.addEventListener('playing',()=>{failures=0;});
video.addEventListener('error',()=>{if(++failures<clips.length)load(index+1);else{wanted=false;sync();note.textContent='영상을 불러오지 못했습니다. 프로젝트별 요약을 확인해 주세요.';}});
toggle.addEventListener('click',()=>{wanted=!wanted;sync();});
next.addEventListener('click',()=>load(index+1));
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:0.05}).observe(document.getElementById('hero'));
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches){wanted=false;sync();}});
load(0);
})();

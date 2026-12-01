// آهنگ‌های خودت را در این آرایه اضافه کن:
const tracks = [
  // { title: "اسم آهنگ", file: "assets/music/song.mp3", duration: "03:45" },
];
const audio=document.getElementById("audio"),list=document.getElementById("trackList"),play=document.getElementById("play");
let active=0;
const fmt=s=>Number.isFinite(s)?`${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`:"00:00";
function render(){
 document.getElementById("trackCount").textContent=String(tracks.length).padStart(2,"0")+" TRACKS";
 if(!tracks.length)return;
 list.innerHTML=tracks.map((t,i)=>`<div class="track-item" data-i="${i}"><span class="track-num">${String(i+1).padStart(2,"0")}</span><div class="track-info"><b>${t.title}</b><small>BEHNIA / SINGLE</small></div><button>▶</button></div>`).join("");
 list.querySelectorAll(".track-item").forEach(el=>el.addEventListener("click",()=>load(+el.dataset.i,true)));
}
function load(i,auto=false){if(!tracks.length)return;active=(i+tracks.length)%tracks.length;audio.src=tracks[active].file;document.getElementById("nowTitle").textContent=tracks[active].title;if(auto)audio.play().catch(()=>{});}
play.addEventListener("click",()=>{if(!tracks.length){alert("هنوز آهنگی اضافه نشده؛ راهنمای افزودن آهنگ در script.js است.");return;}if(!audio.src)load(active);audio.paused?audio.play():audio.pause();});
audio.addEventListener("play",()=>play.textContent="Ⅱ");audio.addEventListener("pause",()=>play.textContent="▶");
audio.addEventListener("timeupdate",()=>{document.getElementById("seek").value=audio.duration?audio.currentTime/audio.duration*100:0;document.getElementById("elapsed").textContent=fmt(audio.currentTime);document.getElementById("total").textContent=fmt(audio.duration);});
document.getElementById("seek").addEventListener("input",e=>{if(audio.duration)audio.currentTime=e.target.value/100*audio.duration;});
document.getElementById("prev").onclick=()=>load(active-1,true);document.getElementById("next").onclick=()=>load(active+1,true);audio.addEventListener("ended",()=>load(active+1,true));
document.getElementById("volume").addEventListener("input",e=>audio.volume=e.target.value);audio.volume=.8;
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("hamb").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>document.getElementById("nav").classList.remove("open"));
render();

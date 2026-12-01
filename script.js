// آهنگ‌های خودت را اینجا اضافه کن.
// مثال: { title: "اسم آهنگ", file: "assets/music/song.mp3", duration: "03:45" }
const tracks = [
  // { title: "آهنگ اول", file: "assets/music/song-1.mp3", duration: "03:45" },
  // { title: "آهنگ دوم", file: "assets/music/song-2.mp3", duration: "04:10" },
];

const audio = document.getElementById("audio");
const list = document.getElementById("trackList");
const playBtn = document.getElementById("playBtn");
const seek = document.getElementById("seek");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const nowTitle = document.getElementById("nowTitle");
let active = 0;

const fmt = s => {
  if (!Number.isFinite(s)) return "00:00";
  return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;
};

function renderTracks() {
  if (!tracks.length) return;
  list.innerHTML = tracks.map((t,i)=>`
    <div class="track-item" data-index="${i}">
      <span class="track-number">${String(i+1).padStart(2,"0")}</span>
      <div class="track-info"><b>${t.title}</b><small>BEHNIA • SINGLE</small></div>
      <span class="track-time">${t.duration || "—:—"}</span>
      <button aria-label="پخش ${t.title}">▶</button>
    </div>`).join("");
  list.querySelectorAll(".track-item").forEach(row => row.addEventListener("click",()=>loadTrack(Number(row.dataset.index),true)));
}
function loadTrack(index, autoplay=false) {
  if (!tracks.length) return;
  active = (index + tracks.length) % tracks.length;
  audio.src = tracks[active].file;
  nowTitle.textContent = tracks[active].title;
  if (autoplay) audio.play().catch(()=>{});
}
playBtn.addEventListener("click",()=>{
  if (!tracks.length) { alert("هنوز فایلی برای پخش اضافه نشده است. راهنما در فایل script.js قرار دارد."); return; }
  if (!audio.src) loadTrack(active);
  if (audio.paused) audio.play(); else audio.pause();
});
audio.addEventListener("play",()=>playBtn.textContent="Ⅱ");
audio.addEventListener("pause",()=>playBtn.textContent="▶");
audio.addEventListener("timeupdate",()=>{
  seek.value = audio.duration ? audio.currentTime/audio.duration*100 : 0;
  currentTime.textContent = fmt(audio.currentTime);
  duration.textContent = fmt(audio.duration);
});
seek.addEventListener("input",()=>{if(audio.duration) audio.currentTime=seek.value/100*audio.duration;});
document.getElementById("prevBtn").addEventListener("click",()=>loadTrack(active-1,true));
document.getElementById("nextBtn").addEventListener("click",()=>loadTrack(active+1,true));
audio.addEventListener("ended",()=>loadTrack(active+1,true));
document.getElementById("volume").addEventListener("input",e=>audio.volume=e.target.value);
audio.volume=.8;
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
renderTracks();

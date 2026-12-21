/* =========================================================
   ★ 拿到 YouTube 連結後，只要改下面這一行 ★
   直接貼上完整網址即可，例如：
   https://www.youtube.com/watch?v=xxxxxxxxxxx
   https://youtu.be/xxxxxxxxxxx
   ========================================================= */
const YOUTUBE_URL = "https://www.youtube.com/watch?v=3ldUgwWFoIU";


/* ---------- 以下不用改 ---------- */

// 從各種 YouTube 網址格式取出影片 ID
function getYouTubeId(url) {
  if (!url) return "";
  const patterns = [
    /youtu\.be\/([\w-]{11})/,
    /[?&]v=([\w-]{11})/,
    /youtube\.com\/(?:embed|shorts|live)\/([\w-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return /^[\w-]{11}$/.test(url.trim()) ? url.trim() : "";
}

// 放入 YouTube 播放器
(function setupPlayer() {
  const id = getYouTubeId(YOUTUBE_URL);
  if (!id) return;

  const screen = document.getElementById("player");
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`;
  iframe.title = "春田市荒謬大亂鬥｜正片";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;
  screen.replaceChildren(iframe);

  const out = document.getElementById("player-out");
  document.getElementById("player-link").href = `https://www.youtube.com/watch?v=${id}`;
  out.hidden = false;
})();

// 圖片還沒放進 images 資料夾時，改顯示替代畫面
document.querySelectorAll(".poster img, .member__photo img").forEach((img) => {
  const box = img.parentElement;
  const markEmpty = () => {
    img.remove();
    box.classList.add("is-empty");
  };
  img.addEventListener("error", markEmpty);
  if (img.complete && img.naturalWidth === 0) markEmpty();
});

// 捲動到畫面時彈出
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      // 進入畫面，或是捲太快已經跑到畫面上方，都直接顯示
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

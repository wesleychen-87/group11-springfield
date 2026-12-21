const YOUTUBE_URL = "https://www.youtube.com/watch?v=3ldUgwWFoIU";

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

document.querySelectorAll(".poster img, .member__photo img").forEach((img) => {
  const box = img.parentElement;
  const markEmpty = () => {
    img.remove();
    box.classList.add("is-empty");
  };
  img.addEventListener("error", markEmpty);
  if (img.complete && img.naturalWidth === 0) markEmpty();
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

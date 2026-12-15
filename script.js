const list = document.getElementById("memory-list");
const count = document.getElementById("memory-count");
count.textContent = `01 — ${String(memories.length).padStart(2,"0")}`;

memories.forEach((memory, index) => {
  const card = document.createElement("article");
  card.className = "memory-card";
  const initial = (memory.friend || "F").trim().charAt(0).toUpperCase();
  const top = document.createElement("div");
  top.className = "memory-top";
  top.innerHTML = `<div class="friend"><div class="avatar">${escapeHtml(initial)}</div><div class="friend-name">${escapeHtml(memory.friend)}</div></div><div class="memory-date">${escapeHtml(memory.date || "")}</div>`;

  const frame = document.createElement("div");
  frame.className = "video-frame";
  if (memory.video) {
    const video = document.createElement("video");
    video.src = memory.video;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", `Video memory from ${memory.friend}`);
    frame.appendChild(video);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "video-placeholder";
    placeholder.innerHTML = `<div class="play-icon">▶</div><strong>Our memory goes here</strong><small>Add ${escapeHtml(memory.friend)}’s video to bring this moment to life</small>`;
    frame.appendChild(placeholder);
  }

  const letter = document.createElement("div");
  letter.className = "letter";
  letter.innerHTML = `<div class="letter-label">A LETTER FOR SEMI · ${String(index + 1).padStart(2,"0")}</div><p>${escapeHtml(memory.letter)}</p><div class="from">${escapeHtml(memory.from || "")}</div>`;
  card.append(top, frame, letter);
  list.appendChild(card);
});

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
}

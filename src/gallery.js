const videos = [
  ["KcFLL7Djs0c", "My journey into massage therapy: why I am so passionate"],
  ["Nt1D6-fFnbE", "Groin strain release"],
  ["2hTjo0M13y0", "Calf stretch: gastrocnemius muscle"],
  ["U3mHkAXDNyw", "Muscles of the thumb body painted"],
  ["CvD3M8jRX0g", "Brachioradialis, flexor carpi radialis release"],
  ["LxzI1ezULXc", "How to properly stretch quads"],
  ["ob0BySJzU3E", "Psoas iliacus exercise ball stretch for bad knees"],
  ["USaaBMRmehY", "Release pain in back of knee"],
  ["C85k_JDgVc4", "How to release iliacus and psoas with arthritic knees"]
];

export function setupGallery() {
  const dialog = document.querySelector("#gallery");
  const player = dialog.querySelector(".player");
  const strip = dialog.querySelector(".gallery-strip");
  const previous = dialog.querySelector(".previous");
  const next = dialog.querySelector(".next");
  const status = dialog.querySelector("#video-status");
  const watchLink = dialog.querySelector(".watch-link");
  let activeIndex = 0;
  let opener;

  function showVideo(index) {
    if (index < 0 || index >= videos.length) return;
    const [id, title] = videos[index];
    activeIndex = index;
    const frame = document.createElement("iframe");
    frame.title = title;
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1";
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    player.replaceChildren(frame);
    watchLink.href = "https://www.youtube.com/watch?v=" + id;
    previous.disabled = index === 0;
    next.disabled = index === videos.length - 1;
    for (const [i, button] of [...strip.children].entries()) {
      button.setAttribute("aria-current", String(i === index));
    }
    strip.children[index].scrollIntoView({block: "nearest", inline: "nearest"});
    status.textContent = "Video " + (index + 1) + " of " + videos.length + ". " + title;
  }

  videos.forEach(([id, title], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", title);
    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    image.src = "/media/" + id + ".jpg";
    button.append(image);
    button.addEventListener("click", () => showVideo(index));
    strip.append(button);
  });
  for (const link of document.querySelectorAll("[data-video]")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      dialog.showModal();
      showVideo(videos.findIndex(([id]) => id === link.dataset.video));
    });
  }
  previous.addEventListener("click", () => showVideo(activeIndex - 1));
  next.addEventListener("click", () => showVideo(activeIndex + 1));
  dialog.querySelector(".gallery-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showVideo(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog || event.target.classList.contains("player-row")) dialog.close();
  });
  dialog.addEventListener("close", () => {
    player.replaceChildren();
    opener?.focus({preventScroll: true});
  });
}

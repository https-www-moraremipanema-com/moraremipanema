document.addEventListener("click", event => {
  const button = event.target.closest("button.vfacade");
  if (!button) return;

  const player = document.createElement("iframe");
  const videoId = button.dataset.vid;
  player.src = `https://customer-r11fsdarwgpta76g.cloudflarestream.com/${videoId}/iframe?autoplay=true`;
  player.title = button.dataset.title;
  player.allow = "autoplay; fullscreen; encrypted-media";
  player.allowFullscreen = true;
  player.className = "vframe";
  button.replaceWith(player);
});

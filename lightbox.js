const style = document.createElement("style");
style.textContent = `
  .lightbox { padding: 0; border: 0; background: none; max-width: none; max-height: none; }
  .lightbox::backdrop { background: rgb(0 0 0 / 85%); }
  .lightbox img { display: block; min-width: min(95vw, 960px); max-width: 95vw; max-height: 95vh; object-fit: contain; }
  .lightbox[open]:has(img + img) { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 98vw; max-height: 98vh; }
  .lightbox:has(img + img) img { min-width: 0; width: min(95vw, 640px); }
`;
const lightbox = document.createElement("dialog");
lightbox.className = "lightbox";
document.head.append(style);
document.body.append(lightbox);

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  const thumbnail = link?.querySelector("img");
  const isImage = link && (link.href === thumbnail?.src || /\.(jpe?g|gif|png)$/i.test(link.pathname));
  const wantsNewTab = event.ctrlKey || event.metaKey || event.shiftKey;
  if (!isImage || wantsNewTab) return;
  event.preventDefault();
  const sources = link.dataset.shots?.split(" ") ?? [link.href];
  lightbox.replaceChildren(...sources.map((source) => Object.assign(document.createElement("img"), { src: source })));
  lightbox.showModal();
  history.pushState(null, "");
});

// closing goes through the history entry, so the browser's back button closes it too
lightbox.addEventListener("click", () => history.back());
lightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  history.back();
});
window.addEventListener("popstate", () => lightbox.close());

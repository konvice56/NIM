(() => {
  const config = window.NIM_CONFIG || {};
  const downloadUrl = typeof config.downloadUrl === "string" ? config.downloadUrl.trim() : "";

  if (!downloadUrl) return;

  const downloadCopy = document.querySelector(".download-copy");
  if (downloadCopy) {
    downloadCopy.textContent = downloadCopy.dataset.availableText;
  }

  document.querySelectorAll(".download-status").forEach((status) => {
    const heroEntry = status.closest("#hero-download");

    if (heroEntry) {
      const link = document.createElement("a");
      link.className = "download-button";
      link.href = downloadUrl;
      link.textContent = "Stáhnout APK";
      heroEntry.replaceChildren(link);
    } else {
      status.replaceWith(createDownloadLink(downloadUrl));
    }
  });

  generateQr(downloadUrl);

  function generateQr(url) {
    const qrContainer = document.getElementById("qr-download");
    const canvas = document.getElementById("qr-canvas");
    if (!qrContainer || !canvas || typeof window.qrcode !== "function") return;

    const qr = window.qrcode(0, "M");
    qr.addData(url);
    qr.make();
    drawQr(canvas, qr);
    qrContainer.hidden = false;
  }

  function drawQr(canvas, qr) {
    const context = canvas.getContext("2d");
    const count = qr.getModuleCount();
    const quietZone = 4;
    const scale = canvas.width / (count + quietZone * 2);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#4a3b50";
    for (let row = 0; row < count; row += 1) {
      for (let column = 0; column < count; column += 1) {
        if (qr.isDark(row, column)) {
          context.fillRect(
            (column + quietZone) * scale,
            (row + quietZone) * scale,
            Math.ceil(scale),
            Math.ceil(scale)
          );
        }
      }
    }
  }

  function createDownloadLink(url) {
    const link = document.createElement("a");
    link.className = "download-button";
    link.href = url;
    link.textContent = "Stáhnout APK";
    return link;
  }
})();

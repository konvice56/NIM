(() => {
  const config = window.NIM_CONFIG || {};
  const downloadUrl = typeof config.downloadUrl === "string" ? config.downloadUrl.trim() : "";
  const qrImageUrl = typeof config.qrImageUrl === "string" ? config.qrImageUrl.trim() : "";

  if (!downloadUrl) return;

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

  if (qrImageUrl) {
    const qrContainer = document.getElementById("qr-download");
    const qrImage = document.getElementById("qr-image");
    if (qrContainer && qrImage) {
      qrImage.src = qrImageUrl;
      qrContainer.hidden = false;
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

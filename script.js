const qrText = document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const generateBtn = document.getElementById('GenerateBtn');
const downloadBtn = document.getElementById('DownloadBtn');
const qrContainer = document.querySelector('.qr-body');
const loader = document.getElementById('loader');
const toast = document.getElementById('toast');

let size = sizes.value;

// Generate Button
generateBtn.addEventListener('click', (e) => {
  e.preventDefault();
  generateIfNotEmpty();
});

// Change size event
sizes.addEventListener('change', (e) => {
  size = e.target.value;
  if (qrText.value.trim() !== "") generateIfNotEmpty();
});

// Function: check empty input
function generateIfNotEmpty() {
  const text = qrText.value.trim();
  if (text.length > 0) {
    generateQRCode(text);
  } else {
    alert("⚠️ Bhaiya/Didi, pehle koi text ya URL to daaliye!");
  }
}

// Function: generate QR code with loader and toast
function generateQRCode(text) {
  qrContainer.innerHTML = "";
  loader.style.display = "block";

  setTimeout(() => {
    loader.style.display = "none";
    new QRCode(qrContainer, {
      text: text,
      width: parseInt(size),
      height: parseInt(size),
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
    showToast();
  }, 1000);
}

// Toast Notification
function showToast() {
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 2500);
}

// Download Button
downloadBtn.addEventListener('click', (e) => {
  e.preventDefault();

  const img = qrContainer.querySelector('img');
  const canvas = qrContainer.querySelector('canvas');
  let url = "";

  if (img && img.src) {
    url = img.src;
  } else if (canvas) {
    url = canvas.toDataURL("image/png");
  }

  if (url) {
    const a = document.createElement('a');
    a.href = url;
    a.download = "qrcode.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } else {
    alert("⚠️ Pehle QR code generate kar lijiye!");
  }
});

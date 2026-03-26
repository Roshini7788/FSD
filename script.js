const fileInput = document.getElementById("fileInput");
const previewImage = document.getElementById("previewImage");

const uploadSection = document.getElementById("uploadSection");
const previewSection = document.getElementById("previewSection");
const resultSection = document.getElementById("resultSection");

const canvas = document.getElementById("canvas");

const SKIN_TYPES = [
  { label: "Porcelain Doll ✨", range: [0.85, 1.0], season: "SUMMER" },
  { label: "Ivory Angel ☁️", range: [0.70, 0.85], season: "SPRING" },
  { label: "Honey Cream 🍯", range: [0.55, 0.70], season: "SPRING" },
  { label: "Olive Queen 🫒", range: [0.40, 0.55], season: "AUTUMN" },
  { label: "Bronze Goddess ✨", range: [0.20, 0.40], season: "AUTUMN" },
  { label: "Ebony Beauty 💎", range: [0.0, 0.20], season: "WINTER" }
];

const PALETTES = {
  SPRING: ["#FFB7B2", "#FFDAC1", "#E2F0CB", "#B5EAD7"],
  SUMMER: ["#F3E5F5", "#E3F2FD", "#FCE4EC", "#B2DFDB"],
  AUTUMN: ["#D32F2F", "#F57C00", "#AFB42B", "#8D6E63"],
  WINTER: ["#4A148C", "#006064", "#C51162", "#FFFFFF"]
};

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function (event) {
    previewImage.src = event.target.result;

    uploadSection.classList.add("hidden");
    previewSection.classList.remove("hidden");
  };

  reader.readAsDataURL(file);
});

function analyzeSkin() {
  const ctx = canvas.getContext("2d");

  canvas.width = previewImage.naturalWidth;
  canvas.height = previewImage.naturalHeight;

  ctx.drawImage(previewImage, 0, 0);

  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

  let r = 0, g = 0, b = 0;

  for (let i = 0; i < data.length; i += 4) {
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
  }

  const count = data.length / 4;
  r /= count;
  g /= count;
  b /= count;

  const hex = "#" + [r, g, b]
    .map(x => Math.floor(x).toString(16).padStart(2, "0"))
    .join("");

  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  let skin = SKIN_TYPES[2];

  SKIN_TYPES.forEach(type => {
    if (lum >= type.range[0] && lum <= type.range[1]) {
      skin = type;
    }
  });

  const undertone =
    r > b + 15 ? "Warm & Toasty" :
    b > r + 5 ? "Cool & Fresh" : "Neutral";

  showResult(hex, skin, undertone);
}

function showResult(hex, skin, undertone) {
  previewSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  document.getElementById("type").innerText = skin.label;
  document.getElementById("desc").innerText = "Your personalized glow result ✨";
  document.getElementById("hex").innerText = hex;
  document.getElementById("undertone").innerText = undertone;

  const colorDiv = document.getElementById("colors");
  colorDiv.innerHTML = "";

  PALETTES[skin.season].forEach(color => {
    const div = document.createElement("div");
    div.className =
      "h-24 rounded-2xl shadow-lg hover:scale-110 transition";
    div.style.background = color;
    colorDiv.appendChild(div);
  });
}

function resetApp() {
  location.reload();
}
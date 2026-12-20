/*
  PENGATURAN WEBSITE
  1. Ganti nomor WhatsApp di bawah dengan nomor aktif.
  2. Gunakan format internasional tanpa tanda +, spasi, atau strip.
     Contoh Indonesia: 6281234567890
  3. Ganti nama brand setelah nama final ditentukan.
*/
const SITE_CONFIG = {
  brandName: "MyHtml4You",
  whatsappNumber: "6285727374623"
};

document.querySelectorAll("[data-brand]").forEach(el => {
  el.textContent = SITE_CONFIG.brandName;
});
document.title = `${SITE_CONFIG.brandName} — Digital Experiences`;
document.getElementById("year").textContent = new Date().getFullYear();

function whatsappLink(message) {
  const number = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  if (!number || number.includes("xxxxxxxxxx")) {
    alert("Nomor WhatsApp belum diatur. Silakan isi whatsappNumber di file script.js terlebih dahulu.");
    return null;
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
  const link = whatsappLink(message);
  if (link) window.open(link, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-order]").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.order;
    openWhatsApp(`Halo, saya tertarik memesan ${product}. Boleh minta informasi lebih lanjut mengenai paket dan proses pemesanannya?`);
  });
});

document.getElementById("main-order").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Halo, saya ingin berkonsultasi mengenai layanan website personal dan undangan digital.");
});

document.getElementById("floating-wa").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Halo, saya ingin bertanya mengenai layanan website.");
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

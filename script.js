// Mengambil elemen tombol menu dan daftar menu mobile berdasarkan ID
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

// 1. Buka / tutup menu mobile saat tombol diklik
menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

// 2. Tutup menu mobile otomatis saat salah satu link menu diklik
const mobileLinks = mobileMenu.querySelectorAll("a");
mobileLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.classList.add("hidden");
  });
});

// =========================================================
// Tulis kode JavaScript tambahan kamu di bawah baris ini
// =========================================================

// 3. Tampilkan tahun berjalan di Footer
document.getElementById("year").textContent = new Date().getFullYear();

// 4. Tampilkan pesan sapaan saat tombol di Hero diklik
document.getElementById("greetBtn").addEventListener("click", function () {
  alert("Halo! Terima kasih sudah mengunjungi portofolio saya.");
});

const DAFTAR_BAB = [
  ["index", "Beranda"],
  ["muqaddimah", "Muqaddimah"],
  ["bab1", "Bab 1: Tirkah"],
  ["bab2", "Bab 2: Rukun & Syarat"],
  ["bab3", "Bab 3: Ahli Waris"],
  ["bab4", "Bab 4: Suami Istri"],
  ["bab5", "Bab 5: Ayah Ibu"],
  ["bab6", "Bab 6: Anak & Cucu"],
  ["bab7", "Bab 7: Saudara"],
  ["bab8", "Bab 8: Furudh"],
  ["bab9", "Bab 9: Ashabah"],
  ["bab10", "Bab 10: Hajb"],
  ["bab11", "Bab 11: Menghitung"],
  ["bab12", "Bab 12: Aul & Radd"],
  ["bab13", "Bab 13: Tashih"],
  ["bab14", "Bab 14: Masalah Khusus"],
  ["latihan", "Latihan Soal"]
];

const halamanIni = document.body.dataset.halaman || "index";

document.getElementById("kepala-web").innerHTML = `
<header class="kepala-web">
  <div class="max-w-5xl mx-auto px-4 pt-3 flex items-center justify-between">
    <a href="index.html" class="font-extrabold text-lg">
      <i class="fa-solid fa-scale-balanced text-amber-300"></i> FARAIDH
    </a>
    <span class="arab text-2xl text-amber-200">الْفَرَائِضُ</span>
  </div>
  <nav class="menu-bab max-w-5xl mx-auto">
    ${DAFTAR_BAB.map(function (b) {
      const aktif = b[0] === halamanIni ? "aktif" : "";
      return `<a href="${b[0]}.html" class="${aktif}">${b[1]}</a>`;
    }).join("")}
  </nav>
</header>`;

document.getElementById("kaki-web").innerHTML = `
<footer class="kaki-web">
  <p class="arab text-2xl text-emerald-800">رَبِّ زِدْنِي عِلْمًا</p>
  <p>Belajar Ilmu Faraidh · Mutammimah at-Tuhfah as-Saniyyah</p>
  <p>Semoga bermanfaat dan menjadi amal jariyah</p>
</footer>`;

const gradeForm = document.getElementById("grade-form");
const resetBtn = document.getElementById("reset-btn");
const feedbackBox = document.getElementById("grade-feedback");

const inputName = document.getElementById("student-name");
const inputNim = document.getElementById("student-nim");
const inputTask1 = document.getElementById("task1");
const inputTask2 = document.getElementById("task2");
const inputTask3 = document.getElementById("task3");

const resultPlaceholder = document.getElementById("result-placeholder");
const resultBox = document.getElementById("result-box");
const outName = document.getElementById("out-name");
const outNim = document.getElementById("out-nim");
const outAverage = document.getElementById("out-average");
const outLetter = document.getElementById("out-letter");
const outPoint = document.getElementById("out-point");

const historyBody = document.getElementById("history-body");
const historyEmpty = document.getElementById("history-empty");
const historyCount = document.getElementById("history-count");

let totalRiwayat = 0;

// Konversi nilai sesuai standar akademik UNAI (menggunakan skor yang sudah dibulatkan)
function konversiNilaiUNAI(skorBulat) {
  if (skorBulat >= 96 && skorBulat <= 100) {
    return { huruf: "A", poin: "4.00" };
  } else if (skorBulat >= 90) {
    return { huruf: "A-", poin: "3.67" };
  } else if (skorBulat >= 86) {
    return { huruf: "B+", poin: "3.33" };
  } else if (skorBulat >= 80) {
    return { huruf: "B", poin: "3.00" };
  } else if (skorBulat >= 76) {
    return { huruf: "B-", poin: "2.67" };
  } else if (skorBulat >= 70) {
    return { huruf: "C+", poin: "2.33" };
  } else if (skorBulat >= 65) {
    return { huruf: "C", poin: "2.00" };
  } else if (skorBulat >= 60) {
    return { huruf: "C-", poin: "1.67" };
  } else if (skorBulat >= 55) {
    return { huruf: "D+", poin: "1.33" };
  } else if (skorBulat >= 50) {
    return { huruf: "D", poin: "1.00" };
  } else {
    return { huruf: "F", poin: "0.00" };
  }
}

function tampilkanPesan(pesan, tipe) {
  feedbackBox.textContent = pesan;
  feedbackBox.classList.remove(
    "hidden",
    "bg-red-50", "text-red-700", "border", "border-red-200",
    "bg-green-50", "text-green-700", "border-green-200"
  );

  if (tipe === "error") {
    feedbackBox.classList.add("bg-red-50", "text-red-700", "border", "border-red-200");
  } else {
    feedbackBox.classList.add("bg-green-50", "text-green-700", "border", "border-green-200");
  }
}

function validasiNilaiTugas(nilaiTeks) {
  if (nilaiTeks.trim() === "") {
    return null;
  }
  const angka = parseFloat(nilaiTeks);
  if (isNaN(angka) || angka < 0 || angka > 100) {
    return null;
  }
  return angka;
}

function tambahKeRiwayat(nama, nim, rataRataTeks, huruf, poin) {
  if (historyEmpty) {
    historyEmpty.classList.add("hidden");
  }

  const baris = document.createElement("tr");
  baris.className = "hover:bg-slate-50";

  const dataKolom = [nama, nim, rataRataTeks, huruf, poin];
  for (let i = 0; i < dataKolom.length; i++) {
    const sel = document.createElement("td");
    sel.className = "py-2.5 px-3 text-slate-700";
    if (i === 3) {
      sel.classList.add("font-semibold", "text-blue-700");
    }
    sel.textContent = dataKolom[i];
    baris.appendChild(sel);
  }

  historyBody.prepend(baris);
  totalRiwayat++;
  historyCount.textContent = totalRiwayat + " data";
}

gradeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = inputName.value.trim();
  const nim = inputNim.value.trim();
  const t1 = validasiNilaiTugas(inputTask1.value);
  const t2 = validasiNilaiTugas(inputTask2.value);
  const t3 = validasiNilaiTugas(inputTask3.value);

  if (nama === "" || nim === "") {
    tampilkanPesan("Nama mahasiswa dan NIM wajib diisi.", "error");
    return;
  }

  if (t1 === null || t2 === null || t3 === null) {
    tampilkanPesan("Semua nilai tugas harus berupa angka antara 0 sampai 100.", "error");
    return;
  }

  const rataRataAsli = (t1 + t2 + t3) / 3;
  const rataRataBulat = Math.round(rataRataAsli);
  const hasilKonversi = konversiNilaiUNAI(rataRataBulat);
  const rataRataTeks = rataRataAsli.toFixed(2);

  outName.textContent = nama;
  outNim.textContent = nim;
  outAverage.textContent = rataRataTeks;
  outLetter.textContent = hasilKonversi.huruf;
  outPoint.textContent = hasilKonversi.poin;

  resultPlaceholder.classList.add("hidden");
  resultBox.classList.remove("hidden");

  tambahKeRiwayat(nama, nim, rataRataTeks, hasilKonversi.huruf, hasilKonversi.poin);
  tampilkanPesan("Perhitungan nilai berhasil disimpan ke riwayat.", "success");
});

resetBtn.addEventListener("click", function () {
  gradeForm.reset();
  feedbackBox.classList.add("hidden");
  resultBox.classList.add("hidden");
  resultPlaceholder.classList.remove("hidden");
});
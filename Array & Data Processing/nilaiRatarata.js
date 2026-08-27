var nilaiSiswa = [80, 90, 75, 80, 95];
var jumlah = 0;
for(let i = 0; i < nilaiSiswa.length; i++) {
    jumlah = jumlah + nilaiSiswa[i];
}
var rataRata = jumlah / nilaiSiswa.length;
console.log("Jumlah nilai: " + jumlah);
console.log("Banyak Siswa: " + nilaiSiswa.length);
console.log("Nilai rata-rata: " + rataRata);
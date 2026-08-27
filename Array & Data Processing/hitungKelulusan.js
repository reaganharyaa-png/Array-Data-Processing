var nilai = [45, 80, 67, 90, 32, 77, 55];
var kkm = 70;
var jumlahLulus = 0;
var jumlahTidakLulus = 0;
for(let i = 0; i < nilai.length; i++) {
    if(nilai[i] >= kkm) {
        jumlahLulus = jumlahLulus + 1;
    } else {
        jumlahTidakLulus = jumlahTidakLulus + 1;
    }
}
console.log("Total Siswa: " + nilai.length);
console.log("Jumlah Siswa Lulus " + jumlahLulus);
console.log("Jumlah Siswa Tidak Lulus " + jumlahTidakLulus);
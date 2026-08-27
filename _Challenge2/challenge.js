var data = [75, 80, 45, 90, 60, 100, 55, 88];
var kkm = 70;

var jumlahData = data.length;
var totalNilai= 0;
var nilaiTertinggi = data[0];
var nilaiTerendah = data[0];
var jumlahLulus = 0;
var jumlahTidakLulus = 0;

for(let i = 0; i < data.length; i++) {
    totalNilai = totalNilai + data[i];
    if(data[i] > nilaiTertinggi) {
        nilaiTertinggi = data [i];
    }
    if(data[i] < nilaiTerendah) {
        nilaiTerendah = data[i];
    }
    if(data[i] >= kkm) {
        jumlahLulus++;
    } else {
        jumlahTidakLulus;
    }
}
var rataRata = totalNilai / jumlahData;
console.log("Data: " + data);
console.log("1. Jumlah data: " + jumlahData);
console.log("2. Total nilai: " + totalNilai);
console.log("3. Rata-rata: " + rataRata);
console.log("4. Nilai tertinggi: " + nilaiTertinggi);
console.log("5. Nilai terendah: " + nilaiTerendah);
console.log("6. Jumlah nilai lulus: " + jumlahLulus);
console.log("7. Jumlah nilai tidak lulus: " + jumlahTidakLulus);
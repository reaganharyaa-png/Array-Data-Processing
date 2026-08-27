function calculateAverage(data) {
    var jumlah = 0;
    for(let i = 0; i < data.length; i++) {
        jumlah = jumlah + data[i];
    }
    var rataRata = jumlah / data.length;
    return rataRata;
}
var nilai = [80, 90, 70, 60, 100];
var hasil = calculateAverage(nilai);

console.log("Data: " + nilai);
console.log("Rata-rata: " + hasil);
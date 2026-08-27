function cariNilaiTerbesar(data) {
    var terbesar = data [0];
    for(let i = 1; i < data.length; i++) {
        if(data[i] > terbesar) {
            terbesar = data[i];
        }
    }
    return terbesar;
}
var nilaiUjian = [80, 90, 70, 100, 65];
var nilaiTugas = [85, 75, 92, 88];
console.log("Nilai Ujian Terbesar: " + cariNilaiTerbesar(nilaiUjian));
console.log("NIlai Tugas Terbesar: " + cariNilaiTerbesar(nilaiTugas));
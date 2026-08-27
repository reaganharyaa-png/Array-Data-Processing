var nilai = [45, 80, 67, 90, 32, 77, 55];
var hasilFilter = [];
for(let i = 0; i < nilai.length; i++) {
    if(nilai[i] >= 70) {
        hasilFilter.push(nilai[i]);
    }
}
console.log("nilai awal: " + nilai);
console.log("nilai >= 70: " + hasilFilter);
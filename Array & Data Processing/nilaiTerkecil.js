var angka = [12, 45, 7, 89, 34, 67];
var terkecil = angka[0];
for(let i = 1; i < angka.length; i++) {
    if(angka[i] < terkecil) {
        terkecil = angka[i];
    }
}
console.log("Angka terkecil: " + terkecil);
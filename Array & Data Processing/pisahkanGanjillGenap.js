var angka = [12, 45, 7, 89, 34, 67, 20];
var angkaGenap = [];
var angkaGanjil = [];

for(let i = 0; i < angka.length; i++) {
    if(angka[i] % 2 === 0) {
        angkaGenap.push(angka[i]);
    } else {
        angkaGanjil.push(angka[i]);
    }
}
console.log("Angka awal: " + angka);
console.log("Angka Genap: " + angkaGenap);
console.log("Angka Ganjil: " + angkaGanjil);

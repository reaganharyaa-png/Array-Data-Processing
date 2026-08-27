var daftarNama = ["Andi", "Rendi", "Fakhri", "Fauzan", "Reagan"];
var namaDicari = "Andi";
var ditemukan = false;
for(let i = 0; i < daftarNama.length; i++) {
    if(daftarNama[i] === namaDicari) {
        ditemukan =  true;
        break;
    }
}
if(ditemukan === true) {
    console.log("Data ditemukan");
} else {
    console.log("Data tidak ditemukan");
}
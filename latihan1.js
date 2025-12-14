console.log("----Tiket Masuk Zoo-----");

let pengunjung = [
    { nama: "Judy", umur: 4 },
    { nama: "Budi", umur: 15 },
    { nama: "Siti", umur: 25 },
    { nama: "Agus", umur: 70 }
];

let hargaTiket = 50000;

for (let i = 0; i < pengunjung.length; i++) {

    let namaPengunjung = pengunjung[i].nama;
    let umur = pengunjung[i].umur;
    let pesan = "";

    if (umur < 5) {
        pesan = "Free! Untuk balita";
    } else if (umur <= 12) {
        pesan = "Diskon 50% → Harga tiket = " + (hargaTiket / 2);
    } else if (umur >= 60) {
        pesan = "Diskon 30% → Harga tiket = " + (hargaTiket * 0.7);
    } else {
        pesan = "Harga tiket = " + hargaTiket;
    }

    console.log("\nNama Pengunjung:", namaPengunjung);
    console.log("Umur:", umur, "tahun");
    console.log("Pesan:", pesan);
    
}



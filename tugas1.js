console.log("=== LATIHAN PENJAGA ZOOTOPlA ===");

console.log("\nJarak per hari:");
console.log("Judy Hopps: 3 km");
console.log("Nick Wilde: 2 km");

let Judy = { nama: "Judy Hopps", jarak: 3 };
let Nick = { nama: "Nick Wilde", jarak: 2 };

let totalJudy = 0;
let totalNick = 0;

for (let i = 1; i <= 5; i++) {
    console.log("\nHari " + i + ":");
    console.log("- " + Judy.nama + " lari " + Judy.jarak + " km");
    console.log("- " + Nick.nama + " lari " + Nick.jarak + " km");

    totalJudy += Judy.jarak;
    totalNick += Nick.jarak;
}

console.log("\n=== TOTAL JARAK SELAMA 5 HARI ===");
console.log(Judy.nama + ": " + totalJudy + " km");
console.log(Nick.nama + ": " + totalNick + " km");



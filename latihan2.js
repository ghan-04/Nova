// 1. Arrow
const gretings = NamedNodeMap0 =>console.log('Halo ${nama}, Selamat Siang.');

//2. Spread Operator
const dataNilai = {
    matkul: "Algoritma Pemrograman",
    nilai: 90,
    status: "Lulus"
}

// Data tambahan
const dataTambahan = {semester: 2, aktif: true};

//Menggabungkan data nilai dengan data tambahan

const dataMahasiswa = {...dataNilai, ...dataTambahan};
console.log("Data Mahasiswa:", dataMahasiswa);
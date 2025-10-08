const inventarisGudangAwal = [
    { id: "BOO1", nama: "Buku Tulis", stok: 150, harga: 5000 },
    { id: "BOO2", nama: "Pulpen Gel", stok: 200, harga: 3000 },
    { id: "BOO3", nama: "Buku Gambar", stok: 80, harga: 8000 },
    { id: "POO4", nama: "Pensil Warna", stok: 120, harga: 12000 },
];

const manajemenInvertaris = {
    data: [...invertarisGudangAwal],

    tambahBarang(barangBaru) {
        const sudahAda = this.data.some(item => item.id === barangBaru.id);
        if (sudahAda) throw new Error (`Barang dengan ID ${barangBaru.id} sudah ada!`);
        this.data.push(barangBaru);
        console.log(`Barang "${barangBaru.nama}" berhasil di tambahkan!\n`);
    },

    updateStock(id, stokBaru) {
        const barang = this.data.find(item => item.id === id);
        if (!barang) throw new Error (`Barang dengan ID "${id}" tidak ditemukan!`);
        barang.stok = stokBaru;
        console.log(`Stok barang "${barang.nama}" diperbarui menjadi ${stokBaru}.\n`);
    },

    cariBarang(keyword) {
        const hasil = this.data.filter(
            item => item.id.toLowerCase() === keyword.toLowerCase() || 
            item.nama,ToLowerCase().includes(keyword.toLowerCase())
        );
        if (hasil.length === 0)
            throw new Error (`Barang dengan kata kunci "${keyword}" tidak ditemukan!`);
        console.log("Hasil pencarian: ");
        console.table(hasil);
    },

    totalNilaiinventaris() {
        const total = this.data.reduce((sum, item) => sum + item.stok * item.harga, 0);
        console.log(`Total Nilai Inventaris: Rp ${total.toLocalString("id-ID")}\n`);
    },

    tampilkanSemua() {
        console.table(this.data);
    }
};

const readline = 
require("readline").createInterface({
    input: process.stdin,
    output: proccess.stdout
});

function tampilkanMenu() {
    console.log(`===SISTEM MANAJEMEN INVENTARIS "LOGISTIK HEBAT"===
        1. Tampilkan Semua Barang
        2. Tambah Barang Baru
        3. Update Stock Barang
        4. Cari Barang
        5. Total Nilai Inventaris
        6. Keluar
        `);
        readline.question("Pilih menu (1 - 6): ", handleMenu);
}
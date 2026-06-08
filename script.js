// 1. Membuat sebuah objek (Object) bernama 'kesehatanMental'
// Objek ini menyimpan topik utama, sub-topik, dan array berisi kutipan Anda.
const kesehatanMental = {
    topik: "Ekspresi Diri dan Kesehatan Mental",
    deskripsi: "Remaja sering kali sulit mengungkapkan perasaan lewat kata-kata langsung. Hobi menjadi saluran komunikasi emosional mereka.",
    
    // Array yang menampung semua kutipan teks Anda
    kutipan: [
        "Saat dunia terlalu bising dan komunikasi verbal terasa melelahkan, hobi menjadi cara terbaik bagi remaja untuk 'berbicara' dengan diri mereka sendiri.",
        "Jangan larang remaja dengan hobinya (selama positif). Karena di sanalah tempat mereka menumpahkan segala emosi yang tak bisa didefinisikan oleh kata-kata.",
        "Musik yang mereka dengar, gambar yang mereka lukis, atau koreografi yang mereka tarikan adalah cara remaja berkomunikasi dengan dunia tentang siapa diri mereka yang sebenarnya.",
        "Hobi adalah ruang aman bagi remaja untuk gagal, mencoba lagi, dan mengekspresikan diri tanpa takut dihakimi oleh standar orang dewasa."
    ],

    // 2. Metode (Method) untuk menampilkan semua kutipan secara berurutan
    tampilkanSemua: function() {
        console.log(`=== ${this.topik} ===`);
        console.log(`Catatan: ${this.deskripsi}\n`);
        
        // Menggunakan perulangan (looping) untuk memunculkan teks satu per satu
        this.kutipan.forEach((teks, indeks) => {
            console.log(`${indeks + 1}. "${teks}"`);
        });
        console.log("=====================================\n");
    },

    // 3. Metode untuk mengambil satu kutipan secara acak (Random Quote)
    ambilKutipanAcak: function() {
        // Menghitung indeks acak berdasarkan panjang array kutipan
        const indeksAcak = Math.floor(Math.random() * this.kutipan.length);
        return `Kutipan Acak Hari Ini:\n"${this.kutipan[indeksAcak]}"`;
    }
};

// --- CARA MENJALANKAN FUNGSI ---

// Memanggil metode untuk menampilkan semua kutipan ke konsol
kesehatanMental.tampilkanSemua();

// Memanggil dan menampilkan kutipan yang dipilih secara acak
const kutipanHariIni = kesehatanMental.ambilKutipanAcak();
console.log(kutipanHariIni);
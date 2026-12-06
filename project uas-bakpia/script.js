// Fungsi saat tombol "Pesan Sekarang" diklik di halaman Katalog
function pilihProduk(namaProduk, hargaProduk) {
    localStorage.setItem('produkDipilih', namaProduk);
    localStorage.setItem('hargaDipilih', hargaProduk);
    window.location.href = 'bayar.html';
}

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Logika Halaman Pembayaran (bayar.html)
    const inputProduk = document.getElementById('produk');
    const inputHarga = document.getElementById('hargaSatuan');
    const inputJumlah = document.getElementById('jumlah');
    const inputTotal = document.getElementById('totalBayar');

    if (inputProduk && inputHarga) {
        const savedProduk = localStorage.getItem('produkDipilih');
        const savedHarga = localStorage.getItem('hargaDipilih');

        if (savedProduk && savedHarga) {
            inputProduk.value = savedProduk;
            inputHarga.value = savedHarga;
            hitungTotal();
        }

        inputJumlah.addEventListener('input', hitungTotal);
        inputHarga.addEventListener('input', hitungTotal);
    }

    function hitungTotal() {
        const harga = parseInt(inputHarga.value) || 0;
        const jumlah = parseInt(inputJumlah.value) || 1;
        const total = harga * jumlah;
        inputTotal.value = "Rp " + total.toLocaleString('id-ID');
    }

    // Proses Submit Form Pembayaran
    const formBayar = document.getElementById('formBayar');
    if (formBayar) {
        formBayar.addEventListener('submit', function(e) {
            e.preventDefault();
            const nama = document.getElementById('namaPembeli').value;
            const produk = inputProduk.value;
            const jumlah = inputJumlah.value;
            const total = inputTotal.value;
            const metode = document.getElementById('metode').value;

            alert(`Matur Nuwun, ${nama}!\n\nRincian Pesanan Bakpia:\n- Varian: ${produk} (${jumlah} kotak)\n- Total Bayar: ${total}\n- Metode: ${metode}\n\nBakpia hangat segera kami siapkan dan kirim!`);
            
            localStorage.removeItem('produkDipilih');
            localStorage.removeItem('hargaDipilih');
            formBayar.reset();
            inputTotal.value = "Rp 0";
        });
    }

    // 2. Logika Halaman Kontak (kontak.html)
    const formKontak = document.getElementById('formKontak');
    if (formKontak) {
        formKontak.addEventListener('submit', function(e) {
            e.preventDefault();
            const namaPengirim = document.getElementById('namaKontak').value;
            alert(`Matur Nuwun ${namaPengirim}, pesan Anda sudah masuk ke admin Bakpia Tugu Rasa Jogja.`);
            formKontak.reset();
        });
    }
});
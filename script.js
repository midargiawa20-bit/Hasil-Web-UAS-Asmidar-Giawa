 const produkSelect = document.getElementById('produk');

const jumlahInput = document.getElementById('jumlah');

const subtotalText = document.getElementById('subtotal');

const totalText = document.getElementById('total-bayar');


// 1. FUNGSI HITUNG TOTAL

function hitungTotal() {

    const harga = parseInt(produkSelect.value) || 0;

    const jumlah = parseInt(jumlahInput.value) || 1;

    const total = harga * jumlah;


    if (harga > 0) {

        subtotalText.innerText = "Rp " + total.toLocaleString('id-ID');

        totalText.innerText = "Rp " + total.toLocaleString('id-ID');

    } else {

        subtotalText.innerText = "-";

        totalText.innerText = "-";

    }

}


if (produkSelect && jumlahInput) {

    produkSelect.addEventListener('change', hitungTotal);

    jumlahInput.addEventListener('input', hitungTotal);

}


// 2. FUNGSI PROSES TRANSAKSI (SIMPAN DATA)

function prosesTransaksi() {

    const nama = document.getElementById('nama').value;

    const alamat = document.getElementById('alamat').value;

    const produkIndex = produkSelect.selectedIndex;

    const jumlah = jumlahInput.value;

    const metode = document.getElementById('metode').value;


    if(nama && produkSelect.value) {

        localStorage.setItem('saved_nama', nama);

        localStorage.setItem('saved_alamat', alamat);

        localStorage.setItem('saved_produk_index', produkIndex);

        localStorage.setItem('saved_jumlah', jumlah);

        localStorage.setItem('saved_metode', metode);


        alert('Terima kasih ' + nama + ', data pesanan Anda berhasil DISIMPAN di browser!');

    } else {

        alert('Mohon lengkapi data pengiriman dan pilih produk terlebih dahulu.');

    }

}


// 3. FUNGSI OTOMATIS (LOAD DATA SAAT HALAMAN DIBUKA KEMBALI)

window.onload = function() {

    if (localStorage.getItem('saved_nama') && produkSelect) {

        document.getElementById('nama').value = localStorage.getItem('saved_nama');

        document.getElementById('alamat').value = localStorage.getItem('saved_alamat');

        produkSelect.selectedIndex = localStorage.getItem('saved_produk_index');

        jumlahInput.value = localStorage.getItem('saved_jumlah');

        document.getElementById('metode').value = localStorage.getItem('saved_metode');

       

        hitungTotal();

    }

};
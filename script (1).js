// ============================
// Navbar Active
// ============================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    if(link.href === window.location.href){

        link.classList.add("active");

    }

});

// ============================
// Tombol Beli
// ============================

function beli(namaProduk){

    alert(
        "Terima kasih 😊\n\nAnda memilih : " + namaProduk +
        "\nSilakan lanjut ke halaman pembayaran."
    );

}

// ============================
// Form Kontak
// ============================

function kirimPesan(){

    alert(
        "Pesan berhasil dikirim.\nTerima kasih telah menghubungi UMKM Tempe Berkah Nusantara."
    );

}
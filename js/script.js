welcomeSpeech();

function welcomeSpeech() {
    let name = prompt("Isi Nama Kamu Ya:");
    document.getElementById('greet-name').innerHTML = `Hallo ${name}, `;
}

// Form Validation
function validateForm() {
    const name = document.getElementById('name-input').value;
    const email = document.getElementById('email-input').value;
    const message = document.getElementById('message-input').value;

    if (name === "" || email === "" || message === "") {
        alert("All fields are required!");
    } else {
        alert(`Terimakasi ${name}, Pesan kamu sudah disampaikan kepada admin dan akan kami balas ke email kamu, teriamkasi.`);
    }
}



/* ===========================
      IMAGE SLIDER SCRIPT
=========================== */
let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.querySelectorAll(".slide");
    
    // Untuk sembunyikan semua gambar terlebih dahulu
    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    // Untuk pindah ke gambar berikutnya
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Untuk tampilkan gambar saat ini
    slides[slideIndex - 1].classList.add("active");

    // ganti gambar setiap 3 detik
    setTimeout(showSlides, 3000);
}

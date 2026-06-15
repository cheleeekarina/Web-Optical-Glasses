// scroll that make the navbar looks cool
const navbar = document.querySelector(".navbar");
const hero = document.querySelector(".hero");

window.addEventListener("scroll", function(){

    const heroHeight = hero.offsetHeight;

    if(window.scrollY > heroHeight - 100){

        navbar.classList.add("scrolled");

    }
    else{

        navbar.classList.remove("scrolled");

    }

});

// navbar in hp
const mobileMenu = document.getElementById('mobileMenu');
    const menuOpen = document.getElementById('menuOpen');
    const menuClose = document.getElementById('menuClose');

    // Kalau burger diklik, munculkan menu & kunci scroll layar belakang
    menuOpen.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    });

    // Kalau tanda silang diklik, sembunyikan menu & kembalikan scroll
    menuClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto'; 
    });


// btn that can detect the cursor

document.querySelectorAll('.btn').forEach(button => {
        
        // Fungsi untuk mendeteksi arah kursor
        const getDirection = (e, box) => {
            const width = box.width;
            const height = box.height;
            const x = (e.clientX - box.left - (width / 2)) * (width > height ? (height / width) : 1);
            const y = (e.clientY - box.top - (height / 2)) * (height > width ? (width / height) : 1);
            
            // Rumus matematika untuk menentukan 0: Atas, 1: Kanan, 2: Bawah, 3: Kiri
            return Math.round((((Math.atan2(y, x) * (180 / Math.PI)) + 180) / 90) + 3) % 4;
        };

        const directions = ['top', 'right', 'bottom', 'left'];

        // Ketika Kursor MASUK ke tombol
        button.addEventListener('mouseenter', (e) => {
            const box = button.getBoundingClientRect();
            const dirIndex = getDirection(e, box);
            const edge = directions[dirIndex];

            // Bersihkan class lama, pasang class arah masuk
            button.classList.remove('hover-in', 'to-top', 'to-bottom', 'to-left', 'to-right');
            button.classList.add(`from-${edge}`);
            
            // Trigger animasi masuk
            setTimeout(() => {
                button.classList.add('hover-in');
            }, 10);
        });

        // Ketika Kursor KELUAR dari tombol
        button.addEventListener('mouseleave', (e) => {
            const box = button.getBoundingClientRect();
            const dirIndex = getDirection(e, box);
            const edge = directions[dirIndex];

            // Putihnya bakal keluar mengikuti arah perginya kursor
            button.classList.remove('hover-in', 'from-top', 'from-bottom', 'from-left', 'from-right');
            button.classList.add(`to-${edge}`);
        });
    });

document.addEventListener("DOMContentLoaded", () => {
  const featureItems = document.querySelectorAll(".feature-item");
  const featureTitle = document.getElementById("featureTitle");
  const featureDescription = document.getElementById("featureDescription");
  const featureImage = document.getElementById("featureImage");
  const featureList = document.querySelector(".feature-list");

  featureItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      featureItems.forEach((currentItem) => {
        currentItem.classList.remove("active");
      });

      item.classList.add("active");

      featureTitle.textContent = item.dataset.title;
      featureDescription.textContent = item.dataset.description;

      featureImage.classList.add("move");
    });
  });

  featureList.addEventListener("mouseleave", () => {
    featureImage.classList.remove("move");
  });
});

document.addEventListener("DOMContentLoaded", () => {
    const featureItems = document.querySelectorAll(".feature-item");
    const featureTitle = document.getElementById("featureTitle");
    const featureDescription = document.getElementById("featureDescription");
    const allImages = document.querySelectorAll(".feature-image img"); // Ambil semua tag gambar

    featureItems.forEach(item => {
        item.addEventListener("mouseenter", () => {
            // 1. Bersihkan class active dari list menu (opsional: teks juga)
            featureItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");

            // 2. Ambil data dari atribut HTML data-
            const targetImageId = item.getAttribute("data-image"); // "img-values", "img-philosophy", dst.
            const targetTitle = item.getAttribute("data-title");
            const targetDescription = item.getAttribute("data-description");

            // 3. Update teks judul & deskripsi di kanan
            if (featureTitle) featureTitle.textContent = targetTitle;
            if (featureDescription) featureDescription.textContent = targetDescription;

            // ⚠️ ⚠️ KUNCI UTAMA (INI YANG PASTI TERLUPAKAN): ⚠️ ⚠️
            // 4. Logika untuk menurunkan gambar target & menyembunyikan yang lain
            allImages.forEach(img => {
                // Bandingkan ID gambar dengan data-image yang kita ambil
                if (img.id === targetImageId) {
                    // Turunkan gambar target ke tengah kotak (Aktifkan .active di CSS)
                    img.classList.add("active");
                } else {
                    // Kembalikan gambar lain ke atas langit-langit (sembunyi)
                    img.classList.remove("active");
                }
            });
        });
    });
});
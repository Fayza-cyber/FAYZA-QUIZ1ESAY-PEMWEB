// dom.js

window.onload = function () {
    const images = document.querySelectorAll("img");
    const basket = document.getElementById("basket");
    const basketStat = document.getElementById("basketstat");
    const changeTextBtn = document.getElementById("chtext");
    const changeBgBtn = document.getElementById("bccol");
    const text = document.getElementById("text1");
    const body = document.getElementById("bd");
    const heading = document.querySelector("h1"); // tambahkan elemen judul

    let flowerCount = 0;

    // Fungsi update teks status keranjang
    function updateBasketText() {
        basketStat.textContent = `The flower basket currently contains ${flowerCount} flowers.`;
    }

    // Event untuk klik gambar di atas → tambahkan ke keranjang
    images.forEach(img => {
        img.addEventListener("click", function () {
            const clone = img.cloneNode(true);
            clone.style.width = "80px";
            clone.style.margin = "5px";

            // Klik di dalam keranjang → hapus bunga
            clone.addEventListener("click", function () {
                basket.removeChild(clone);
                flowerCount--;
                updateBasketText();
            });

            basket.appendChild(clone);
            flowerCount++;
            updateBasketText();
        });
    });

    // === Fungsi pop-up color picker ===
    function showColorPopup(title, callback) {
        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.backgroundColor = "rgba(0,0,0,0.4)";
        overlay.style.display = "flex";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.zIndex = "9999";

        const popup = document.createElement("div");
        popup.style.backgroundColor = "#fff";
        popup.style.padding = "20px 30px";
        popup.style.borderRadius = "10px";
        popup.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
        popup.style.textAlign = "center";
        popup.style.minWidth = "250px";

        const h2 = document.createElement("h3");
        h2.textContent = title;
        h2.style.marginBottom = "10px";

        const input = document.createElement("input");
        input.type = "color";
        input.value = "#ff0000";
        input.style.width = "80px";
        input.style.height = "40px";
        input.style.cursor = "pointer";
        input.style.marginBottom = "10px";

        const btnOK = document.createElement("button");
        btnOK.textContent = "OK";
        btnOK.style.margin = "5px";
        btnOK.style.padding = "5px 15px";

        const btnCancel = document.createElement("button");
        btnCancel.textContent = "Cancel";
        btnCancel.style.margin = "5px";
        btnCancel.style.padding = "5px 15px";

        popup.appendChild(h2);
        popup.appendChild(input);
        popup.appendChild(document.createElement("br"));
        popup.appendChild(btnOK);
        popup.appendChild(btnCancel);
        overlay.appendChild(popup);
        document.body.appendChild(overlay);

        // tombol OK
        btnOK.addEventListener("click", function () {
            callback(input.value);
            document.body.removeChild(overlay);
        });

        // tombol Cancel
        btnCancel.addEventListener("click", function () {
            document.body.removeChild(overlay);
        });

        // klik luar popup → tutup
        overlay.addEventListener("click", function (e) {
            if (e.target === overlay) {
                document.body.removeChild(overlay);
            }
        });
    }

    // Fungsi bantu: cek kecerahan warna (light/dark)
    function isColorDark(hex) {
        const c = hex.substring(1);
        const rgb = parseInt(c, 16);
        const r = (rgb >> 16) & 0xff;
        const g = (rgb >> 8) & 0xff;
        const b = (rgb >> 0) & 0xff;
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness < 128;
    }

    // Tombol ubah warna teks manual
    changeTextBtn.addEventListener("click", function () {
        showColorPopup("Pick text color", color => {
            text.style.color = color;
            basketStat.style.color = color;
            heading.style.color = color;
        });
    });

    // Tombol ubah warna background (auto ubah warna teks juga)
    changeBgBtn.addEventListener("click", function () {
        showColorPopup("Pick background color", color => {
            body.style.backgroundColor = color;

            // otomatis ubah semua teks biar kontras
            if (isColorDark(color)) {
                text.style.color = "white";
                basketStat.style.color = "white";
                heading.style.color = "white";
            } else {
                text.style.color = "black";
                basketStat.style.color = "black";
                heading.style.color = "black";
            }
        });
    });

    updateBasketText();
};

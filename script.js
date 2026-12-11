
const produk = [
    {
        nama: "Oversize T-Shirt",
        harga: 85000,
        gambar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        nama: "Hoodie Premium",
        harga: 175000,
        gambar: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
    },
    {
        nama: "Casual Shirt",
        harga: 120000,
        gambar: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
    },
    {
        nama: "Jacket Streetwear",
        harga: 210000,
        gambar: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        nama: "Basic T-Shirt",
        harga: 65000,
        gambar: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
    },
    {
        nama: "Fashion Pants",
        harga: 145000,
        gambar: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600"
    }
];

let keranjang = [];

function tampilkanProduk() {
    const daftar = document.getElementById("daftarProduk");

    daftar.innerHTML = produk.map((item, index) => `
        <div class="card">
            <img src="${item.gambar}" alt="${item.nama}">
            <div class="card-content">
                <h3>${item.nama}</h3>
                <p class="harga">Rp ${item.harga.toLocaleString("id-ID")}</p>
                <button onclick="tambahKeranjang(${index})">
                    + Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join("");
}

function tambahKeranjang(index) {
    keranjang.push(produk[index]);
    updateKeranjang();
}

function updateKeranjang() {
    document.getElementById("jumlah").textContent = keranjang.length;

    const isi = document.getElementById("isiCart");

    isi.innerHTML = keranjang.map((item, index) => `
        <div class="cart-item">
            <span>${item.nama}<br>
            Rp ${item.harga.toLocaleString("id-ID")}</span>
            <button onclick="hapusItem(${index})">Hapus</button>
        </div>
    `).join("");

    const total = keranjang.reduce((sum, item) => sum + item.harga, 0);

    document.getElementById("total").textContent =
        total.toLocaleString("id-ID");
}

function hapusItem(index) {
    keranjang.splice(index, 1);
    updateKeranjang();
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
}

function checkout() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const nomorWA = "6281234567890";

    const daftar = keranjang.map(item =>
        `- ${item.nama}: Rp ${item.harga.toLocaleString("id-ID")}`
    ).join("%0A");

    const total = keranjang.reduce((sum, item) => sum + item.harga, 0);

    const pesan = `Halo, saya ingin memesan:%0A${daftar}%0ATotal: Rp ${total.toLocaleString("id-ID")}`;

    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, "_blank");
}

tampilkanProduk();

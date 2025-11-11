const kategoriSelect = document.getElementById("kategori");
const namaInput = document.getElementById("nama-brg");
const hargaInput = document.getElementById("harga-brg");
const jumlahInput = document.getElementById("jumlah-brg");
const jualInput = document.getElementById("jual");
const ttlJual = document.getElementById("ttl-jual");
const diskonInput = document.getElementById("diskon");
const pajakInput = document.getElementById("pajak");
const hargaTotal = document.getElementById("harga-total");

const popupNama = document.getElementById("popup-overlay");
const popupItems = document.getElementById("popup-items");
const popupJual = document.getElementById("popup-jual");
const okBtn = document.getElementById("okBtn");
const cancelBtn = document.getElementById("cancelBtn");
const okJual = document.getElementById("okJual");
const cancelJual = document.getElementById("cancelJual");

const barangData = {
  "PC": [
    { nama: "ASUS Laptop", harga: 8500000 },
    { nama: "Lenovo ThinkPad", harga: 9200000 },
    { nama: "HP Pavilion", harga: 7800000 }
  ],
  "AKS": [
    { nama: "Mouse Logitech", harga: 150000 },
    { nama: "Keyboard RGB", harga: 300000 },
    { nama: "Headset Gaming", harga: 450000 }
  ],
  "PRT": [
    { nama: "Canon IP2770", harga: 1000000 },
    { nama: "Epson L3110", harga: 2100000 },
  ]
};

// ✅ Klik input nama barang = buka popup
namaInput.addEventListener("click", () => {
  const kategori = kategoriSelect.value;
  if (!kategori) {
    alert("Silakan pilih kategori terlebih dahulu!");
    return;
  }

  popupItems.innerHTML = "";
  barangData[kategori].forEach((item, i) => {
    popupItems.innerHTML += `
      <label><input type="radio" name="pilihBarang" value="${i}">
      ${item.nama} - Rp ${item.harga.toLocaleString("id-ID")}</label><br>`;
  });

  popupNama.style.display = "flex";
});

// ✅ OK pilih barang
okBtn.addEventListener("click", () => {
  const kategori = kategoriSelect.value;
  const pilih = document.querySelector("input[name='pilihBarang']:checked");

  if (!pilih) {
    alert("Silakan pilih salah satu barang!");
    return;
  }

  let data = barangData[kategori][pilih.value];
  namaInput.value = data.nama;
  hargaInput.value = data.harga.toLocaleString("id-ID");

  popupNama.style.display = "none";
});

// ✅ Batal popup barang
cancelBtn.addEventListener("click", () => popupNama.style.display = "none");

// ✅ Klik jenis penjualan = buka popup
jualInput.addEventListener("click", () => {
  if (!jumlahInput.value || jumlahInput.value <= 0) {
    alert("Masukkan jumlah barang terlebih dahulu!");
    return;
  }

  popupJual.style.display = "flex";
});

// ✅ OK pilih jenis penjualan
okJual.addEventListener("click", () => {
  const pilihJual = document.querySelector("input[name='jenis']:checked");

  if (!pilihJual) {
    alert("Silakan pilih jenis penjualan!");
    return;
  }

  jualInput.value = pilihJual.value;
  hitungTransaksi();
  popupJual.style.display = "none";
});

// ✅ Batal popup jual
cancelJual.addEventListener("click", () => popupJual.style.display = "none");


// === 🧮 PERHITUNGAN LENGKAP ===
function hitungTransaksi() {
  const kategori = kategoriSelect.value;
  let harga = parseInt(hargaInput.value.replace(/\./g, "")) || 0;
  let jumlah = Number(jumlahInput.value) || 0;

  let total = harga * jumlah;
  ttlJual.value = total.toLocaleString("id-ID");

  let pajak = kategori === "PC" ? total * 0.15 :
              kategori === "AKS" ? total * 0.10 :
              total * 0.12; // ✅ PRINTER
  pajakInput.value = pajak.toLocaleString("id-ID");

  let diskon = jualInput.value === "Tunai"
              ? (kategori === "PRT" ? total * 0.12 : total * 0.10)
              : 0;

  diskonInput.value = diskon.toLocaleString("id-ID");

  hargaTotal.value = (total + pajak - diskon).toLocaleString("id-ID");
}

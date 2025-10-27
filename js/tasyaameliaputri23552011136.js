js = document.getElementById("TasyaAmeliaPutri_23552011136").addEventListener("submit", function (e) {
  e.preventDefault();

  // Ambil nilai input
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const nim = document.getElementById("nim").value.trim();
  const telepon = document.getElementById("telepon").value.trim();
  const universitas = document.getElementById("universitas").value;
  const prodi = document.getElementById("prodi").value;
  const setuju = document.getElementById("setuju").checked;

  // Reset pesan error dan class input-error
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
  document.querySelectorAll("input, select").forEach((el) => el.classList.remove("input-error"));

  let valid = true;

  // Fungsi untuk menampilkan error
  function showError(elementId, message) {
    document.getElementById('error-${elementId}').textContent = message;
    // Tambahkan border merah ke input/select
    document.getElementById(elementId).classList.add("input-error");
    valid = false;
  }

  // Validasi Nama
  if (nama === "") {
    showError("nama", "Nama lengkap harus diisi");
  }

  // Validasi Email
  if (email === "") {
    showError("email", "Email harus diisi");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    // Catatan: Pesan error di gambar hanya muncul jika email kosong,
    // tapi secara praktik, validasi format ini penting.
    // Jika ingin 100% seperti gambar, blok ini bisa dihapus, tapi disarankan tetap ada.
    showError("email", "Format email harus sesuai");
  }

  // Validasi NIM (harus angka)
  if (nim === "") {
    showError("nim", "Input harus berupa angka, bukan huruf atau simbol");
  } else if (isNaN(nim)) {
    // Cek apakah NIM hanya berisi angka
    showError("nim", "Input harus berupa angka, bukan huruf atau simbol");
  }

  // Validasi Telepon (harus angka)
  if (telepon === "") {
    showError("telepon", "Input harus berupa angka, bukan huruf atau simbol");
  } else if (isNaN(telepon)) {
    // Cek apakah Telepon hanya berisi angka
    showError("telepon", "Input harus berupa angka, bukan huruf atau simbol");
  }

  // Validasi Universitas
  if (universitas === "") {
    showError("universitas", "Universitas harus dipilih");
  }

  // Validasi Prodi
  if (prodi === "") {
    showError("prodi", "Program studi harus dipilih");
  }

  // Validasi Checkbox
  if (!setuju) {
    showError("setuju", "Harap setujui syarat dan ketentuan.");
  }

  // Jika semua valid
  if (valid) {
    alert("Pendaftaran berhasil!");
    document.getElementById("TasyaAmeliaPutri_23552011136").reset();
    // Pastikan border merah hilang setelah reset
    document.querySelectorAll("input, select").forEach((el) => el.classList.remove("input-error"));
  }
});
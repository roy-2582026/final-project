const regForm = document.getElementById("registration-form");

const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const nimInput = document.getElementById("nim");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

function setError(inputEl, errorId, message) {
  const errorEl = document.getElementById(errorId);
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");

  inputEl.classList.remove("border-slate-300", "focus:ring-blue-500", "border-green-500");
  inputEl.classList.add("border-red-500", "focus:ring-red-400");
}

function setValid(inputEl, errorId) {
  const errorEl = document.getElementById(errorId);
  errorEl.textContent = "";
  errorEl.classList.add("hidden");

  inputEl.classList.remove("border-red-500", "focus:ring-red-400", "border-slate-300");
  inputEl.classList.add("border-green-500", "focus:ring-blue-500");
}

function resetBorder(inputEl) {
  inputEl.classList.remove("border-red-500", "focus:ring-red-400", "border-green-500");
  inputEl.classList.add("border-slate-300", "focus:ring-blue-500");
}

function validasiNama(inputEl, errorId, label) {
  const val = inputEl.value.trim();
  if (val === "") {
    setError(inputEl, errorId, label + " wajib diisi.");
    return false;
  }
  if (val.length > 40) {
    setError(inputEl, errorId, label + " maksimal 40 karakter.");
    return false;
  }
  setValid(inputEl, errorId);
  return true;
}

function validasiAngka(inputEl, errorId, label, maxDigit) {
  const val = inputEl.value.trim();
  if (val === "") {
    setError(inputEl, errorId, label + " wajib diisi.");
    return false;
  }
  if (!/^\d+$/.test(val)) {
    setError(inputEl, errorId, label + " hanya boleh berisi angka.");
    return false;
  }
  if (val.length > maxDigit) {
    setError(inputEl, errorId, label + " maksimal " + maxDigit + " digit.");
    return false;
  }
  setValid(inputEl, errorId);
  return true;
}

function validasiEmail() {
  const val = emailInput.value.trim();
  // Bagian lokal boleh huruf, angka, dan titik (tidak diawali/diakhiri titik atau titik ganda), domain wajib @unai.edu
  const emailRegex = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@unai\.edu$/;

  if (val === "") {
    setError(emailInput, "error-email", "Email wajib diisi.");
    return false;
  }
  if (!emailRegex.test(val)) {
    setError(emailInput, "error-email", "Gunakan format email valid dengan domain @unai.edu (hanya huruf, angka, dan titik sebelum @).");
    return false;
  }
  setValid(emailInput, "error-email");
  return true;
}

function validasiPassword() {
  const val = passwordInput.value;

  if (val === "") {
    setError(passwordInput, "error-password", "Kata sandi wajib diisi.");
    return false;
  }
  if (val.length < 8 || val.length > 16) {
    setError(passwordInput, "error-password", "Kata sandi harus terdiri dari 8 sampai 16 karakter.");
    return false;
  }
  if (!/^[A-Za-z0-9]+$/.test(val)) {
    setError(passwordInput, "error-password", "Kata sandi tidak boleh mengandung simbol atau spasi.");
    return false;
  }
  if (!/[A-Z]/.test(val)) {
    setError(passwordInput, "error-password", "Kata sandi harus mengandung minimal satu huruf kapital.");
    return false;
  }
  if (!/[a-z]/.test(val)) {
    setError(passwordInput, "error-password", "Kata sandi harus mengandung minimal satu huruf kecil.");
    return false;
  }
  if (!/[0-9]/.test(val)) {
    setError(passwordInput, "error-password", "Kata sandi harus mengandung minimal satu angka.");
    return false;
  }

  setValid(passwordInput, "error-password");
  return true;
}

regForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const okFirstName = validasiNama(firstNameInput, "error-firstName", "Nama depan");
  const okLastName = validasiNama(lastNameInput, "error-lastName", "Nama belakang");
  const okNim = validasiAngka(nimInput, "error-nim", "NIM", 7);
  const okPhone = validasiAngka(phoneInput, "error-phone", "Nomor telepon", 15);
  const okEmail = validasiEmail();
  const okPassword = validasiPassword();

  if (okFirstName && okLastName && okNim && okPhone && okEmail && okPassword) {
    alert("Registration Successful");
    regForm.reset();

    // Kembalikan border ke warna normal setelah reset
    const semuaInput = [firstNameInput, lastNameInput, nimInput, phoneInput, emailInput, passwordInput];
    for (let i = 0; i < semuaInput.length; i++) {
      resetBorder(semuaInput[i]);
    }
  }
});
function hitung(operator) {
  let input1 = document.getElementById("angka1").value.trim();
  let input2 = document.getElementById("angka2").value.trim();

  let error1 = document.getElementById("error1");
  let error2 = document.getElementById("error2");

  // reset pesan error
  error1.textContent = "";
  error2.textContent = "";

  // cek validasi angka
  if (isNaN(input1) || input1 === "") {
    error1.textContent = "Harap masukkan angka yang valid!";
    document.getElementById("hasil").innerText = "Error";
    return;
  }
  if (isNaN(input2) || input2 === "") {
    error2.textContent = "Harap masukkan angka yang valid!";
    document.getElementById("hasil").innerText = "Error";
    return;
  }

  let a = parseFloat(input1);
  let b = parseFloat(input2);
  let hasil = 0;

  // cek pembagian dengan nol
  if (operator === '/' && b === 0) {
    error2.textContent = "Angka tidak boleh dibagi dengan 0!";
    document.getElementById("hasil").innerText = "Error";
    return;
  }

  if (operator === '+') hasil = a + b;
  else if (operator === '-') hasil = a - b;
  else if (operator === '*') hasil = a * b;
  else if (operator === '/') hasil = a / b;

  document.getElementById("hasil").innerText = hasil;
}

const button = document.getElementById("actionBtn");
const statusText = document.getElementById("status");

let clicked = false;

button.addEventListener("click", function () {
  if (!clicked) {
    statusText.textContent = "Status: Website sedang dikembangkan 🚧";
    button.textContent = "Sudah paham 👍";
    clicked = true;
  } else {
    statusText.textContent = "Status: Belum diklik";
    button.textContent = "Lihat Progress";
    clicked = false;
  }
});

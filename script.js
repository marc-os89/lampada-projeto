const lampada = document.getElementById("lampada");
const botao = document.getElementById("interruptor");

let ligada = false;

botao.addEventListener("click", () => {
  if (ligada) {
    lampada.src = "img/lampoff.jpg";
    lampada.alt = "Lâmpada desligada";
    lampada.classList.remove("ligada");
    document.querySelector(".container").classList.remove("luz-acesa");
    ligada = false;
  } else {
    lampada.src = "img/lampon.jpg";
    lampada.alt = "Lâmpada ligada";
    lampada.classList.add("ligada");
    document.querySelector(".container").classList.add("luz-acesa");
    ligada = true;
  }
});

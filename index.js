let contador = 0;

let numero = document.getElementById("numero");
let botonSumar = document.getElementById("sumar");
let botonRestar = document.getElementById("restar");
let botonResetear = document.getElementById("resetear");

function actualizar() {
  numero.textContent = contador;

  if (contador > 0) {
    numero.style.color = "green";
  } else if (contador < 0) {
    numero.style.color = "red";
  } else {
    numero.style.color = "black";
  }
}

botonSumar.addEventListener("click", function() {
  contador = contador + 1;
  actualizar();
});

botonRestar.addEventListener("click", function() {
  contador = contador - 1;
  actualizar();
});

botonResetear.addEventListener("click", function() {
  contador = 0;
  actualizar();
});
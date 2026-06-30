const contador = document.getElementById("contador");
const totalPrecio = document.getElementById("total-precio");

const botonesMas = document.querySelectorAll(".mas");
const botonesMenos = document.querySelectorAll(".menos");

let cantidadTotal = 0;
let precioTotal = 0;

function actualizarHeader() {
    contador.textContent = cantidadTotal;
    totalPrecio.textContent = precioTotal.toLocaleString("es-AR");
}

botonesMas.forEach((boton) => {

    boton.addEventListener("click", () => {

        const card = boton.closest(".card");

        const precio = Number(card.dataset.precio);

        const cantidadSpan = card.querySelector(".cantidad");

        let cantidad = Number(cantidadSpan.textContent);

        cantidad++;
        cantidadSpan.textContent = cantidad;

        cantidadTotal++;
        precioTotal += precio;

        actualizarHeader();

    });

});

botonesMenos.forEach((boton) => {

    boton.addEventListener("click", () => {

        const card = boton.closest(".card");

        const precio = Number(card.dataset.precio);

        const cantidadSpan = card.querySelector(".cantidad");

        let cantidad = Number(cantidadSpan.textContent);

        if (cantidad > 0) {

            cantidad--;
            cantidadSpan.textContent = cantidad;

            cantidadTotal--;
            precioTotal -= precio;

            actualizarHeader();
        }

    });

});

actualizarHeader();
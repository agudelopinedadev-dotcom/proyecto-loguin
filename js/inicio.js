const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");

const formAprendiz = document.querySelector("#formAprendiz");
const errorFormulario = document.querySelector("#errorFormulario");
const sinRegistros = document.querySelector("#sinRegistros");
const listaRegistros = document.querySelector("#listaRegistros");

const usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);

if (!usuario) {
    window.location.href = "../index.html";

} else {
    bienvenida.textContent = usuario.nombre;

}

cerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "../index.html";

});

const campos = [
    { nombre: "nombres", etiqueta: "Nombres" },
    { nombre: "apellidos", etiqueta: "Apellidos" },
    { nombre: "tipoDocumento", etiqueta: "Tipo de documento" },
    { nombre: "numeroDocumento", etiqueta: "Número de documento" },
    { nombre: "fechaNacimiento", etiqueta: "Fecha de nacimiento" },
    { nombre: "genero", etiqueta: "Género" },
    { nombre: "tipoSangre", etiqueta: "Tipo de sangre" },
    { nombre: "correo", etiqueta: "Correo electrónico" },
    { nombre: "telefono", etiqueta: "Teléfono" },
    { nombre: "direccion", etiqueta: "Dirección" },
    { nombre: "ciudad", etiqueta: "Ciudad" },
    { nombre: "programa", etiqueta: "Programa de formación" },
    { nombre: "ficha", etiqueta: "Número de ficha" },
    { nombre: "jornada", etiqueta: "Jornada" },
    { nombre: "contactoEmergencia", etiqueta: "Contacto de emergencia" },
    { nombre: "telefonoEmergencia", etiqueta: "Teléfono de emergencia" }
];

function obtenerRegistros() {
    return JSON.parse(localStorage.getItem("registrosAprendices")) || [];
}

function mostrarRegistros() {

    const registros = obtenerRegistros();

    listaRegistros.textContent = "";

    if (registros.length === 0) {
        sinRegistros.textContent =
            "Todavía no hay registros. Llena el formulario y presiona \"Guardar registro\" para verlo aquí.";
        return;
    }

    sinRegistros.textContent = "";

    registros.forEach(function (registro, indice) {

        const articulo = document.createElement("article");

        const titulo = document.createElement("h3");
        titulo.textContent =
            "Registro " + (indice + 1) + ": " + registro.nombres + " " + registro.apellidos;
        articulo.appendChild(titulo);

        const lista = document.createElement("ul");

        campos.forEach(function (campo) {
            const item = document.createElement("li");
            item.textContent = campo.etiqueta + ": " + registro[campo.nombre];
            lista.appendChild(item);
        });

        articulo.appendChild(lista);
        listaRegistros.appendChild(articulo);
    });
}

formAprendiz.addEventListener("submit", function (event) {

    event.preventDefault();

    const datos = new FormData(formAprendiz);

    const registro = {};
    const camposVacios = [];

    campos.forEach(function (campo) {

        const valor = datos.get(campo.nombre);

        registro[campo.nombre] = valor === null ? "" : valor.trim();

        if (registro[campo.nombre] === "") {
            camposVacios.push(campo.etiqueta);
        }
    });

    if (camposVacios.length > 0) {
        errorFormulario.textContent =
            "Faltan campos por llenar: " + camposVacios.join(", ") + ".";
        return;
    }

    errorFormulario.textContent = "";

    const registros = obtenerRegistros();
    registros.push(registro);
    localStorage.setItem("registrosAprendices", JSON.stringify(registros));

    alert("Registro guardado");

    formAprendiz.reset();

    mostrarRegistros();

});

mostrarRegistros();

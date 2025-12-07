var campoArchivo = document.getElementById("archivo");
var textoSeleccionado = document.getElementById("texto-archivo");
var cajaBusqueda = document.getElementById("buscar");
var tablaArchivos = document.getElementById("tablaArchivos");
if (campoArchivo) {
    campoArchivo.addEventListener("change", function () {
        if (campoArchivo.files.length > 0) {
            textoSeleccionado.textContent = campoArchivo.files[0].name;
        } else {
            textoSeleccionado.textContent = "Seleccionar archivo";
        }
    });
}
if (cajaBusqueda && tablaArchivos) {
    cajaBusqueda.addEventListener("keyup", function () {
        var palabraBuscar = cajaBusqueda.value.toLowerCase();
        var todasLasFilas = tablaArchivos.getElementsByTagName("tr");
        for (var contador = 1; contador < todasLasFilas.length; contador++) {
            var columnaNombre = todasLasFilas[contador].getElementsByClassName("nombre")[0];
            if (columnaNombre) {
                var textoColumna = columnaNombre.textContent.toLowerCase();
                if (textoColumna.indexOf(palabraBuscar) > -1) {
                    todasLasFilas[contador].style.display = "";
                } else {
                    todasLasFilas[contador].style.display = "none";
                }
            }
        }
    });
}

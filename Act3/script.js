function actualizarPrecio() {
    const selectProducto = document.getElementById('producto');
    const precioInput = document.getElementById('precio');

    const precio = selectProducto.options[selectProducto.selectedIndex].getAttribute('data-precio');
    if (precio) {
        precioInput.value = precio;
    }else {
        precioInput.value = '';
    }
    calcularTotal();
}

function calcularTotal() {
    const selectProducto = document.getElementById('producto');
    const cantidadInput = document.getElementById('cantidad');
    
    const precio = parseFloat(selectProducto.options[selectProducto.selectedIndex].getAttribute('data-precio'));
    const cantidad = parseInt(cantidadInput.value);
    const total = cantidad * precio;
    
    if (!isNaN(total)) {
        document.getElementById('total').value = total.toFixed(2);
    } else {
        document.getElementById('total').value = '';
    }
}

function crearTabla() {
    if (document.querySelector("table")) {
        return;
    }
    
    let tabla = document.createElement("table");
    let encabezado = document.createElement("thead");
    let cuerpo = document.createElement("tbody");

    let filaEncabezado = document.createElement("tr");
    
    let thProducto = document.createElement("th");
    thProducto.innerText = "Producto";
    
    let thCantidad = document.createElement("th");
    thCantidad.innerText = "Cantidad";
    
    let thPrecio = document.createElement("th");
    thPrecio.innerText = "Precio";
    
    let thTotal = document.createElement("th");
    thTotal.innerText = "Total";
    
    let thAcciones = document.createElement("th");
    thAcciones.innerText = "Acciones";

    filaEncabezado.appendChild(thProducto);
    filaEncabezado.appendChild(thCantidad);
    filaEncabezado.appendChild(thPrecio);
    filaEncabezado.appendChild(thTotal);
    filaEncabezado.appendChild(thAcciones);
    
    encabezado.appendChild(filaEncabezado);
    tabla.appendChild(encabezado);
    tabla.appendChild(cuerpo);
    
    document.getElementById("body").appendChild(tabla);
    
    crearSeccionTotales();
}

function crearSeccionTotales() {
    if (document.querySelector(".totales")) {
        return;
    }
    
    let seccionTotales = document.createElement("div");
    seccionTotales.className = "totales";
    
    let subtotalDiv = document.createElement("div");
    subtotalDiv.innerHTML = "Subtotal: $<span id='subtotal'>0.00</span>";
    
    let ivaDiv = document.createElement("div");
    ivaDiv.innerHTML = "IVA (16%): $<span id='iva'>0.00</span>";
    
    let totalDiv = document.createElement("div");
    totalDiv.className = "total-final";
    totalDiv.innerHTML = "Total Final: $<span id='total-final'>0.00</span>";
    
    seccionTotales.appendChild(subtotalDiv);
    seccionTotales.appendChild(ivaDiv);
    seccionTotales.appendChild(totalDiv);
    
    document.getElementById("body").appendChild(seccionTotales);
}

function calcularTotalesGenerales() {
    let filas = document.querySelectorAll("tbody tr");
    let subtotal = 0;
    
    for (let i = 0; i < filas.length; i++) {
        let fila = filas[i];
        let totalCelda = fila.querySelector('td:nth-child(4)');
        if (totalCelda) {
            let valor = parseFloat(totalCelda.getAttribute('data-total'));
            if (!isNaN(valor)) {
                subtotal += valor;
            }
        }
    }
    
    let iva = subtotal * 0.16;
    let totalFinal = subtotal + iva;
    
    if (document.getElementById("subtotal")) {
        document.getElementById("subtotal").innerText = subtotal.toFixed(2);
        document.getElementById("iva").innerText = iva.toFixed(2);
        document.getElementById("total-final").innerText = totalFinal.toFixed(2);
    }
}

function agregarProducto() {
    const selectProducto = document.getElementById('producto');
    const cantidadInput = document.getElementById('cantidad');
    const precioInput = document.getElementById('precio');
    const totalInput = document.getElementById('total');

    if (selectProducto.selectedIndex === 0) {
        alert("Selecciona un producto");
        return;
    }

    const producto = selectProducto.options[selectProducto.selectedIndex].text;
    const cantidad = cantidadInput.value;
    const precio = precioInput.value;
    const total = totalInput.value;

    if (producto && cantidad && precio && total) {
        if (!document.querySelector("tbody")) {
            crearTabla();
        }
        
        let cuerpo = document.querySelector("tbody");
        let fila = document.createElement("tr");

        let tdProducto = document.createElement("td");
        tdProducto.innerText = producto;
        
        let tdCantidad = document.createElement("td");
        tdCantidad.innerText = cantidad;
        
        let tdPrecio = document.createElement("td");
        tdPrecio.innerText = precio;
        
        let tdTotal = document.createElement("td");
        tdTotal.innerText = total;
        tdTotal.setAttribute('data-total', total);

        let tdAcciones = document.createElement("td");

        let btnModificar = document.createElement("button");
        btnModificar.innerText = "Modificar";
        btnModificar.className = "btn-modificar";
        btnModificar.onclick = function() {
            selectProducto.value = selectProducto.options[selectProducto.selectedIndex].value;
            cantidadInput.value = cantidad;
            fila.remove();
            calcularTotalesGenerales();
        };

        let btnEliminar = document.createElement("button");
        btnEliminar.innerText = "Eliminar";
        btnEliminar.className = "btn-eliminar";
        btnEliminar.onclick = function() {
            fila.remove();
            calcularTotalesGenerales();
        };

        tdAcciones.appendChild(btnModificar);
        tdAcciones.appendChild(btnEliminar);

        fila.appendChild(tdProducto);
        fila.appendChild(tdCantidad);
        fila.appendChild(tdPrecio);
        fila.appendChild(tdTotal);
        fila.appendChild(tdAcciones);
        
        cuerpo.appendChild(fila);

        selectProducto.selectedIndex = 0;
        cantidadInput.value = 1;
        precioInput.value = '';
        totalInput.value = '';
        
        calcularTotalesGenerales();
    }
}
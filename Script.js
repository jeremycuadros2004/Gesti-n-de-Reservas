let reservas = [];      // Arreglo para almacenar reservas
let editIndex = null;   // Índice para edición

const form = document.getElementById("reservaForm");
const tabla = document.getElementById("tablaReservas");

// ------------------------- VALIDACIONES -------------------------
function validarMatricula(matricula) {
    const regex = /^[a-zA-Z0-9]{8}$/;
    return regex.test(matricula);
}

function validarFecha(fecha) {
    const hoy = new Date().toISOString().split("T")[0];
    return fecha >= hoy;
}

// ------------------------- CRUD -------------------------

// Mostrar datos en la tabla
function renderTabla() {
    tabla.innerHTML = "";
    reservas.forEach((reserva, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${reserva.nombre}</td>
                <td>${reserva.matricula}</td>
                <td>${reserva.actividad}</td>
                <td>${reserva.fecha}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editar(${index})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminar(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

// Crear o actualizar reserva
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const matricula = document.getElementById("matricula").value.trim();
    const actividad = document.getElementById("actividad").value;
    const fecha = document.getElementById("fecha").value;

    // Validaciones
    if (!nombre || !matricula || !actividad || !fecha) {
        alert("Todos los campos son obligatorios.");
        return;
    }
    if (!validarMatricula(matricula)) {
        alert("El código de matrícula debe tener 8 caracteres alfanuméricos.");
        return;
    }
    if (!validarFecha(fecha)) {
        alert("La fecha debe ser actual o futura.");
        return;
    }

    const nuevaReserva = { nombre, matricula, actividad, fecha };

    if (editIndex === null) {
        reservas.push(nuevaReserva); // CREATE
    } else {
        reservas[editIndex] = nuevaReserva; // UPDATE
        editIndex = null;
    }

    renderTabla();
    form.reset();
});

// Editar
function editar(index) {
    const r = reservas[index];
    document.getElementById("nombre").value = r.nombre;
    document.getElementById("matricula").value = r.matricula;
    document.getElementById("actividad").value = r.actividad;
    document.getElementById("fecha").value = r.fecha;
    editIndex = index;
}

// Eliminar
function eliminar(index) {
    if (confirm("¿Seguro que deseas eliminar esta reserva?")) {
        reservas.splice(index, 1); // DELETE
        renderTabla();
    }
}

const notas = [];
const notaMinimaAprobacion = 60;

document.getElementById("btnAgregar").addEventListener("click", function() {

    const nombre = document.getElementById("nombre").value.trim();
    const nota = parseFloat(document.getElementById("nota").value);

    if (nombre === "" || isNaN(nota)) {
        alert("Completa los campos correctamente");
        return;
    }

    if (nota < 0 || nota > 100) {
        alert("La nota debe estar entre 0 y 100");
        return;
    }

    notas.push(nota);

    agregarATabla(nombre, nota);
    actualizarEstadisticas();

    document.getElementById("nombre").value = "";
    document.getElementById("nota").value = "";
});

function agregarATabla(nombre, nota) {

    const tabla = document.querySelector("#tabla tbody");
    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${nota}</td>
    `;

    tabla.appendChild(fila);
}

function actualizarEstadisticas() {

    const totalEstudiantes = notas.length;

    const suma = notas.reduce((acc, n) => acc + n, 0);
    const promedio = (suma / totalEstudiantes).toFixed(2);

    const mejorNota = Math.max(...notas);

    const aprobados = notas.filter(n => n >= notaMinimaAprobacion).length;
    const reprobados = notas.filter(n => n < notaMinimaAprobacion).length;

    const porcentajeAprobacion = ((aprobados / totalEstudiantes) * 100).toFixed(2);

    document.getElementById("promedio").textContent = promedio;
    document.getElementById("aprobados").textContent = aprobados;
    document.getElementById("reprobados").textContent = reprobados;
    document.getElementById("mejor").textContent = mejorNota;
    document.getElementById("porcentaje").textContent = porcentajeAprobacion + "%";
}
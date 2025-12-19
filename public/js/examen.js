let tareas = [
  { titulo: "Estudiar Usabilidad",
    estado: true },
  { titulo: "Repeticiones WEB", 
    estado: false },
  { titulo: "Estudiar Logica Programacion", 
    estado: true },
    { titulo: "Estudiar Usabilidad",
    estado: true },
  { titulo: "Repeticiones WEB", 
    estado: false },
  { titulo: "Estudiar Logica Programacion", 
    estado: true }
];

function mostrarTareas() {
  var tbody = document.getElementById("tbody_tareas");
  tbody.innerHTML = "";

  tareas.forEach((tarea, index) => {
    var fila = document.createElement("tr");

    var colNumeroTarea = document.createElement("td");
    colNumeroTarea.textContent = index + 1;

    var colTitulo = document.createElement("td");
    colTitulo.textContent = tarea.titulo;

    var colEstado = document.createElement("td");
    colEstado.textContent = tarea.estado ? "Completada" : "Pendiente";

    fila.appendChild(colNumeroTarea);
    fila.appendChild(colTitulo);
    fila.appendChild(colEstado);

    tbody.appendChild(fila);

   

  });
}

function contarPendientes() {
  let contador = 0;
  tareas.forEach(t => {
    if (!t.estado) contador++;
  });
  return contador;
}

function contarCompletadas() {
  let contador = 0;
  tareas.forEach(t => {
    if (t.estado) contador++;
  });
  return contador;
}

mostrarTareas();

var btnContar = document.getElementById("btn_contar");
var resumen = document.getElementById("resumen_tareas");

btnContar.addEventListener("click", () => {
  var completadas = contarPendientes();
  var pendientes = contarCompletadas();
  resumen.textContent = `Tareas completadas: ${completadas}, Tareas pendientes: ${pendientes}`;
});

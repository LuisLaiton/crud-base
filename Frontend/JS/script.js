const API_URL = "http://localhost:3000/api/usuarios";

const form = document.getElementById("userForm");
const tabla = document.getElementById("tablaUsuarios");
const idInput = document.getElementById("userId");
const nombreInput = document.getElementById("nombre");
const correoInput = document.getElementById("correo");
const telefonoInput = document.getElementById("telefono");

async function obtenerUsuarios() {
    const res = await fetch(API_URL);

    const data = await res.json();

    tabla.innerHTML = data.map(u => `
    <tr>
      <td>${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.correo}</td>
      <td>${u.telefono}</td>
      <td>

        <!-- Botón para editar usuario -->
        <button onclick="editarUsuario(${u.id}, '${u.nombre}', '${u.correo}', '${u.telefono}')">
          Editar
        </button>

        <!-- Botón para eliminar usuario -->
        <button onclick="eliminarUsuario(${u.id})">
          Eliminar
        </button>

      </td>
    </tr>
  `).join('');
};

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const usuario = {
        nombre: nombreInput.value,
        correo: correoInput.value,
        telefono: telefonoInput.value
    };
    console.log(usuario);

    if (idInput.value) {
        await fetch(`${API_URL}/${idInput.value}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(usuario)
        });
    } else {
        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(usuario)
        });
    }

    form.reset();

    idInput.value = "";

    obtenerUsuarios();
});

function editarUsuario(id, nombre, correo, telefono) {

    idInput.value = id;
    nombreInput.value = nombre;
    correoInput.value = correo;
    telefonoInput.value = telefono;
};

async function eliminarUsuario(id) {

    if (confirm("¿Deseas eliminar este usuario?")) {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        obtenerUsuarios();
    }
};

obtenerUsuarios();
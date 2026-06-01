let usuarioActual = null;

document.getElementById("goRegistro").onclick = () => {
  document.getElementById("login").style.display = "none";
  document.getElementById("registro").style.display = "block";
};

document.getElementById("goLogin").onclick = () => {
  document.getElementById("registro").style.display = "none";
  document.getElementById("login").style.display = "block";
};
//cargar carreras
async function cargarCarreras() {

  const { data, error } = await supabase.from("carrera").select("*");

  if (error) {
    console.log("Error carreras:", error);
    return;
  }

  const select = document.getElementById("regCarrera");
  select.innerHTML = `<option value="">Seleccionar carrera</option>`;

  data.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id_carrera;
    opt.textContent = c.nombre;
    select.appendChild(opt);
  });
}

cargarCarreras();

// registro
document.getElementById("btnRegistrar").onclick = async () => {
 const id_registro = document.getElementById("regRegistro").value.trim();
  const nombre = document.getElementById("regNombre").value.trim();
  const apellido = document.getElementById("regApellido").value.trim();
   const ci = document.getElementById("regCI").value.trim();
  const fecha = document.getElementById("regFechaNacimiento").value;
  const genero = document.getElementById("regGenero").value;
  const carrera = document.getElementById("regCarrera").value;
  const semestre = document.getElementById("regSemestre").value;
  const password = document.getElementById("regPassword").value;

  if (!ci || !nombre || !apellido || !password) {
    alert("Completa los campos obligatorios");
    return;
  }

  // persona
  const { error: err1 } = await supabase
    .from("persona")
    .insert([{
      id_ci: ci,
      nombre,
      apellido,
      fecha_nacimiento: fecha,
      genero
    }]);

  if (err1) {
    console.log(err1);
    alert("Error en persona");
    return;
  }
  // =estudiante
  const { data, error: err2 } = await supabase
    .from("estudiante")
    .insert([{
      id_registro: id_registro,
      id_persona: ci,
      id_carrera: carrera,
      semestre,
      estado: "activo",
      password
    }])
    .select()
    .single();

  if (err2) {
    console.log(err2);
    alert("el registro ya existe");
    return;
  }
const gif = document.getElementById("gifRegistroExito");
gif.style.display = "flex";

setTimeout(() => {
  gif.style.display = "none";
  document.getElementById("registro").style.display = "none";
  document.getElementById("login").style.display = "block";

  document.querySelectorAll("#registro input").forEach(i => i.value = "");
}, 2500); 
}

document.getElementById("btnLogin").onclick = async () => {

  const id_registro = document.getElementById("loginCI").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const { data, error } = await supabase
    .from("estudiante")
    .select("*")
    .eq("id_registro", id_registro)
    .eq("password", password);

  if (error) {
    console.log(error);
    alert("Error de conexión");
    return;
  }
  if (!data || data.length === 0) {
    alert("Login incorrecto");
    return;
  }

  usuarioActual = data[0];
  document.getElementById("sistema").style.display = "none";
  const gif = document.getElementById("transitionGif");
  const img = gif.querySelector("img");

  img.src = "imagenes/1.gif";
  gif.style.display = "flex";
  setTimeout(() => {
    gif.style.display = "none";
     document.getElementById("login").style.display = "none";
    document.getElementById("sistema").style.display = "flex";
    cargarPerfil();
    mostrarSeccion("inicio");

  }, 2000);
  
};

// perfil
async function cargarPerfil() {

  if (!usuarioActual) return;

  const { data } = await supabase
    .from("persona")
    .select("*")
    .eq("id_ci", usuarioActual.id_persona)
    .single();

  if (!data) return;

  document.getElementById("p_ci").textContent = data.id_ci;
  document.getElementById("p_nombre").textContent = data.nombre;
  document.getElementById("p_apellido").textContent = data.apellido;
  document.getElementById("p_fecha").textContent = data.fecha_nacimiento;
  document.getElementById("p_genero").textContent = data.genero;

  document.getElementById("p_registro").textContent = usuarioActual.id_registro;
  document.getElementById("p_semestre").textContent = usuarioActual.semestre;
  document.getElementById("p_estado").textContent = usuarioActual.estado;

  document.getElementById("perfilTelefono").value = data.telefono || "";
  document.getElementById("perfilCorreo").value = data.correo || "";

const { data: carrera } = await supabase
  .from("carrera")
  .select("nombre")
  .eq("id_carrera", usuarioActual.id_carrera)
  .single();

if (carrera) {
  document.getElementById("p_carrera").textContent = carrera.nombre;
} 
}
document.getElementById("btnGuardarPerfil").onclick = async () => {

  await supabase
    .from("persona")
    .update({
      nombre: document.getElementById("perfilNombre").value,
      apellido: document.getElementById("perfilApellido").value,
      telefono: document.getElementById("perfilTelefono").value,
      correo: document.getElementById("perfilCorreo").value
    })
    .eq("id_ci", usuarioActual.id_persona);

  alert("Perfil actualizado");
};


window.mostrarSeccion = (id) => {

  document.querySelectorAll("#sistema main section")
    .forEach(s => s.style.display = "none");

  document.getElementById(id).style.display = "block";
};
window.cerrarSesion = () => {

  const gif = document.getElementById("transitionGif");
  const img = gif.querySelector("img");
  img.src = "imagenes/fin.gif";
  gif.style.display = "flex";

  setTimeout(() => {
    usuarioActual = null;
    gif.style.display = "none";
    img.src = "imagenes/1.gif"; 
    document.getElementById("sistema").style.display = "none";
    document.getElementById("login").style.display = "block";
  }, 2000);
};

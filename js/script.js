let usuarioActual = "roberto";
let vistaActual = "todas";
let editIndex = null;

let listaPublicaciones = [
    {
        nombre: "Central de Abastos",
        tipo: "Frutas",
        cantidad: 120,
        ubicacion: "León",
        imagen: "https://images.unsplash.com/photo-1542838132-92c53300491e",
        usuario: "roberto",
        comentarios: [],
        rating: []
    },
    {
        nombre: "Mercado Hidalgo",
        tipo: "Verduras",
        cantidad: 80,
        ubicacion: "Guanajuato",
        imagen: "https://images.unsplash.com/photo-1518843875459-f738682238a6",
        usuario: "otro",
        comentarios: [],
        rating: []
    }
];

// CAMBIAR USUARIO
function cambiarUsuario(){
    let nuevo = prompt("Ingresa tu nombre:");
    if(!nuevo) return;

    usuarioActual = nuevo;
    document.getElementById("nombreUsuario").innerText = nuevo;
    mostrarPublicaciones();
}

// CAMBIAR VISTA + HERO
function mostrarVista(v){
    vistaActual = v;

    document.getElementById("tituloSeccion").innerText =
        v==="mias"?"Mis publicaciones":"Todas las publicaciones";

    let hero = document.getElementById("hero");
    hero.style.display = v==="mias" ? "none" : "block";

    mostrarPublicaciones();
}

// FILTRO
function filtrar(pub){
    let texto = document.getElementById("busqueda").value.toLowerCase();
    let tipo = document.getElementById("filtroTipo").value;

    return (
        (!texto || 
            pub.nombre.toLowerCase().includes(texto) ||
            pub.ubicacion.toLowerCase().includes(texto) ||
            pub.tipo.toLowerCase().includes(texto)
        ) &&
        (!tipo || pub.tipo === tipo)
    );
}

// MOSTRAR
function mostrarPublicaciones(){

    let cont = document.getElementById("publicaciones");
    cont.innerHTML = "";

    let pubs = listaPublicaciones.filter(p=>{
        return (vistaActual==="todas" || p.usuario===usuarioActual) && filtrar(p);
    });

    pubs.forEach((p)=>{

        let i = listaPublicaciones.indexOf(p);
        let prom = promedio(p.rating);

        let comentarios = p.comentarios.map(c=>`<li>${c}</li>`).join("");

        cont.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card custom-card fade-in">

                <img src="${p.imagen}" class="card-img-top">

                <div class="card-body">
                    <h5 class="text-success">${p.tipo}</h5>
                    <p><strong>${p.nombre}</strong></p>
                    <p>${p.cantidad} kg - ${p.ubicacion}</p>

                    <div>⭐ ${prom}</div>

                    ${p.usuario !== usuarioActual ? `
                    <div>
                        ${[1,2,3,4,5].map(n=>`
                            <span onclick="calificar(${i},${n})" class="star">★</span>
                        `).join("")}
                    </div>` : ""}

                    <div id="map-${i}" style="height:150px;"></div>

                    ${p.usuario !== usuarioActual ? `
                        <input id="c-${i}" class="form-control mt-2" placeholder="Comentario">
                        <button onclick="comentar(${i})" class="btn btn-success btn-sm w-100 mt-1">Comentar</button>
                    ` : ""}

                    <ul>${comentarios}</ul>

                    ${p.usuario===usuarioActual ? `
                        <button onclick="abrirEditar(${i})" class="btn btn-warning w-100 mb-2">Editar</button>
                        <button onclick="eliminar(${i})" class="btn btn-danger w-100">Eliminar</button>
                    `:""}

                </div>
            </div>
        </div>
        `;

        setTimeout(()=>initMap(i,p.ubicacion),100);
    });
}

// EDITAR
function abrirEditar(i){
    editIndex = i;
    let p = listaPublicaciones[i];

    editNombre.value = p.nombre;
    editCantidad.value = p.cantidad;

    new bootstrap.Modal(document.getElementById("modalEditar")).show();
}

function guardarEdicion(){
    listaPublicaciones[editIndex].nombre = editNombre.value;
    listaPublicaciones[editIndex].cantidad = editCantidad.value;
    mostrarPublicaciones();
}

// ELIMINAR
function eliminar(i){
    listaPublicaciones.splice(i,1);
    mostrarPublicaciones();
}

// COMENTAR
function comentar(i){
    let txt = document.getElementById("c-"+i).value;
    if(!txt) return;

    listaPublicaciones[i].comentarios.push(txt);
    mostrarPublicaciones();
}

// RATING
function calificar(i,val){
    listaPublicaciones[i].rating.push(val);
    mostrarPublicaciones();
}

function promedio(arr){
    if(arr.length===0) return 0;
    return (arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(1);
}

// MAPA
function initMap(i,ubicacion){
    let map = L.map("map-"+i).setView([21.12,-101.68],13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    L.marker([21.12,-101.68]).addTo(map)
        .bindPopup(ubicacion);
}

mostrarPublicaciones();
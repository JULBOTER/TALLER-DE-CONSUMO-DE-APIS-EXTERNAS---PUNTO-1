//variables globales
let contenedor = document.querySelector("#contenedor");
let boton = document.querySelector("button");

//agregar evento del boton
boton.addEventListener("click",()=>{
    peticion();
});

//funcion para realizar la peticion
function peticion(){

    let urlExterna="https://jsonplaceholder.typicode.com/photos";

    contenedor.innerHTML = "";

    fetch(urlExterna)
    .then((d)=> d.json())
    .then((u)=>{

        let primeras10 = u.slice(0,10);

        primeras10.forEach((foto)=>{
            contenedor.innerHTML+=`
                <div style="margin-bottom:20px;">
                    <h3>ID: ${foto.id}</h3>
                    <img src="https://picsum.photos/200?random=${foto.id}">
                    <p>${foto.title}</p>
                    <hr> 
                </div>
            `;
        });
    
    }).catch((error)=>{
        console.log(error);
    });

}


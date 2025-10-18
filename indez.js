
class Ideas {
constructor(id, nombre, descripcion, urlimagen){
   this.id=id;
   this.nombre=nombre;
   this.descripcion=descripcion;
   this.urlimagen=urlimagen;

}
}


class Almacenar {
constructor (){
    this.ideas=[];
    this.contador=1;

}
mostrarIdeas(){
return this.ideas;

}
crearIdeas(nombre, descripcion,urlimagen){
const ideas = new Ideas(this.contador,nombre,descripcion,urlimagen);
this.ideas.push(ideas);
this.contador++;
}
}

//////modelos///////
///////////////////////////////////////////
const boton=document.getElementById("boton");
const almacenar = new Almacenar();

boton.addEventListener("click", (event)=>{
    event.preventDefault();
const nombre=document.getElementById("nombre").value; 
const descrip=document.getElementById("descrip").value;
const url=document.getElementById("url").value;

if(nombre===""||descrip===""||url===""){
    alert("falta completar algunos de los datos");
    return;
    }

    almacenar.crearIdeas(nombre,descrip,url);

const contenedor=document.getElementById("contenedor");
contenedor.innerHTML="";


const tarjetas=almacenar.mostrarIdeas().map(({id, nombre, descripcion,urlimagen})=>{
   const div = document.createElement("div");
div.classList.add("tarjeta");
 

    const tin= document.createElement("h2");
    const img= document.createElement("img");
    const desc=document.createElement("p");
    
    tin.innerHTML=nombre;
    img.src=urlimagen;
    desc.innerHTML=descripcion;

    div.appendChild(tin);
    div.appendChild(img);
    div.appendChild(desc);

    return div;

})
tarjetas.forEach(div => contenedor.appendChild(div));


})


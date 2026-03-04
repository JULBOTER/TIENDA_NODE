//variables globales 
let tablePro=document.querySelector("#table-pro tbody");
let searchInput=document.querySelector("#search-input");

//evento para probar el campode busqueda
searchInput.addEventListener("keyup",()=>{
    console.log(searchInput.value);
});







//detectar cuando la pagina cargue 
document.addEventListener("DOMContentLoaded",()=>{
    //alert("pagina cargada");
    getTableData();
});

//traer protos de la bd

async function getTableData(){
    try {
        let url="http://localhost:3000/api/productos";
        let respuesta = await fetch(url, {
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            },
        });   
        //validar respuesta
        if(respuesta.status==204){
            console.log("no hay datos en la bd");
        }else{
            let tabledata= await respuesta.json();
            console.log(tabledata);//mostrar en consola

    

             tabledata.forEach((dato,i) => {
                 let row=document.createElement("tr");
                 row.innerHTML=`
                     <td>${i+1}</td>
                     <td>${dato.nombre}</td>
                     <td>${dato.descripcion}</td>
                     <td>${dato.precio}</td>
                     <td>${dato.stock}</td>
                     <td><img src="${dato.imagen}" width="80px" ></td>
                     <td><button 
                     id="btn-delete" onclick="deleteDataTable(${i})" type="button" class="btn btn-danger"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash-fill" viewBox="0 0 16 16">
                    <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"/>
                    </svg>
                    </button> 
                    
                    <button 
                    id="btn-edit" onclick="editDataTable(${i})" type="button" class="btn btn-warning"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
                    <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
                    <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
                    </svg>
                    </button></td>
                    

                     `;
                     tablePro.appendChild(row);
                });
            
        }
        
    } catch (error) {
        console.log(error);
    }   
}

//funcion para editar datos de la tabla
let editDataTable=(pos)=>{

}

//funcion para eliminar datos de la tabla
let deleteDataTable=()=>{

}
// variables globales del formulario de login

const d = document;
userInput = d.querySelector("#usuarioForm");
passInput = d.querySelector("#contraForm");
btnlogin = d.querySelector(".btnLogin");

//evento del boton de login
btnlogin.addEventListener("click",  () => {
   let dataForm = getData();
   sendData(dataForm);
})

//funcion para validar el formulario
//obtener datos dell formulario

let getData = () => {
    //validar formulario
    let user;
    if (userInput.value  && passInput.value) {
        user={
            usuario: userInput.value,
            contrasena: passInput.value
        }
        userInput.value = "";
        passInput.value = "";
    } else {
        alert("debes llenar ambos campos");
    }
    console.log(user);
    return user;
};

//funcion para recibir los datos y realizar la peticion

let sendData = async (data) => {
    let url = "http://localhost:3000/api/login";
    
    try {
        let respuesta = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (respuesta.status === 401) {
            alert("credenciales incorrectas");
        }else{
            let userLogin =await respuesta.json();
            alert(`bienvenido : ${userLogin.usuario}`);
            // guardar datos en local storage
            localStorage.setItem("userLogin", JSON.stringify(userLogin));
            location.href = "../index.html";
        }

    }catch (error) {
    console.log(error);
    }
    
};


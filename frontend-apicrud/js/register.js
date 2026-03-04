// variables globales del formulario de registro
const d = document;
const nameInput = d.querySelector("#NameForm");
const roleInput = d.querySelector("#RoleForm");
const passwordInput = d.querySelector("#InputPassword");
const repeatPasswordInput = d.querySelector("#InputRepeatPassword");
const btnRegister = d.querySelector(".btnRegister");


// evento del botón de registro
btnRegister.addEventListener("click", () => {
    let dataForm = getData();
    if (dataForm) { 
        sendData(dataForm);
    }
}
);

// obtener datos del formulario
let getData = () => {
    let user;

   if (
        
        roleInput.value &&
        nameInput.value &&
        passwordInput.value &&
        repeatPasswordInput.value
    ) {
        if (passwordInput.value === repeatPasswordInput.value) {

            user = {
                
                rol: roleInput.value.trim(),
                usuario: nameInput.value.trim(),
                contrasena: passwordInput.value,
                
            };

            // limpiar formulario
            
            roleInput.value = "";
            nameInput.value = "";
            passwordInput.value = "";
            repeatPasswordInput.value = "";

        } else {
            alert("Las contraseñas no coinciden");
        }
    } else {
        alert("Debes llenar todos los campos");
    }

    console.log("DATA A ENVIAR:", user);
    return user;
};
// función para enviar datos
let sendData = async (data) => {
    let url = "http://localhost:3000/api/usuarios";
    
    try {
        let respuesta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const texto = await respuesta.text();
        console.log("RESPUESTA BACKEND:", texto);

        if (respuesta.status === 201) {
            alert("Usuario registrado correctamente");
            location.href = "login.html";
        } else if (respuesta.status === 400) {
            alert("El usuario ya existe");
        } else {
            alert("Error al registrar el usuario");
        }

    } catch (error) {
        console.log(error);
    }
};

// Simulador de inicio de sesión (continuación de la Pre-Entrega 2)
// Ahora cada tarea del simulador está en su propia función

// Datos de acceso válidos y cantidad máxima de intentos (no cambian)
const USUARIO = "camila";
const CLAVE = "coder";
const MAX_INTENTOS = 3;

// ENTRADA (función declarada): pide un dato y lo devuelve
function pedirDato(dato) {
    return prompt(`Ingresá tu ${dato}:`);
}

// PROCESO (función declarada): devuelve el error, o un texto vacío si está todo bien
function validarAcceso(usuario, clave) {
    if (usuario !== USUARIO) {
        return "Usuario incorrecto.";
    } else if (clave !== CLAVE) {
        return "Contraseña incorrecta.";
    } else {
        return "";
    }
}

// PROCESO (función flecha): calcula cuántos intentos quedan
const calcularRestantes = (maximo, usados) => maximo - usados;

// PROCESO (función expresada): arma el aviso según los intentos que quedan
const armarAviso = function (error, restantes) {
    if (restantes === 0) {
        return `${error} Cuenta bloqueada por demasiados intentos.`;
    } else if (restantes === 1) {
        return `${error} Te queda 1 intento.`;
    } else {
        return `${error} Te quedan ${restantes} intentos.`;
    }
};

// SALIDA (función declarada): muestra un mensaje en la consola y en una alerta
function mostrarMensaje(mensaje) {
    console.log(mensaje);
    alert(mensaje);
}

// SIMULADOR: se repite hasta 3 intentos o hasta que el acceso sea correcto
let intentos = 0;
let acceso = false;

while (intentos < MAX_INTENTOS && !acceso) {
    const usuarioIngresado = pedirDato("usuario");
    const claveIngresada = pedirDato("contraseña");
    const error = validarAcceso(usuarioIngresado, claveIngresada);

    if (error === "") {
        acceso = true;
        mostrarMensaje(`¡Bienvenida/o, ${usuarioIngresado}! Ingresaste correctamente.`);
    } else {
        intentos++;
        const restantes = calcularRestantes(MAX_INTENTOS, intentos);
        const aviso = armarAviso(error, restantes);
        mostrarMensaje(aviso);
    }
}

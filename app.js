/* 
Document object model
Es la representación que el navegador le entrega a JS disponible y
es el que se encarga de conectar ambos archivos

Un sistema web esta compuesto por 3 elementos.
CSS = Estilo
HTML = Estructura
JS = Funcionalidad

En el HTML hay herramientas como <h1> que es de titulos, <p> que es para párrafos, entre muchas otras.
También existen los selectores que son la forma en que JS selecciona el elemento, para lo cuál en JS
usamos el document. que nos permite una gran cantidad de opciones para interactuar con el HTML.
*/
//Nos permite indicar cuál va a ser el selector que vamos a escoger, por lo tanto en la variable almacenariamos un objeto
//El objeto tiene métodos que definen su comportamiento
/* let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto'; 

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número del 1 al 10: ';
*/

/* 
Para algunas funcionalidades manejamos eventos que son las interacciones que tenemos con nuestro 
programa, señales que enviamos por medio del hardware, puede ser dando click,
presionando una tecla, entre muchas otras opciones. 

Los eventos suelen empezar por on (onclick);
En los eventos se puede escribir directamente el código, pero el uso más común y más eficiente es asignarles funciones,
que son bloques de código que se encarga de una tarea en específico y puede o no retornar un valor
*/

let numeroSecreto = 0;
let intentos = 0;
//Definimos un array vació
let listaNumerosSorteados = [];
let numeroMaximo = 10;


//Hay varias formas de definir funciones en JS, por ahora usaremos la tradicional.
/* function verificarIntento(){
    //Usamos el parametro para obtener los elementos específicamente por su Id y el .value para solo obtener su valor
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroSecreto);
    console.log(typeof(numeroSecreto));
    console.log(numeroDeUsuario);
    console.log(typeof(numeroDeUsuario));
    console.log(numeroDeUsuario === numeroSecreto);
    return;
}
 */
function verificarIntento(){
    //Usamos el parametro para obtener los elementos específicamente por su Id y el .value para solo obtener su valor
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    //console.log(intentos);
    //Validamos si acerto el número secreto, en caso negativo brindamos pistas.
    if(numeroDeUsuario===numeroSecreto){
        //Indicamos que el usuario acerto y le indicamos en cuantos intentos
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos===1) ? 'vez' : 'veces'}.`);
        //Removemos el atributo que mantiene inactivo el boton de iniciar el juego
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else{
        //Damos pistas al usuario del número secreto
        if(numeroDeUsuario>numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor.');
        } else{
            asignarTextoElemento('p','El número secreto es mayor.');
        }
        intentos++;
        limpiarCaja;
    }
    return;
}

//Creamos una función para limpiar el input
function limpiarCaja(){
    //Usamos el metodo para seleccionar por Id
    document.querySelector('#valorUsuario').value = '';

}

/*
JS es un lenguaje que se ejecuta secuencialmente, se lee de arriba hacia abajo, pero en el caso de las funciones,
las busca, las lee y las deja disponibles por si se requiere llamarlas en otro momento. A lo que se llama Hoisting
que realiza el movimiento de las variables y las funciones al inicio.
*/
//Optimización de código mediante una función y parametros
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Validamos si se sortearon todos los números
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los números posibles.');
    } else{
        //Si el número generado está incluido en la lista
        if(listaNumerosSorteados.includes(numeroGenerado)){
            //Recursividad: las funciones pueden llamarse a sí mismas, pero debemos tener cuidado para no generar
            //ciclos infinitos, debemos validar que haya una salida
            //En este caso colocamos el return para que sea devuelto el número
            return generarNumeroSecreto();

        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
    
}

function condicionesIniciales(){
    //Se llama la función, que puede ser dentro de JS o en eventos del HTML
    //Se asignan los textos al parrafo y el titulo
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}: `);
    //Generar el número aleatorio
    numeroSecreto = generarNumeroSecreto()
    //Inicializar el número de intentos
    intentos = 1;
}

function reiniciarJuego(){
    //Limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar el número aleatorio
    //Inicializar el número de intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();
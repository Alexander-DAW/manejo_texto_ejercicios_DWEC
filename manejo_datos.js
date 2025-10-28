
function ejercicio1() {
    const cadenaEj1 = "Hola, esta es la cadena de ejemplo"
    let cadenaInvertida = ""

    for(let i = cadenaEj1.length - 1; i >=0; i--) {
        cadenaInvertida+=cadenaEj1[i]
    }

    document.getElementById("cadenaEj1").innerHTML = "Cadena: " + cadenaEj1 
    document.getElementById("cadenaInvertida").innerHTML = "Cadena invertida: " + cadenaInvertida
}

ejercicio1()

function ejercicio2 () {
    const cadenaEj2 = "Hola, esta es la cadena de ejemplo."
    const letraABuscar = "a"
    let contadorLetra = 0
    for (let letra of cadenaEj2) {
        if (letraABuscar == letra) {
            contadorLetra+=1
        }
    }

    document.getElementById("cadenaEj2").innerHTML = "Cadena: " + cadenaEj2
    document.getElementById("resultadoEj2").innerHTML = "La letra '" + letraABuscar + "' ha salido " + contadorLetra + " veces."
}

ejercicio2()

function ejercicio3() {
    const cadenaAProbar = "Ana"
    let resultadoEj3
    let cadenaReves = ""

    for (let i = cadenaAProbar.length -1; i>=0; i--) {
        cadenaReves+=cadenaAProbar[i]
    }

    if (cadenaAProbar.toLowerCase() == cadenaReves.toLowerCase()) {
        resultadoEj3 = "Es palindroma"
    }
    else {
        resultadoEj3 = "No es palindroma"
    }

    document.getElementById("cadenaEj3").innerHTML = "Cadena: " + cadenaAProbar
    document.getElementById("resultadoEj3").innerHTML = resultadoEj3
    
}

ejercicio3()

function ejercicio4 () {
    const vocales = ["a", "e", "i", "o", "u"]
    const cadenaEj4 = "Hola, esta es la cadena de ejemplo."
    let vocalesContador = 0
    for (let i of cadenaEj4.toLowerCase()) {
        if (vocales.includes(i)) {
            vocalesContador+=1
            }
        }
    document.getElementById("cadenaEj4").innerHTML = "Cadena: "+ cadenaEj4
    document.getElementById("resultadoEj4").innerHTML = "Contador de vocales: "+ vocalesContador
    
    }

ejercicio4 ()

function ejercicio5() {
    const cadenaEj5 = "Hola, esta es la cadena de ejemplo."
    const palabraAntigua = "cadena"
    const palabraNueva ="nueva cadena"
    let cadenaNueva = ""

    for (let palabra of cadenaEj5.split(" "))
        if (palabraAntigua == palabra) {
            cadenaNueva+= palabraNueva + " "
        }
        else {
            cadenaNueva+=palabra + " "
        }

    document.getElementById("cadenaEj5").innerHTML = "Cadena: "+ cadenaEj5
    document.getElementById("palabraEj5").innerHTML = "Palabra para intercambiar: " + palabraAntigua
    document.getElementById("resultadoEj5").innerHTML = "Cadena nueva: "+ 
    cadenaNueva
}

ejercicio5()

function ejercicio6() {
    const cadenaEj6 = "Hola, esta es la cadena de ejemplo."
    let cadenaNuevaMayuscula = ""

    for (let palabra of cadenaEj6.split(" ")) {
        cadenaNuevaMayuscula+=palabra.charAt(0).toUpperCase() + palabra.slice(1) + " "
    }

    document.getElementById("cadenaEj6").innerHTML = "Cadena: "+ cadenaEj6
    document.getElementById("resultadoEj6").innerHTML = "Cadena nueva: "+ cadenaNuevaMayuscula
}

ejercicio6()

function ejercicio7() {
    const cadenaEj7 = "Hola, esta es la cadena de ejemplo."
    const letra = "a"
    let contadorLetra = 0
    for (let i = 0; i <= cadenaEj7.length - 1 ; i++)  {
        if (cadenaEj7.charAt(i).toLowerCase() == letra)  {
            contadorLetra+=1
        }
    }
    document.getElementById("cadenaEj7").innerHTML = "Cadena: " + cadenaEj7
    document.getElementById("resultadoEj7").innerHTML = "La letra '" + letra + "' aparece " + contadorLetra + " vez/veces"
}

ejercicio7()


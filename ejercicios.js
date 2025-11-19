// 1. Contar palabras
function contarPalabras(texto) {
    let palabras = 0;
    let dentroPalabra = false;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c !== " " && c !== "\n") {
            if (!dentroPalabra) {
                palabras++;
                dentroPalabra = true;
            }
        } else {
            dentroPalabra = false;
        }
    }
    return palabras;
}

// 2. Contar signos de puntuación
function contarSignos(texto) {
    let signos = ['.', ',', ';', ':', '!', '?', '¿', '¡', '"'];
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        for (let j = 0; j < signos.length; j++) {
            if (texto[i] === signos[j]) {
                total++;
            }
        }
    }
    return total;
}

// 3. Contar vocales
function contarVocales(texto) {
    let vocales = ['a','e','i','o','u','A','E','I','O','U'];
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        for (let j = 0; j < vocales.length; j++) {
            if (texto[i] === vocales[j]) {
                total++;
            }
        }
    }
    return total;
}

// 4. Contar consonantes
function contarConsonantes(texto) {
    let vocales = ['a','e','i','o','u','A','E','I','O','U'];
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) {

            // Verificar si NO es vocal
            let esVocal = false;
            for (let j = 0; j < vocales.length; j++) {
                if (c === vocales[j]) {
                    esVocal = true;
                }
            }
            if (!esVocal) total++;
        }
    }
    return total;
}

// 5. Contar dígitos
function contarDigitos(texto) {
    let total = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] >= '0' && texto[i] <= '9') {
            total++;
        }
    }
    return total;
}

// 6. Palabras que empiezan con mayúscula
function palabrasMayuscula(texto) {
    let total = 0;
    let inicio = true;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (inicio && c >= 'A' && c <= 'Z') {
            total++;
        }

        if (c === " " || c === "\n") {
            inicio = true;
        } else {
            inicio = false;
        }
    }
    return total;
}

// 7. Palabras que empiezan con minúscula
function palabrasMinuscula(texto) {
    let total = 0;
    let inicio = true;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (inicio && c >= 'a' && c <= 'z') {
            total++;
        }

        if (c === " " || c === "\n") {
            inicio = true;
        } else {
            inicio = false;
        }
    }
    return total;
}

// 8. Contar párrafos
function contarParrafos(texto) {
    let p = 1;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "\n") p++;
    }
    return p;
}

// 9. Invertir texto
function invertirTexto(texto) {
    let invertido = "";

    for (let i = texto.length - 1; i >= 0; i--) {
        invertido += texto[i];
    }
    return invertido;
}

// 10. Contar todos los caracteres
function contarCaracteres(texto) {
    return texto.length;
}

// 11. Buscar una palabra en el texto (sin indexOf)
function buscarPalabra(texto, palabra) {
    let coincide = 0;

    for (let i = 0; i < texto.length; i++) {

        if (texto[i] === palabra[0]) {
            let iguales = true;

            for (let j = 0; j < palabra.length; j++) {
                if (texto[i + j] !== palabra[j]) {
                    iguales = false;
                }
            }

            if (iguales) return true;
        }
    }
    return false;
}

// 12. Contar un carácter
function contarCaracter(texto, char) {
    let total = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === char) total++;
    }
    return total;
}

// 13. Caracteres en posiciones pares
function contarPares(texto) {
    let total = 0;
    for (let i = 0; i < texto.length; i += 2) {
        total++;
    }
    return total;
}

// 14. Caracteres en posiciones impares
function contarImpares(texto) {
    let total = 0;
    for (let i = 1; i < texto.length; i += 2) {
        total++;
    }
    return total;
}

// 15. Añadir texto al inicio y al final
function agregarTexto(texto, extra) {
    let inicio = extra + " " + texto;
    let final = texto + " " + extra;
    return { inicio, final };
}

document.addEventListener("DOMContentLoaded", () => {
    const camisetas = [
        "./img/azulSup.png",
        "./img/inviernoSup.png",
        "./img/pijamaSup.png",
        "./img/naranjaVest.png"
    ];

    const coleterosCamiseta = [
        "./img/azulCol.png",
        "./img/inviernoCol.png",
        null,
        "./img/naranjaCol.png"
    ];

    const pantalones = [
        "./img/azulInf.png",
        "./img/inviernoInf.png",
        "./img/pijamaInf.png"
    ];

    const accesorios = [
        "./img/azulAcc.png",
        "./img/inviernoAcc.png",
        "./img/naranjaAcc.png"
    ];

    
    const zapatos = [
        "./img/azulZap.png",
        "./img/invinernoZap.png",
        "./img/pijamaZap.png",
        "./img/naranjaZap.png"
    ];

    const setupCarrusel = ({ imagenes, imgSelector, nextSelector, prevSelector, imagenesVinculadas = null, imgVinculadaSelector = null }) => {
        const img = document.querySelector(imgSelector);
        const flechaNext = document.querySelector(nextSelector);
        const flechaPrev = document.querySelector(prevSelector);
        const imgVinculada = imgVinculadaSelector ? document.querySelector(imgVinculadaSelector) : null;

        if (!img || !flechaNext || !flechaPrev || imagenes.length === 0) {
            console.error("No se pudo iniciar el carrusel", {
                imgSelector,
                nextSelector,
                prevSelector
            });
            return;
        }

        let indice = 0;
        let animando = false;
        img.src = imagenes[indice];
        if (imagenesVinculadas && imgVinculada) {
            imgVinculada.src = imagenesVinculadas[indice] || "";
        }

        const cambiar = (direccion) => {
            if (animando) return;
            animando = true;

            const salida = direccion === "next" ? "slide-out-left" : "slide-out-right";
            const entrada = direccion === "next" ? "slide-in-right" : "slide-in-left";

            img.classList.remove("slide-in-right", "slide-in-left", "slide-out-left", "slide-out-right");
            img.classList.add(salida);
            if (imagenesVinculadas && imgVinculada) {
                imgVinculada.classList.remove("slide-in-right", "slide-in-left", "slide-out-left", "slide-out-right");
                imgVinculada.classList.add(salida);
            }

            img.addEventListener("animationend", function onSalida() {
                img.removeEventListener("animationend", onSalida);

                indice = direccion === "next"
                    ? (indice + 1) % imagenes.length
                    : (indice - 1 + imagenes.length) % imagenes.length;

                img.src = imagenes[indice];
                if (imagenesVinculadas && imgVinculada) {
                    imgVinculada.src = imagenesVinculadas[indice] || "";
                }
                img.classList.remove(salida);
                img.classList.add(entrada);
                if (imagenesVinculadas && imgVinculada) {
                    imgVinculada.classList.remove(salida);
                    imgVinculada.classList.add(entrada);
                }

                img.addEventListener("animationend", function onEntrada() {
                    img.removeEventListener("animationend", onEntrada);
                    img.classList.remove(entrada);
                    if (imagenesVinculadas && imgVinculada) {
                        imgVinculada.classList.remove(entrada);
                    }
                    animando = false;
                });
            });
        };

        flechaNext.addEventListener("click", () => cambiar("next"));
        flechaPrev.addEventListener("click", () => cambiar("prev"));
    };

    setupCarrusel({
        imagenes: camisetas,
        imgSelector: "#camiseta",
        nextSelector: ".flecha-delante-camisetas",
        prevSelector: ".flecha-atras-camisetas",
        imagenesVinculadas: coleterosCamiseta,
        imgVinculadaSelector: "#coletero"
    });

    setupCarrusel({
        imagenes: pantalones,
        imgSelector: "#pantalon",
        nextSelector: ".flecha-delante-pantalones",
        prevSelector: ".flecha-atras-pantalones"
    });

    setupCarrusel({
        imagenes: accesorios,
        imgSelector: "#accesorio",
        nextSelector: ".flecha-delante-acc",
        prevSelector: ".flecha-atras-acc"
    });

    setupCarrusel({
        imagenes: zapatos,
        imgSelector: "#zapato",
        nextSelector: ".flecha-delante-zapatos",
        prevSelector: ".flecha-atras-zapatos"
    });
});

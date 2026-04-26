const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");

document.addEventListener("click", (e) => {
    if (e.target.matches(".corazon") || e.target.matches(".sobre")) {
        envoltura.classList.add("abierto");
        
        if (!carta.classList.contains("abierta")) {
            setTimeout(() => {
                carta.classList.add("mostrar-carta");
                setTimeout(() => {
                    carta.classList.remove("mostrar-carta");
                    carta.classList.add("abierta");
                }, 500);
            }, 1000);
        }
    } 
    else if (carta.classList.contains("abierta")) {
        carta.classList.add("cerrando-carta");
        setTimeout(() => {
            carta.classList.remove("cerrando-carta");
            carta.classList.remove("abierta");
            envoltura.classList.remove("abierto");
        }, 500);
    }
});
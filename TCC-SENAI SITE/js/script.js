
// GUARDA O CARREGAMENTO DO HTML
document.addEventListener("DOMContentLoaded", function () {

    console.log("JavaScript conectado com sucesso!");

// MENU RESPONSIVO  
const menuButton = document.querySelector("#menu-button");
const menu = document.querySelector("#menu");

    if (menuButton && menu) {

        menuButton.addEventListener("click", function () {

            menu.classList.toggle("ativo");


// ANIMACOES AO ROLAR A PAGINA

    const elementos = document.querySelectorAll(".revelar");

    const observador = new IntersectionObserver(function (entradas) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visivel");

                observador.unobserve(entrada.target);

            }

        });

    }, {
        threshold: 0.15
    });

    elementos.forEach(function (elemento) {
        observador.observe(elemento);
    });





// BOTAO VOLTAR AO TOPO

    const botaoTopo = document.querySelector("#botao-topo");

    if (botaoTopo) {

// Mostrar ou esconder o botao durante a rolagem
        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {
                botaoTopo.classList.add("visivel");
            } else {
                botaoTopo.classList.remove("visivel");
            }

        });

// Voltar ao topo ao clicar
        botaoTopo.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }



 // EFEITOS NOS CARDS

    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.classList.add("card-ativo");
        });

        card.addEventListener("mouseleave", function () {
            card.classList.remove("card-ativo");
        });

    });


// EFEITOS NOS BOTOES

    const botoes = document.querySelectorAll(".botao-interativo");

    botoes.forEach(function (botao) {

        botao.addEventListener("click", function () {

            botao.classList.add("botao-clicado");

            setTimeout(function () {
                botao.classList.remove("botao-clicado");
            }, 200);

        });

    });




        });

    }

});


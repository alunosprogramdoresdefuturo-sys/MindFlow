/* ==========================
   LOGIN
========================== */

function entrarSistema(){

    document.getElementById("login-screen").style.display="none";

    document.getElementById("app").style.display="flex";

}

/* ==========================
   NAVEGAÇÃO
========================== */

function mostrarPagina(id){

    let paginas =
    document.querySelectorAll(".pagina");

    paginas.forEach(pagina=>{

        pagina.classList.remove("ativa");

    });

    document
    .getElementById(id)
    .classList.add("ativa");

}

/* ==========================
   DIÁRIO
========================== */

let listaDiario =
document.getElementById("listaDiario");

function salvarDiario(){

    let texto =
    document.getElementById("entradaDiario").value;

    if(texto.trim()===""){
        return;
    }

    let novaEntrada = document.createElement("div");

    novaEntrada.classList.add("diario-item");

    let dataAtual =
    new Date().toLocaleDateString();

    novaEntrada.innerHTML = `
        <h3>${dataAtual}</h3>
        <p>${texto}</p>
    `;

    listaDiario.prepend(novaEntrada);

    salvarLocalStorage(texto);

    document.getElementById("entradaDiario").value="";

}

/* ==========================
   LOCAL STORAGE
========================== */

function salvarLocalStorage(texto){

    let registros =
    JSON.parse(
        localStorage.getItem("diario")
    ) || [];

    registros.push(texto);

    localStorage.setItem(
        "diario",
        JSON.stringify(registros)
    );

}

function carregarDiario(){

    let registros =
    JSON.parse(
        localStorage.getItem("diario")
    ) || [];

    registros.forEach(item=>{

        let div =
        document.createElement("div");

        div.classList.add("diario-item");

        div.innerHTML=`
            <p>${item}</p>
        `;

        listaDiario.appendChild(div);

    });

}

/* ==========================
   RESPIRAÇÃO 4-7-8
========================== */

function iniciarRespiracao(){

    let contador =
    document.getElementById(
        "contadorRespiracao"
    );

    let etapa = 4;

    contador.innerHTML = etapa;

    let intervalo =
    setInterval(()=>{

        etapa--;

        contador.innerHTML = etapa;

        if(etapa <= 0){

            clearInterval(intervalo);

            contador.innerHTML="🧘";

        }

    },1000);

}

/* ==========================
   GRÁFICO
========================== */

window.onload=function(){

    carregarDiario();

    let ctx =
    document
    .getElementById("graficoHumor");

    if(ctx){

        new Chart(ctx,{

            type:"line",

            data:{

                labels:[
                    "Seg",
                    "Ter",
                    "Qua",
                    "Qui",
                    "Sex",
                    "Sáb",
                    "Dom"
                ],

                datasets:[{

                    label:"Humor",

                    data:[
                        5,
                        6,
                        4,
                        8,
                        7,
                        9,
                        8
                    ],

                    borderWidth:3,

                    tension:.4

                }]

            },

            options:{

                responsive:true

            }

        });

    }

};


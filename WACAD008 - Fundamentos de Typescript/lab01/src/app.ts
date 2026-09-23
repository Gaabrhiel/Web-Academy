import {
    criarLembrete,
    listarLembretes,
    apagarLembrete,
    editarLembrete
} from "./services/lembreteService.js";

const titulo =
    document.getElementById("titulo") as HTMLInputElement;

const dataLimite =
    document.getElementById("dataLimite") as HTMLInputElement;

const descricao =
    document.getElementById("descricao") as HTMLTextAreaElement;

const btnCriar =
    document.getElementById("btnCriar") as HTMLButtonElement;

const lista =
    document.getElementById("lista") as HTMLDivElement;

let idEditando: number | null = null;

function renderizar() {

    lista.innerHTML = "";

    listarLembretes().forEach(lembrete => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${lembrete[1]}</h3>

            <p>
                <strong>Inserido:</strong>
                ${lembrete[2].toLocaleDateString("pt-BR")}
            </p>

            <p>
                <strong>Limite:</strong>
                ${
                    lembrete[3]
                        ? lembrete[3].toLocaleDateString("pt-BR")
                        : "Não definida"
                }
            </p>

            <p>
                ${lembrete[4] ?? ""}
            </p>

            <div class="acoes">
                <button class="editar">Editar</button>
                <button class="apagar">Apagar</button>
            </div>
        `;

        const btnEditar =
            card.querySelector(".editar") as HTMLButtonElement;

        const btnApagar =
            card.querySelector(".apagar") as HTMLButtonElement;

        btnApagar.addEventListener("click", () => {
            apagarLembrete(lembrete[0]);
            renderizar();
        });

      
        btnEditar.addEventListener("click", () => {

            idEditando = lembrete[0];

            titulo.value = lembrete[1];
            descricao.value = lembrete[4] ?? "";

            if (lembrete[3]) {
                const data = new Date(lembrete[3]);
                dataLimite.value = data.toISOString().split("T")[0];
            } else {
                dataLimite.value = "";
            }

            btnCriar.textContent = "Salvar Alterações";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        lista.appendChild(card);
    });
}

btnCriar.addEventListener("click", () => {

    const data = dataLimite.value
        ? new Date(dataLimite.value + "T12:00:00")
        : undefined;

    if (idEditando === null) {

        criarLembrete(
            titulo.value,
            data,
            descricao.value
        );

    } else {

        editarLembrete(
            idEditando,
            titulo.value,
            data,
            descricao.value
        );

        idEditando = null;
        btnCriar.textContent = "Criar Lembrete";
    }

    titulo.value = "";
    dataLimite.value = "";
    descricao.value = "";

    renderizar();
});

renderizar();
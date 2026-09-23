import { criarLembrete, listarLembretes, apagarLembrete, editarLembrete } from "./services/lembreteService.js";
const titulo = document.getElementById("titulo");
const dataLimite = document.getElementById("dataLimite");
const descricao = document.getElementById("descricao");
const btnCriar = document.getElementById("btnCriar");
const lista = document.getElementById("lista");
let idEditando = null;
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
                ${lembrete[3]
            ? lembrete[3].toLocaleDateString("pt-BR")
            : "Não definida"}
            </p>

            <p>
                ${lembrete[4] ?? ""}
            </p>

            <div class="acoes">
                <button class="editar">Editar</button>
                <button class="apagar">Apagar</button>
            </div>
        `;
        const btnEditar = card.querySelector(".editar");
        const btnApagar = card.querySelector(".apagar");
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
            }
            else {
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
        criarLembrete(titulo.value, data, descricao.value);
    }
    else {
        editarLembrete(idEditando, titulo.value, data, descricao.value);
        idEditando = null;
        btnCriar.textContent = "Criar Lembrete";
    }
    titulo.value = "";
    dataLimite.value = "";
    descricao.value = "";
    renderizar();
});
renderizar();

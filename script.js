const API_URL = "http://localhost:3000"

let pets = [];

let favoritos = [];

let adotados = [];

async function carregarPets() {
    const resposta = await fetch(`${API_URL}/pets`);

    if (!resposta.ok) {
        throw new Error("Erro ao carregar pets");
    }
    return await resposta.json();
}

async function carregarFavoritos() {
    const resposta = await fetch(`${API_URL}/favoritos`);
    if (!resposta.ok) {
        throw new Error("Erro ao carregar favoritos");
    }
    return await resposta.json();
}

async function carregarAdotados() {
    const resposta = await fetch(`${API_URL}/adotados`);
    if (!resposta.ok) {
        throw new Error("Erro ao carregar adotados");
    }
    return await resposta.json();
}

async function excluir(url) {
    const resposta = await fetch(url, {
        method: "DELETE",
    });

    if (!resposta.ok) {
        throw new Error("Erro ao excluir.");
    }
}

async function enviar(url, dados) {
    const resposta = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });

    if (!resposta.ok) {
        throw new Error("Erro ao enviar.");
    }

    return await resposta.json();
}

async function atualizar(url, dados) {
    const resposta = await fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });

    if (!resposta.ok) {
        throw new Error("Erro ao atualizar.");
    }

    return await resposta.json();
}

async function iniciarAPP() {
    try{
        pets = await carregarPets();
        favoritos = await carregarFavoritos();
        adotados = await carregarAdotados();

        renderizarFavoritos();
        renderizarPets();
        atualizarEstatisticas();
    } catch(error) {
        mostrarFeedback("Erro ao carregar os dados.", "erro");
    }
}

// deixa essa parte só pra ir setando os elementos

const petsGrid = document.getElementById("pets-grid");

const emptyState = document.getElementById("empty-state");

const sidebar = document.getElementById("sidebar-favs");

const sidebarOverlay = document.getElementById("sidebar-overlay");

const btnAbrirFavs = document.getElementById("btn-abrir-favs");

const btnFecharFavs = document.getElementById("btn-fechar-favs");

const favsList = document.getElementById("favs-list");

const favsEmpty = document.getElementById("favs-empty");

const badgeFavs = document.getElementById("badge-favs");

//seletores do modal cadastro
const modalOverlay = document.getElementById("modal-overlay");
const btnAbrirCadastro = document.getElementById("btn-abrir-cadastro");
const btnFecharModal = document.getElementById("btn-fechar-modal");
const formPet = document.getElementById("form-pet");

//formulario
const inputNome = document.getElementById("nome");
const selectEspecie = document.getElementById("especie");
const selectPorte = document.getElementById("porte");
const selectIdade = document.getElementById("idade");
const inputFoto = document.getElementById("foto");
const textDescricao = document.getElementById("descricao");

//elementos estatistica
const divFeedback = document.getElementById("feedback");
const statTotal = document.getElementById("stat-total");
const statFavs = document.getElementById("stat-favs");
const statAdocoes = document.getElementById("stat-adocoes");

//seletores dos filtros
const filtroEspecie = document.getElementById("filtro-especie");
const filtroPorte = document.getElementById("filtro-porte");
const filtroIdade = document.getElementById("filtro-idade");
const btnLimpar = document.getElementById("btn-limpar");

// continua com as funções aq embaixo
// blz wesley :D

function abrirModal(){
    formPet.removeAttribute("data-editando-id");
    formPet.reset();
    modalOverlay.hidden = false;
    inputNome.focus();
}

function abrirModalEdicao(id) {
    const pet = pets.find(item => item.id === id);
    if (!pet) return;

    inputNome.value = pet.nome;
    selectEspecie.value = pet.especie;
    selectPorte.value = pet.porte;
    selectIdade.value = pet.idade;
    textDescricao.value = pet.descricao;
    
    formPet.dataset.editandoId = id;

    modalOverlay.hidden = false;
    inputNome.focus();
}

function fecharModal(){
    modalOverlay.hidden = true;
    formPet.reset();
    formPet.removeAttribute("data-editando-id");
    limparErrosValidacao();
}

function limparErrosValidacao(){
    const spansErro = document.querySelectorAll(".field__error");
    spansErro.forEach(span => span.textContent = "");
}

function mostrarFeedback(mensagem, tipo = "sucesso"){
    divFeedback.textContent = mensagem;
    divFeedback.className = 
    `feedback feedback--show ${tipo === "erro" ? "feedback--error" : "feedback--success"}`;
    setTimeout(() => {
        divFeedback.textContent = "";
        divFeedback.className = "feedback";
    }, 3500)
}

function atualizarEstatisticas(){
    if (statTotal) statTotal.textContent = pets.filter(pet => !pet.adotado).length;
    if (statFavs) statFavs.textContent = favoritos.length;
    if (badgeFavs) badgeFavs.textContent = favoritos.length;
    if (statAdocoes) statAdocoes.textContent = adotados.length;
}

function gerarCard(pet, ehFavorito) {
    const card = document.createElement("div");
    card.className = `pet-card ${ehFavorito ? 'pet-card__success' : ''}`;

    card.innerHTML = `
        <div class="pet-card__image-container">
            <img src="${pet.foto}" alt="Foto de ${pet.nome}" class="pet-card__img" />
        </div>
        <div class="pet-card__content">
            <h3 class="pet-card__name">${pet.nome}</h3>
            <div class="pet-card__tags">
                <span class="tag">${pet.especie}</span>
                <span class="tag">${pet.porte}</span>
                <span class="tag">${pet.idade}</span>
            </div>
            <p class="pet-card__description">${pet.descricao}</p>
            
            <div class="pet-card__actions" style="display: flex; justify-content: center; gap: 8px; margin-top: auto; padding-top: 8px;">
                <button class="btn ${ehFavorito ? 'btn--success' : 'btn--primary'} btn-fav-action" style="margin-top: 0; font-size: 0.82rem; padding: 0.5rem 0.9rem;" data-id="${pet.id}">
                    ${ehFavorito ? "Interessado" : "Tenho interesse"}
                </button>
                <button class="btn btn--secondary btn-editar" style="margin-top: 0; font-size: 0.82rem; padding: 0.5rem 0.9rem; background: var(--bg); border: 1.5px solid var(--border); color: var(--text);" data-id="${pet.id}">
                    ✏️
                </button>
            </div>
        </div>
    `;

    const btnFav = card.querySelector(".btn-fav-action");
    btnFav.addEventListener("click", () => alternarFavoritoCard(pet.id));

    const btnEditar = card.querySelector(".btn-editar");
    btnEditar.addEventListener("click", () => abrirModalEdicao(pet.id));

    return card;
}

async function executarCadastroOuEdicao(event) {
    event.preventDefault();
    limparErrosValidacao();

    const nome = inputNome.value.trim();
    const especie = selectEspecie.value;
    const porte = selectPorte.value;
    const idade = selectIdade.value;
    const fotoArquivo = inputFoto.files[0];
    const descricao = textDescricao.value.trim();
    const editandoId = formPet.dataset.editandoId;

    let formularioValido = true;

    if (!nome) {
        document.getElementById("erro-nome").textContent = "O nome é obrigatório.";
        formularioValido = false;
    }
    if (!especie) {
        document.getElementById("erro-especie").textContent = "Selecione a espécie.";
        formularioValido = false;
    }
    if (!porte) {
        document.getElementById("erro-porte").textContent = "Selecione o porte.";
        formularioValido = false;
    }
    if (!idade) {
        document.getElementById("erro-idade").textContent = "Selecione a idade.";
        formularioValido = false;
    }
    if (!descricao) {
        document.getElementById("erro-descricao").textContent = "A descrição é obrigatória.";
        formularioValido = false;
    }

    if (!formularioValido) {
        mostrarFeedback("Por favor, preencha todos os campos obrigatórios.", "erro");
        return;
    }

    const processarSalvamento = async (urlFoto) => {
        try {
            if (editandoId) {
                const petAntigo = pets.find(p => p.id === editandoId);
                const dadosAtualizados = {
                    id: editandoId,
                    nome,
                    especie,
                    porte,
                    idade,
                    foto: fotoArquivo ? urlFoto : petAntigo.foto,
                    descricao,
                    adotado: petAntigo ? petAntigo.adotado : false
                };

                await atualizar(`${API_URL}/pets/${editandoId}`, dadosAtualizados);
                pets = await carregarPets();
                mostrarFeedback(`O pet ${nome} foi atualizado com sucesso!`);
            } else {
                const novoPet = {
                    nome,
                    especie,
                    porte,
                    idade,
                    foto: urlFoto,
                    descricao,
                    adotado: false
                };

                await enviar(`${API_URL}/pets`, novoPet);
                pets = await carregarPets();
                mostrarFeedback(`O pet ${nome} foi cadastrado com sucesso!`);
            }
        } catch (error) {
            console.error(error);
            mostrarFeedback("Não foi possível salvar os dados do pet.", "erro");
            return;
        }

        fecharModal();
        atualizarEstatisticas();
        renderizarPets();
    };

    if (fotoArquivo) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                const MAX_WIDTH = 400;
                const MAX_HEIGHT = 300;
                let width = img.width;
              	let height = img.height;

              	if (width > height) {
              	    if (width > MAX_WIDTH) {
              	        height *= MAX_WIDTH / width;
              	        width = MAX_WIDTH;
              	    }
            	} else {
            	    if (height > MAX_HEIGHT) {
            	        width *= MAX_HEIGHT / height;
            	        height = MAX_HEIGHT;
            	    }
            	}

            	canvas.width = width;
            	canvas.height = height;
            	const ctx = canvas.getContext("2d");
            	ctx.drawImage(img, 0, 0, width, height);

            	const dataUrlComprimida = canvas.toDataURL("image/jpeg", 0.7);
            	processarSalvamento(dataUrlComprimida);
            };
            img.src = e.target.result;
        };
      	reader.readAsDataURL(fotoArquivo);
    } else if (editandoId) {
      	processarSalvamento(null);
    } else {
      	processarSalvamento("https://placehold.co/400x300?text=Sem+Foto+🐾");
    }
}

function renderizarFavoritos() {
    favsList.innerHTML = "";
    if (favoritos.length === 0) {
        favsEmpty.style.display = "block";
        return;
    }

    favsEmpty.style.display = "none";

    favoritos.forEach(pet => {
        const item = document.createElement("li");

        item.innerHTML = `
            <strong>${pet.nome}</strong><br>
            ${pet.especie} • ${pet.idade}
            <br><br>
            <button class="btn btn--ghost" onclick="removerFavorito('${pet.petId}')">Remover</button>
            <button class="btn btn--adopt" onclick="adotar('${pet.id}')">Adote ❤️‍🩹</button>
        `;

        favsList.appendChild(item);
    });
}

async function addFavorito(id) {
    const pet = pets.find(item => item.id === id);

    if (!pet) return;

    const jaTem = favoritos.some(item => item.petId === id);

    if (jaTem) return;

    try {
        await enviar(`${API_URL}/favoritos`, {
            petId: pet.id,
            nome: pet.nome,
            especie: pet.especie,
            porte: pet.porte,
            idade: pet.idade,
            foto: pet.foto,
            descricao: pet.descricao,
            adotado: pet.adotado
        });
        favoritos = await carregarFavoritos();
    } catch (error) {
        mostrarFeedback("Não foi possível adicionar favorito.", "erro");
        return;
    }

    renderizarFavoritos();
    atualizarEstatisticas();
    mostrarFeedback(`${pet.nome} foi adicionado aos favoritos!`);
}

async function removerFavorito(petId) {
    const pet = favoritos.find(item => item.petId === petId);

    try {
        await excluir(`${API_URL}/favoritos/${pet.id}`);
        favoritos = await carregarFavoritos();
    } catch (error) {
        mostrarFeedback("Não foi possível remover o favorito.", "erro");
        return;
    }

    renderizarFavoritos();
    renderizarPets();
    atualizarEstatisticas();

    if (pet) {
        mostrarFeedback(`${pet.nome} foi removido dos favoritos.`);
    }
}

async function adotar(id) {
    const pet = favoritos.find(item => item.id === id);

    if (!pet) return;

    try {
        await atualizar(`${API_URL}/pets/${pet.petId}`, {
            id: pet.petId,
            nome: pet.nome,
            especie: pet.especie,
            porte: pet.porte,
            idade: pet.idade,
            foto: pet.foto,
            descricao: pet.descricao,
            adotado: true
        });
        pets = await carregarPets();
    } catch (error) {
        mostrarFeedback("Não foi possível adotar", "erro");
        return;
    }

    try {
        await excluir(`${API_URL}/favoritos/${pet.id}`);
        favoritos = await carregarFavoritos();
    } catch (error) {
        mostrarFeedback("Não foi possível remover o favorito antes da adoção.", "erro");
        return;
    }
    
    try {
        await enviar(`${API_URL}/adotados`, {
            petId: pet.petId,
            nome: pet.nome,
            especie: pet.especie,
            porte: pet.porte,
            idade: pet.idade,
            foto: pet.foto,
            descricao: pet.descricao,
            adotado: true
        });
        adotados = await carregarAdotados();
    } catch (error) {
        mostrarFeedback("Não foi possível adotar", "erro");
    }

    renderizarFavoritos();
    renderizarPets();
    atualizarEstatisticas();

    mostrarFeedback(`${pet.nome} foi adotado! 😍.`);
}

window.addFavorito = addFavorito;
window.removerFavorito = removerFavorito;


// AREA DE EVENTOS (a maioria vai ser botao)

btnLimpar.addEventListener("click", () => {
    filtroEspecie.value = "";
    filtroPorte.value = "";
    filtroIdade.value = "";

    renderizarPets();
});

btnAbrirFavs.addEventListener("click", () => {
    sidebar.classList.add("open");
    sidebarOverlay.hidden = false;
});

btnFecharFavs.addEventListener("click", () => {
    sidebar.classList.remove("open");
    sidebarOverlay.hidden = true;
    window.location.reload();
});

sidebarOverlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    sidebarOverlay.hidden = true;
    window.location.reload();
});

btnAbrirCadastro.addEventListener("click", abrirModal);
btnFecharModal.addEventListener("click", fecharModal);

modalOverlay.addEventListener("click", (event) => {
    if(event.target === modalOverlay){
        fecharModal();
    }
})

formPet.addEventListener("submit", executarCadastroOuEdicao);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        if (modalOverlay && !modalOverlay.hidden) {
            fecharModal();
        }
        if (sidebar && sidebar.classList.contains("open")) {
            sidebar.classList.remove("open");
            if (sidebarOverlay) sidebarOverlay.hidden = true;
        }
    }
});

if (filtroEspecie) filtroEspecie.addEventListener("change", renderizarPets);
if (filtroPorte) filtroPorte.addEventListener("change", renderizarPets);
if (filtroIdade) filtroIdade.addEventListener("change", renderizarPets);

function renderizarPets() {
    if (!petsGrid) return;

    petsGrid.innerHTML = "";

    const especieSelecionada = filtroEspecie ? filtroEspecie.value : "";
    const porteSelecionado = filtroPorte ? filtroPorte.value : "";
    const idadeSelecionada = filtroIdade ? filtroIdade.value : "";

    const petsFiltrados = pets
    .filter(pet => !pet.adotado)
    .filter(pet => !especieSelecionada || pet.especie === especieSelecionada)
    .filter(pet => !porteSelecionado || pet.porte === porteSelecionado)
    .filter(pet => !idadeSelecionada || pet.idade === idadeSelecionada);

    if (petsFiltrados.length === 0) {
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    petsFiltrados.forEach(pet => {
        const ehFavorito = favoritos.some(fav => fav.petId === pet.id);
        const card = gerarCard(pet, ehFavorito);
        petsGrid.appendChild(card);
    });
}

async function alternarFavoritoCard(id){
    const jaEhFavorito = favoritos.some(fav => fav.petId === id);

    if(jaEhFavorito){
        await removerFavorito(id);
    }else{
        await addFavorito(id);
    }
    renderizarPets();
}

iniciarAPP();


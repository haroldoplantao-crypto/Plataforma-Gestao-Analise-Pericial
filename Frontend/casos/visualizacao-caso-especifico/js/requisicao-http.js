const tabelaContainer = document.querySelector('#tabela-corpo');
console.log(tabelaContainer)

// Get id from url
const urlSerachParams = new URLSearchParams(window.location.search)
const casoId = urlSerachParams.get("id")
// console.log(postId);

async function getIndividualCaso(){
    try{
        const url = `http://localhost:5000/api/casos/${casoId}`;
        const response = await fetch(url, {
            headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const caso = await response.json()
        // console.log(caso);
        window.document.title = `${caso.nome}`
        
        tabelaContainer.innerHTML = templateCaso(caso)
        
    }
    catch{
        console.log('Erro');
        
    }
}

function templateCaso(caso) {

    let data = caso.data.slice(0, 10).split("-");
    let dataFormatada = `${data[2]}/${data[1]}/${data[0]}`;
    let descricao = caso.descricao;

    if (descricao.length > 200){
        descricao = descricao.slice(0, 200);
        descricao += ' ...';
    }

    return `<tr>
                <td class="titulo-caso">${caso.nome}</td>
                <td class="descricao-caso">${descricao}</td>
                <td class="tipo-caso">${caso.tipo}</td>
                <td class="status-caso"><span class="badge status-${caso.status.toLowerCase().replace(" ", "-")}">${caso.status}</span></td>
                <td class="data-abertura-caso">${dataFormatada}</td>
                <td class="perito-caso">${caso.peritoResponsavel?.nome || caso.peritoResponsavel || "Sem perito"}</td>
            </tr>`;
}

// Executa a função após o DOM estar carregado
document.addEventListener('DOMContentLoaded', () => {
    getIndividualCaso();
});
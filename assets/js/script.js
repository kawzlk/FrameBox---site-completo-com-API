async function procura() {
    item = document.getElementById('inputBusca').value;

    await fetch(`https://api.tvmaze.com/search/shows?q=${item}`)
    .then(response => response.json())
    .then(info => {
        infoF = info;
        
        if (infoF) {
            document.querySelectorAll('.resultadobusca').forEach(elemento => elemento.remove());
            const itemCatalog = document.getElementById('catalogoGrid');

            infoF.forEach(show => { 
                const nome = show.show.name;
                const generos = show.show.genres;
                const status = show.show.status;
                const notas = show.show.rating.average;
                const imagem = show.show.image.medium;
                const link = show.show.url

                itemCatalog.innerHTML += `
                    <div class="resultadobusca col-2 mb-4">
                        <div class="card bg-dark text-white border-secondary shadow">
                            <a href="${link}" target="_blank" rel="noopener noreferrer">
                                <img src="${imagem}" class="card-img-top" alt="Cartaz de ${nome}">
                            </a>
                            <div class="card-body p-2">
                                <p class="mb-1"><strong>Nome:</strong> ${nome}</p>
                                <p class="mb-1"><strong>Gêneros:</strong> ${generos}</p>
                                <p class="mb-1"><strong>Status:</strong> ${status}</p>
                                <p class="mb-0"><strong>Notas:</strong> ${notas ?? 'Sem nota'}</p>
                            </div>
                        </div>
                    </div>
                    `

                document.getElementById('inputBusca').value=""
            });
        }
    })
    .catch(error =>{
        alert('Erro na busca do filme');
        return;
    });
}
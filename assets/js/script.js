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
                <div class="resultadobusca col-3">
                    <a href="${link}" target="_blank" rel="noopener noreferrer"><img src="${imagem}" alt="Cartaz de ${nome}"></a>
                    <p>Nome: ${nome}</p>
                    <p>Generos: ${generos}</p>
                    <p>Status: ${status}</p>
                    <p>Notas: ${notas}</p>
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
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

                itemCatalog.innerHTML += `
                <div class="resultadobusca col-3">
                    <img src="${imagem}" alt="Cartaz de ${nome}">
                    <p>Nome: ${nome}</p>
                    <p>Generos: ${generos}</p>
                    <p>Status: ${status}</p>
                    <p>Notas: ${notas}</p>
                </div>
                `
            });
        }
    })
    .catch(error =>{
        alert('Erro na busca do filme');
        return;
    });
}
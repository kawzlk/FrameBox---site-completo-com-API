async function procura() {
    const item = document.getElementById('inputBusca').value.trim();
    if (!item) return;

    await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(item)}`)
    .then(response => response.json())
    .then(info => {
        const infoF = info;

        if (infoF) {
            document.querySelectorAll('.resultadobusca').forEach(elemento => elemento.remove());
            const itemCatalog = document.getElementById('catalogoGrid');

            infoF.forEach(itemApi => {
                const s = itemApi.show;
                if (!s) return;

                const nome = s.name || 'Sem título';
                const link = s.url || '#';
                const imagem = s.image?.medium || s.image?.original || 'https://via.placeholder.com/210x295?text=Sem+Capa';
                const status = s.status || '';
                const notas = s.rating?.average;
                const generos = Array.isArray(s.genres) ? s.genres.join(',') : (s.genres || '');

                const generosLimpos = String(generos || '')
                    .split(',')
                    .map(g => g.trim())
                    .filter(Boolean)
                    .slice(0, 3);

                const htmlGeneros = generosLimpos
                    .map(g => `<span class="catalogo-tag">${g}</span>`)
                    .join('');

                const semNota = !notas || String(notas).trim().toLowerCase() === 'sem nota';
                const textoNota = semNota ? 'Sem nota' : `★ ${notas}`;
                const classeNota = semNota ? 'catalogo-badge catalogo-nota sem-nota' : 'catalogo-badge catalogo-nota';

                const statusTexto = String(status || '').trim();
                const isRunning = statusTexto.toLowerCase() === 'running';
                const classeStatus = isRunning ? 'catalogo-badge catalogo-status running' : 'catalogo-badge catalogo-status';

                itemCatalog.innerHTML += `
                  <div class="resultadobusca col-6 col-md-4 col-lg-2 mb-4">
                    <article class="catalogo-card">
                      <div class="catalogo-capa-box">
                        <a href="${link}" target="_blank" rel="noopener noreferrer">
                          <img src="${imagem}" alt="Cartaz de ${nome}">
                        </a>
                        <span class="${classeNota}">${textoNota}</span>
                        ${statusTexto ? `<span class="${classeStatus}">${statusTexto}</span>` : ''}
                      </div>

                      <div class="catalogo-corpo">
                        <a href="${link}" target="_blank" rel="noopener noreferrer" class="catalogo-titulo-link" title="${nome}">
                          <h6 class="catalogo-titulo">${nome}</h6>
                        </a>
                        <div class="catalogo-generos">${htmlGeneros}</div>
                      </div>
                    </article>
                  </div>
                `;
            });

            document.getElementById('inputBusca').value = '';
        }
    })
    
    .catch(error => {
        console.error(error);
        alert('Erro na busca do filme');
    });
}
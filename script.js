const container = document.getElementById('card-heroi');


async function buscarHeroi(id) {
  container.innerHTML = '<p>Buscando dados na API...</p>';

  const resposta = await fetch(`https://akabab.github.io/superhero-api/api/id/${id}.json`);
  const heroi = await resposta.json();

  container.innerHTML = `
    <div class="card">
      <img src="${heroi.images.md}" alt="${heroi.name}">
      <h2>${heroi.name}</h2>
      <p><strong>Nome Real:</strong> ${heroi.biography.fullName || 'Desconhecido'}</p>
      <p><strong>Editora:</strong> ${heroi.biography.publisher}</p>
      <div class="stats">
        <p> Inteligência: ${heroi.powerstats.intelligence}</p>
        <p> Força: ${heroi.powerstats.strength}</p>
        <p> Velocidade: ${heroi.powerstats.speed}</p>
      </div>
    </div>
  `;
}

// Inicia carregando o Homem de Ferro (ID 346)
buscarHeroi(346);
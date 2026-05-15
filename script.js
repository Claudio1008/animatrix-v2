// REQUISITO 2: Estrutura de Dados (Memória) - Array de Objetos (Mantido)
const listaAnimes = [
    {
        nome: "One Piece",
        genero: "Aventura",
        nota: 9.8,
        censura: 12,
        episodios: 1100,
        linkImagem: "https://images.alphacoders.com/131/1312384.jpeg",
        resumo: "Luffy busca o tesouro lendário para se tornar o Rei dos Piratas.",
        curiosidade: "O autor planejou a série para durar apenas 5 anos originalmente."
    },
    {
        nome: "Attack on Titan",
        genero: "Ação/Drama",
        nota: 9.1,
        censura: 18,
        episodios: 88,
        linkImagem: "https://images.alphacoders.com/133/1333469.png",
        resumo: "A humanidade luta contra gigantes que devoram pessoas.",
        curiosidade: "Inspirado em um cliente bêbado que o autor encontrou em um café."
    },
    {
        nome: "Naruto Shippuden",
        genero: "Shonen",
        nota: 8.9,
        censura: 14,
        episodios: 500,
        linkImagem: "https://images.alphacoders.com/605/605592.jpg",
        resumo: "Um jovem ninja busca o sonho de se tornar o líder de sua vila.",
        curiosidade: "O restaurante de Ramen favorito dele existe na vida real."
    }
];

function carregarCatalogo() {
    const container = document.getElementById("container-animes");
    
    // REQUISITO 3: let para estados que mudam (Idade do Usuário)
    let idadeUsuario = parseInt(document.getElementById("idadeUsuario").value);
    
    container.innerHTML = ""; 

    listaAnimes.forEach(anime => {
        // REQUISITO 3: Operador Ternário (Cor da borda baseada na nota)
        const classeBorda = anime.nota > 9 ? "destaque-ouro" : "destaque-comum";

        // REQUISITO 3: Porta Lógica (&&) para Classe Premium
        const isPremium = (anime.nota > 9 && anime.episodios > 100) ? "premium" : "";

        // REQUISITO: Dinâmica de Aula (Censura / Blur)
        const censurado = idadeUsuario < anime.censura;
        
        // Se estiver censurado, aplicamos a classe blur-effect e exibimos o alerta
        const classeBlur = censurado ? "blur-effect" : "";
        const conteudoRestrito = censurado ? "<div class='alerta'>🛑 CONTEÚDO RESTRITO (IDADE)</div>" : "";

        container.innerHTML += `
            <div class="card ${classeBorda} ${isPremium}">
                <div class="media-content ${classeBlur}">
                    <div class="image-container">
                        <img src="${anime.linkImagem}" alt="${anime.nome}">
                    </div>
                    <h3>${anime.nome}</h3>
                    <p><strong>Gênero:</strong> ${anime.genero} | <strong>Nota:</strong> ⭐ ${anime.nota}</p>
                    <p class="resumo-texto"><strong>Sinopse:</strong> ${anime.resumo}</p>
                </div>
                ${conteudoRestrito}
                <div class="curiosidade">
                    <strong>💡 Você sabia?</strong> ${anime.curiosidade}
                </div>
            </div>
        `;
    });
}

// Inicia a página
carregarCatalogo();
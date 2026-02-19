// Light pastel colors for types
const typeColors = {
    fire: "#FFB3B3",
    water: "#B3D9FF",
    grass: "#B3FFB3",
    electric: "#FFFFB3",
    psychic: "#E6B3FF",
    ice: "#B3FFFF",
    dragon: "#FFD9B3",
    dark: "#D9D9D9",
    fairy: "#FFCCE6",
    flying: "#CCEBFF",
    bug: "#D9FFB3",
    rock: "#E6D9B3",
    ghost: "#E6E6FF",
    steel: "#CCCCCC",
    normal: "#F2F2F2",
    ground: "#D9C2A0",
    poison: "#E6B3FF",
    fighting: "#FF9999"
};

// Get Pokémon name from URL
const params = new URLSearchParams(window.location.search);
const pokiname = params.get('name');
if (!pokiname) {
    document.getElementById("pokemonDetails").innerHTML = "<p>No Pokémon selected!</p>";
} else {
    const pokemonName = pokiname.toLowerCase();
    const container = document.getElementById("pokemonDetails");

    async function pokemonDetails(){
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
            if (!response.ok) throw new Error("Pokémon not found");

            const data = await response.json();

            // Types badges
            const typesHTML = data.types.map(t => 
                `<span class="type-badge" style="background-color:${typeColors[t.type.name] || '#888'}">
                    ${t.type.name.toUpperCase()}
                </span>`
            ).join("");

            // Stats
            const statsHTML = data.stats.map(stat => 
                `<div class="stat">${stat.stat.name.toUpperCase()}: ${stat.base_stat}</div>`
            ).join("");

            // Abilities
            const abilitiesHTML = data.abilities.map(a =>
                `<div class="stat">Ability: ${a.ability.name}</div>`
            ).join("");

            container.style.backgroundColor = typeColors[data.types[0].type.name] || '#fff';
            container.innerHTML = `
                <h2>${data.name.toUpperCase()}</h2>
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <div>${typesHTML}</div>
                <p>HP: ${data.base_experience}</p>
                <p>Height: ${data.height / 10} m</p>
                <p>Weight: ${data.weight / 10} kg</p>
                <h3>Stats:</h3>
                ${statsHTML}
                <h3>Abilities:</h3>
                ${abilitiesHTML}
            `;
        } catch(err) {
            container.innerHTML = `<p>Error: ${err.message}</p>`;
            console.error(err);
        }
    }

    pokemonDetails();
}

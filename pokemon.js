const type = {
    fire: "#FFB3B3",      // light red
    water: "#B3D9FF",     // light blue
    grass: "#B3FFB3",     // light green
    electric: "#FFFFB3",  // pale yellow
    psychic: "#E6B3FF",   // light purple
    ice: "#B3FFFF",       // light cyan
    dragon: "#FFD9B3",    // light orange
    dark: "#D9D9D9",      // light gray
    fairy: "#FFCCE6",     // soft pink
    flying: "#CCEBFF",    // very light sky blue
    bug: "#D9FFB3",       // soft lime green
    rock: "#E6D9B3",      // light brown/tan
    ghost: "#E6E6FF",     // soft lavender
    steel: "#CCCCCC",     // light silver
    normal: "#F2F2F2", 
    ground: "#D9C2A0" ,   // off-white
    poison: "#E6B3FF",    // light purple
    fighting: "#FF9999",  // light red
};



export class Pokemon{
    constructor(name,type,hp,imgUrl){
        this.name=name;
        this.type=type;
        this.hp=hp;
        this.imgUrl=imgUrl; 
    }
    createCard(){
        const card = document.createElement("div");
        card.classList.add("pokemon-card")
        card.style.backgroundColor=type[this.type]
        card.innerHTML=` 
            <img src="${this.imgUrl}" alt="the image did not work bro" class="pokemon-img">
            <h3> ${this.name}</h3>
            <p>hp:${this.hp}</p>
            <p>type:${this.type}</p>
        ` 
        card.addEventListener("click",()=>{
            window.location.href=`details.html?name=${this.name}`
        })


        document.getElementById("pokemonList").appendChild(card);
    }
 
}
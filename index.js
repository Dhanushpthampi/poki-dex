
import { Pokemon } from "./pokemon.js"

let pokemonList= document.getElementById("pokemonList")
async function GetPokemonList(){
   await fetch("https://pokeapi.co/api/v2/pokemon/?limit=100&offset=0")
    .then(response=>response.json())
    .then(data=>{ 
        for(let pokemon of data.results){ 
            fetch(pokemon.url)
            .then(response=>response.json())
            .then(data=>{
                let poke = new Pokemon(data.name,data.types[0].type.name,data.base_experience,data.sprites.front_default)
                poke.createCard();  
            }) 
        } 
    })
    .catch(error=>{
        console.error("bro we are getting ",error)
    })
} 
GetPokemonList();


































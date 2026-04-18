import { Cache, CacheEntry } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    #cache: Cache
    constructor() {
        this.#cache = new Cache(300)
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        let url = PokeAPI.baseURL + "/location/"
        if (pageURL !== undefined && pageURL !== "") {
            url = pageURL
            let cached = this.#cache.get(url) as ShallowLocations
            if (cached !== undefined) {
                console.log("These entries were retrieved from cache!\n")
                return cached
            }
        }


        const response = await fetch(url);
        if (!response.ok) {
            console.log(`Response status: ${response.status}`)
        }

        const result: ShallowLocations = await response.json();
        this.#cache.add(url, result)
        //console.log(result);
        return result
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = PokeAPI.baseURL + "/location-area/" + locationName
        console.log(url)

        let cached = this.#cache.get(url) as Location
        if (cached !== undefined) {
            console.log("These entries were retrieved from cache!\n")
            return cached
        }
        const response = await fetch(url);
        if (!response.ok) {
            console.log(`Response status: ${response.status}`)
        }

        const result: Location = await response.json();
        //console.log(result);
        return result
        // implement this
    }

    async fetchPokemon(pokemonName: string): Promise<PokemonResults> {
        const url = PokeAPI.baseURL + "/pokemon/" + pokemonName
        console.log(url)

        let cached = this.#cache.get(url) as PokemonResults
        if (cached !== undefined) {
            console.log("These entries were retrieved from cache!\n")
            return cached
        }
        const response = await fetch(url);
        if (!response.ok) {
            console.log(`Response status: ${response.status}`)

        }
        const result: PokemonResults = await response.json();
        //console.log(result);
        return result
        // implement this
    }
}



export type Location = {
    encounter_method_rates: Array<{
        encounter_method: {
            name: string
            url: string
        }
        version_details: Array<{
            rate: number
            version: {
                name: string
                url: string
            }
        }>
    }>
    game_index: number
    id: number
    location: {
        name: string
        url: string
    }
    name: string
    names: Array<{
        language: {
            name: string
            url: string
        }
        name: string
    }>
    pokemon_encounters: Array<Pokemon>
}

export type Pokemon = {
    pokemon: {
        name: string
        url: string
    }
    version_details: Array<{
        encounter_details: Array<{
            chance: number
            condition_values: Array<any>
            max_level: number
            method: {
                name: string
                url: string
            }
            min_level: number
        }>
        max_chance: number
        version: {
            name: string
            url: string
        }
    }>
}



export type ShallowLocations = {
    count: number
    next: string
    previous: string
    results: ShallowLocation[]
}

export type ShallowLocation = {
    name: string
    url: string
}

export type PokemonResults = {
    abilities: Array<{
        ability: {
            name: string
            url: string
        }
        is_hidden: boolean
        slot: number
    }>
    base_experience: number
    cries: {
        latest: string
        legacy: string
    }
    forms: Array<{
        name: string
        url: string
    }>
    game_indices: Array<{
        game_index: number
        version: {
            name: string
            url: string
        }
    }>
    height: number
    held_items: Array<{
        item: {
            name: string
            url: string
        }
        version_details: Array<{
            rarity: number
            version: {
                name: string
                url: string
            }
        }>
    }>
    id: number
    is_default: boolean
    location_area_encounters: string
    moves: Array<{
        move: {
            name: string
            url: string
        }
        version_group_details: Array<{
            level_learned_at: number
            move_learn_method: {
                name: string
                url: string
            }
            order?: number
            version_group: {
                name: string
                url: string
            }
        }>
    }>
    name: string
    order: number
    past_abilities: Array<{
        abilities: Array<{
            ability: any
            is_hidden: boolean
            slot: number
        }>
        generation: {
            name: string
            url: string
        }
    }>
    past_stats: Array<{
        generation: {
            name: string
            url: string
        }
        stats: Array<{
            base_stat: number
            effort: number
            stat: {
                name: string
                url: string
            }
        }>
    }>
    past_types: Array<any>
    species: {
        name: string
        url: string
    }
    sprites: {
        back_default: string
        back_female: any
        back_shiny: string
        back_shiny_female: any
        front_default: string
        front_female: any
        front_shiny: string
        front_shiny_female: any
        other: {
            dream_world: {
                front_default: string
                front_female: any
            }
            home: {
                front_default: string
                front_female: any
                front_shiny: string
                front_shiny_female: any
            }
            "official-artwork": {
                front_default: string
                front_shiny: string
            }
            showdown: {
                back_default: string
                back_female: any
                back_shiny: string
                back_shiny_female: any
                front_default: string
                front_female: any
                front_shiny: string
                front_shiny_female: any
            }
        }
        versions: {
            "generation-i": {
                "red-blue": {
                    back_default: string
                    back_gray: string
                    back_transparent: string
                    front_default: string
                    front_gray: string
                    front_transparent: string
                }
                yellow: {
                    back_default: string
                    back_gray: string
                    back_transparent: string
                    front_default: string
                    front_gray: string
                    front_transparent: string
                }
            }
            "generation-ii": {
                crystal: {
                    back_default: string
                    back_shiny: string
                    back_shiny_transparent: string
                    back_transparent: string
                    front_default: string
                    front_shiny: string
                    front_shiny_transparent: string
                    front_transparent: string
                }
                gold: {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                    front_transparent: string
                }
                silver: {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                    front_transparent: string
                }
            }
            "generation-iii": {
                emerald: {
                    front_default: string
                    front_shiny: string
                }
                "firered-leafgreen": {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
                "ruby-sapphire": {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
            }
            "generation-iv": {
                "diamond-pearl": {
                    back_default: string
                    back_female: any
                    back_shiny: string
                    back_shiny_female: any
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
                "heartgold-soulsilver": {
                    back_default: string
                    back_female: any
                    back_shiny: string
                    back_shiny_female: any
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
                platinum: {
                    back_default: string
                    back_female: any
                    back_shiny: string
                    back_shiny_female: any
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
            }
            "generation-ix": {
                "scarlet-violet": {
                    front_default: string
                    front_female: any
                }
            }
            "generation-v": {
                "black-white": {
                    animated: {
                        back_default: string
                        back_female: any
                        back_shiny: string
                        back_shiny_female: any
                        front_default: string
                        front_female: any
                        front_shiny: string
                        front_shiny_female: any
                    }
                    back_default: string
                    back_female: any
                    back_shiny: string
                    back_shiny_female: any
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
            }
            "generation-vi": {
                "omegaruby-alphasapphire": {
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
                "x-y": {
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
            }
            "generation-vii": {
                icons: {
                    front_default: string
                    front_female: any
                }
                "ultra-sun-ultra-moon": {
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
            }
            "generation-viii": {
                "brilliant-diamond-shining-pearl": {
                    front_default: string
                    front_female: any
                }
                icons: {
                    front_default: string
                    front_female: any
                }
            }
        }
    }
    stats: Array<{
        base_stat: number
        effort: number
        stat: {
            name: string
            url: string
        }
    }>
    types: Array<{
        slot: number
        type: {
            name: string
            url: string
        }
    }>
    weight: number
}
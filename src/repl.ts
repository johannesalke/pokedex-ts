import { createInterface, type Interface } from "readline";
import { PokeAPI, type PokemonResults } from "./pokeapi.js";



export function cleanInput(input: string): string[] {

    var splitInput: string[] = input.toLowerCase().trim().split(" ")

    /*for (let i = 0; i < splitInput.length; i++) {
        splitInput[i] = splitInput[i].trim()
    }*/
    splitInput = splitInput.filter((item) => item !== "")

    return splitInput
}

export function startREPL() {
    let state = initState()

    state.rl.prompt()
    state.rl.on("line", async (input) => {
        if (input.length === 0) {
            state.rl.prompt()
            return;
        }
        const inputWords = cleanInput(input)
        //console.log("Your command was:", inputWords[0])

        let commands = getCommands()
        let cmd = commands[inputWords[0]]
        if (!cmd) {
            console.log("unknown command")
            state.rl.prompt()
            return;
        }
        try {
            if (inputWords.length === 0) {
                await cmd.callback(state);
            } else {
                await cmd.callback(state, inputWords[1]);
            }

        } catch (e) {
            console.log(e);
        }
        state.rl.prompt()
    })

}

///////////| State |///////////////
export type State = {
    rl: Interface
    commands: Record<string, CLICommand>
    api: PokeAPI
    nextLocationURL: string
    previousLocationURL: string
    pokedex: Record<string, PokemonResults>
}

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    const commands = getCommands()
    var state: State = {
        rl: rl,
        commands: commands,
        api: new (PokeAPI),
        nextLocationURL: "",
        previousLocationURL: "",
        pokedex: {}
    }

    return state
}

///////////////| Setting up the structs and objects organizing commands |////////////////

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;//(commands: Record<string, CLICommand>) => void;
};

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Lists location names, paginated",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Lists previous location names",
            callback: commandMapBack,
        },
        explore: {
            name: "explore",
            description: "Explore a location by name",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Catch a pokemon",
            callback: commandCatch,
        },
        pokedex: {
            name: "pokedex",
            description: "Display caught pokemon",
            callback: commandPokedex,
        },
        // can add more commands here
    };
}


commandExplore


///////////////| Defining the commands themselves |////////////////

export async function commandExit(state: State) {
    console.log("Closing the Pokedex... Goodbye!")
    state.rl.close()
    process.exit(0)
};

export async function commandHelp(state: State) {
    console.log(`
Welcome to the Pokedex!
Usage:
        `)
    const commands = state.commands
    for (let n in commands) {
        let cmd = commands[n]
        console.log(`${cmd.name}:`, cmd.description,)
    }
    console.log("\n")


}

export async function commandMap(state: State) {
    let response = await state.api.fetchLocations(state.nextLocationURL)
    state.nextLocationURL = response.next
    state.previousLocationURL = response.previous
    for (let location of response.results) {
        console.log(location.name + "-area")
    }

}

export async function commandMapBack(state: State) {
    let response = await state.api.fetchLocations(state.previousLocationURL)
    state.nextLocationURL = response.next
    state.previousLocationURL = response.previous
    for (let location of response.results) {
        console.log(location.name + "-area")
    }

}

export async function commandExplore(state: State, ...args: string[]) {
    console.log(args[0])
    let response = await state.api.fetchLocation(args[0])
    console.log(`Exploring ${args[0]}`)
    for (let pokemon_info of response.pokemon_encounters) {
        console.log(pokemon_info.pokemon.name)
    }

}

export async function commandCatch(state: State, ...args: string[]) {
    let response = await state.api.fetchPokemon(args[0])
    console.log(`Throwing a Pokeball at ${args[0]}...`)
    let baseXP = response.base_experience;
    let successRate = 100 / (baseXP + 100)
    if (Math.random() <= successRate) {
        let success = true
        console.log(`Success! You caught ${args[0]}!`)
    } else {
        let success = false
        console.log(`${args[0]} escaped ...`)
    }

}

export async function commandPokedex(state: State) {
    console.log("Your Pokemon:")
    for (let key in state.pokedex) {
        const pokemon = state.pokedex[key]
        console.log(" -", pokemon.name)
    }

}
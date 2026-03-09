const BASE_URL = 'https://pokeapi.co/api/v2'
const POKEMON_LIMIT = 10

interface PokemonTypes {
  type: {
    name: string
    url: string
  }
}

type PokemonType = {
  name: string
  url: string
}

export interface Pokemon {
  name: string
  url: string
  types: PokemonTypes[]
}

export interface PokemonResponse {
  count: number
  next: string | null
  previous: string | null
  results: Pokemon[]
}

export const getPokemonDetails = async (
  pokemon: Pokemon,
): Promise<Pokemon | undefined> => {
  try {
    const response = await fetch(pokemon.url)
    const details = await response.json()
    return {
      name: pokemon.name,
      url: details.sprites.front_default,
      types: details.types,
    }
  } catch (error) {
    console.error(`Error fetching details:`, error)
    return undefined
  }
}

export const getPokemons = async () => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${POKEMON_LIMIT}`)
    const data: PokemonResponse = await response.json()
    const pokemons = data.results

    const detailedPokemons = await Promise.all(
      pokemons.map(async (pokemon: Pokemon) => {
        const details = await getPokemonDetails(pokemon)

        return details
      }),
    )

    return detailedPokemons.filter(
      (pokemon): pokemon is Pokemon => pokemon !== undefined,
    )
  } catch (error) {
    console.error('Error fetching pokemons:', error)
  }
}

export interface PokemonDetails {
  name: string
  height: number
  weight: number
  types: PokemonType[]
  abilities: string[]
}

export const getPokemonDetailsByName = async (
  name: string,
): Promise<PokemonDetails | undefined> => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${name.toLowerCase()}`)
    const details = await response.json()

    const abilities = details.abilities?.map(
      (ability: any) => ability.ability.name,
    )

    const types = details.types?.map((type: any) => type.type)

    return {
      name: details.name,
      height: details.height,
      weight: details.weight,
      types,
      abilities,
    }
  } catch (error) {
    console.log(error)
  }
}

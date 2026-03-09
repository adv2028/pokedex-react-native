import type { PokemonDetails } from '@/services/pokemons'
import { getPokemonDetailsByName } from '@/services/pokemons'
import { useEffect, useState } from 'react'

function useGetPokemonDetails(name: string) {
  const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails>()

  const fetchPokemonDetails = async (name: string) => {
    if (!name) return
    const details = await getPokemonDetailsByName(name)

    if (details) {
      setPokemonDetails(details)
    }
  }

  useEffect(() => {
    if (!name) return
    const normalizedName = Array.isArray(name) ? name[0] : name
    fetchPokemonDetails(normalizedName)
  }, [name])

  return { details: pokemonDetails }
}

export default useGetPokemonDetails

import type { Pokemon } from '@/services/pokemons'
import { getPokemons } from '@/services/pokemons'
import { useEffect, useState } from 'react'

function useGetPokemons() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([])

  const fetchPokemons = async () => {
    const pokemons = await getPokemons()
    if (pokemons) {
      setPokemons(pokemons)
    }
  }

  useEffect(() => {
    fetchPokemons()
  }, [])

  return { pokemons }
}

export default useGetPokemons

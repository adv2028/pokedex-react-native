import useGetPokemonDetails from '@/hooks/useGetPokemonDetails'
import { useLocalSearchParams } from 'expo-router/build/hooks'
import { Button, ScrollView, Text, View } from 'react-native'

export default function Details() {
  const params = useLocalSearchParams<{ name: string }>()
  const { details } = useGetPokemonDetails(params.name)

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 10 }}>
      <Text>{params.name}</Text>
      {details && (
        <View>
          <Text>Types: {details.types.map((type) => type.name)}</Text>
          <Text>
            Abilities: {details.abilities?.join(', ') ?? 'No abilities'}
          </Text>
          <Text>Height: {details.height}</Text>
          <Text>Weight: {details.weight}</Text>
        </View>
      )}
      <Button title="Close" />
    </ScrollView>
  )
}

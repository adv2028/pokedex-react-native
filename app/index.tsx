import { colorsByType, defaultCardBackgroundColor } from '@/constants/colors'
import useGetPokemons from '@/hooks/useGetPokemons'
import { Link } from 'expo-router'
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'

export default function Index() {
  const { pokemons } = useGetPokemons()

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 10 }}>
      {pokemons.map((pokemon) => (
        <Link
          key={pokemon.name}
          href={{ pathname: '/details', params: { name: pokemon.name } }}
          style={{
            backgroundColor:
              colorsByType[pokemon.types[0]?.type.name] + 50 ||
              defaultCardBackgroundColor,
            borderRadius: 20,
            padding: 20,
          }}
        >
          <View key={pokemon.name}>
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>{pokemon.types[0]?.type.name}</Text>
            <Image source={{ uri: pokemon.url }} style={styles.image} />
          </View>
        </Link>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  image: {
    width: 100,
    height: 100,
  },
  type: {
    color: '#555',
    textAlign: 'center',
  },
})

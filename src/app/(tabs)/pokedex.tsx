import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { usePokemonDetail, usePokemonInfinite } from "../hooks/useGetPokemons";

const PokemonDetail = ({
  name,
  visible,
  onClose,
}: {
  name: string;
  visible: boolean;
  onClose: () => void;
}) => {
  const { data, isLoading, isError } = usePokemonDetail(name);

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {isLoading ? (
            <ActivityIndicator size="large" color="#007AFF" />
          ) : isError || !data ? (
            <Text>Error al cargar detalles</Text>
          ) : (
            <>
              <Text style={styles.modalTitle}>{data.name.toUpperCase()}</Text>
              {data.sprites?.front_default ? (
                <Image
                  source={{ uri: data.sprites.front_default }}
                  style={styles.sprite}
                />
              ) : null}
              <Text>Altura: {data.height}</Text>
              <Text>Peso: {data.weight}</Text>
              <Text>
                Tipos: {data.types.map((t) => t.type.name).join(", ")}
              </Text>
            </>
          )}
          <TouchableOpacity
            style={[styles.button, { marginTop: 20 }]}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>Cerrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const PokeApiScreen = () => {
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);
  const {
    pokemonList,
    isLoading,
    isError,
    error,
    loadMore,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = usePokemonInfinite();

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Cargando Pokémons...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Error: {(error as Error).message}</Text>
        <TouchableOpacity style={styles.button} onPress={() => refetch()}>
          <Text style={styles.buttonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemonList}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => setSelectedPokemon(item.name)}
          >
            <Text style={styles.name}>{item.name.toUpperCase()}</Text>
            {/* <Text style={styles.url}>{item.url}</Text> */}
          </TouchableOpacity>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() =>
          isFetchingNextPage ? (
            <ActivityIndicator
              size="small"
              color="#007AFF"
              style={{ margin: 10 }}
            />
          ) : null
        }
        refreshing={isRefetching}
        onRefresh={refetch}
      />

      {selectedPokemon && (
        <PokemonDetail
          name={selectedPokemon}
          visible={!!selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  url: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  errorText: {
    color: "red",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 20,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  sprite: {
    width: 96,
    height: 96,
    marginBottom: 15,
  },
});

export default PokeApiScreen;

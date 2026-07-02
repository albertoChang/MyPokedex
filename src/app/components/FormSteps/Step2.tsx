import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { DISTRICTS, POKEMON_TYPES } from "./validation";

interface Step2Values {
  district: string;
  favoriteType: string;
}

interface Step2Props {
  values: Step2Values;
  errors: Partial<Record<keyof Step2Values, string>>;
  onChange: (field: keyof Step2Values, value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export default function Step2({
  values,
  errors,
  onChange,
  onBack,
  onSubmit,
}: Step2Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Preferencias</Text>

      <Text style={styles.label}>Distrito de origen</Text>
      <View style={styles.optionsWrap}>
        {DISTRICTS.map((district) => {
          const selected = values.district === district;
          return (
            <TouchableOpacity
              key={district}
              style={[styles.chip, selected && styles.chipSelected]}
              onPress={() => onChange("district", district)}
            >
              <Text
                style={[styles.chipText, selected && styles.chipTextSelected]}
              >
                {district}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {errors.district ? (
        <Text style={styles.error}>{errors.district}</Text>
      ) : null}

      <Text style={styles.label}>Tipo de Pokémon favorito</Text>
      <View style={styles.optionsWrap}>
        {POKEMON_TYPES.map((type) => {
          const selected = values.favoriteType === type;
          return (
            <TouchableOpacity
              key={type}
              style={[styles.chip, selected && styles.chipSelected]}
              onPress={() => onChange("favoriteType", type)}
            >
              <Text
                style={[styles.chipText, selected && styles.chipTextSelected]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {errors.favoriteType ? (
        <Text style={styles.error}>{errors.favoriteType}</Text>
      ) : null}

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary]}
          onPress={onBack}
        >
          <Text style={styles.buttonSecondaryText}>Atrás</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonPrimary]}
          onPress={onSubmit}
        >
          <Text style={styles.buttonText}>Finalizar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  label: {
    color: "#fff",
    marginBottom: 10,
    fontWeight: "600",
  },
  optionsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 6,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#1f2429",
    borderWidth: 1,
    borderColor: "#3a3f45",
  },
  chipSelected: {
    backgroundColor: "#ffd33d",
    borderColor: "#ffd33d",
  },
  chipText: {
    color: "#fff",
    fontWeight: "600",
  },
  chipTextSelected: {
    color: "#25292e",
  },
  error: {
    color: "#ff6b6b",
    marginBottom: 10,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonPrimary: {
    backgroundColor: "#ffd33d",
  },
  buttonSecondary: {
    backgroundColor: "#1f2429",
    borderWidth: 1,
    borderColor: "#3a3f45",
  },
  buttonText: {
    color: "#25292e",
    fontWeight: "bold",
    fontSize: 16,
  },
  buttonSecondaryText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

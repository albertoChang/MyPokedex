import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Step1Values {
  fullName: string;
  age: string;
  email: string;
}

interface Step1Props {
  values: Step1Values;
  errors: Partial<Record<keyof Step1Values, string>>;
  onChange: (field: keyof Step1Values, value: string) => void;
  onNext: () => void;
}

export default function Step1({
  values,
  errors,
  onChange,
  onNext,
}: Step1Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Datos Personales</Text>

      <Text style={styles.label}>Nombre completo</Text>
      <TextInput
        style={styles.input}
        placeholder="Ash Ketchum"
        placeholderTextColor="#8a8f98"
        value={values.fullName}
        onChangeText={(text) => onChange("fullName", text)}
      />
      {errors.fullName ? (
        <Text style={styles.error}>{errors.fullName}</Text>
      ) : null}

      <Text style={styles.label}>Edad</Text>
      <TextInput
        style={styles.input}
        placeholder="11"
        placeholderTextColor="#8a8f98"
        keyboardType="number-pad"
        value={values.age}
        onChangeText={(text) => onChange("age", text)}
      />
      {errors.age ? <Text style={styles.error}>{errors.age}</Text> : null}

      <Text style={styles.label}>Correo electrónico</Text>
      <TextInput
        style={styles.input}
        placeholder="ash@pokemon.com"
        placeholderTextColor="#8a8f98"
        keyboardType="email-address"
        autoCapitalize="none"
        value={values.email}
        onChangeText={(text) => onChange("email", text)}
      />
      {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={onNext}>
        <Text style={styles.buttonText}>Siguiente</Text>
      </TouchableOpacity>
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
    marginBottom: 6,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#1f2429",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#fff",
    borderWidth: 1,
    borderColor: "#3a3f45",
    marginBottom: 6,
  },
  error: {
    color: "#ff6b6b",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#ffd33d",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#25292e",
    fontWeight: "bold",
    fontSize: 16,
  },
});

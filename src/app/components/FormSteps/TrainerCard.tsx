import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTrainerStore } from "../../store/trainerStore";

interface TrainerCardProps {
  onReset: () => void;
}

export default function TrainerCard({ onReset }: TrainerCardProps) {
  const trainer = useTrainerStore((state) => state.trainer);

  if (!trainer) return null;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>Carnet de Entrenador</Text>
        <Text style={styles.trainerName}>{trainer.fullName}</Text>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Edad</Text>
          <Text style={styles.rowValue}>{trainer.age}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Correo</Text>
          <Text style={styles.rowValue}>{trainer.email}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Distrito</Text>
          <Text style={styles.rowValue}>{trainer.district}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Tipo favorito</Text>
          <Text style={styles.rowValue}>{trainer.favoriteType}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={onReset}>
        <Text style={styles.buttonText}>Registrar otro entrenador</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#ffd33d",
    borderRadius: 16,
    padding: 24,
  },
  badge: {
    color: "#25292e",
    fontWeight: "600",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  trainerName: {
    color: "#25292e",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(37,41,46,0.15)",
  },
  rowLabel: {
    color: "#25292e",
    fontWeight: "600",
  },
  rowValue: {
    color: "#25292e",
  },
  button: {
    backgroundColor: "#1f2429",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 24,
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

import { ScrollView, StyleSheet, Text, View } from "react-native";
import Step1 from "../components/FormSteps/Step1";
import Step2 from "../components/FormSteps/Step2";
import TrainerCard from "../components/FormSteps/TrainerCard";
import { useHandleProfile } from "../hooks/useHandleProfile";

export default function ProfileScreen() {
  const {
    trainer,
    step,
    values,
    errors,
    handleChange,
    handleNext,
    handleSubmit,
    handleReset,
    handleBack,
  } = useHandleProfile();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {trainer ? (
        <TrainerCard onReset={handleReset} />
      ) : (
        <>
          <Text style={styles.progress}>Paso {step} de 2</Text>
          {step === 1 ? (
            <Step1
              values={values}
              errors={errors}
              onChange={handleChange}
              onNext={handleNext}
            />
          ) : (
            <Step2
              values={values}
              errors={errors}
              onChange={handleChange}
              onBack={handleBack}
              onSubmit={handleSubmit}
            />
          )}
        </>
      )}
      <View style={styles.spacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#25292e",
  },
  content: {
    padding: 20,
  },
  progress: {
    color: "#8a8f98",
    marginBottom: 16,
    fontWeight: "600",
  },
  spacer: {
    height: 40,
  },
});

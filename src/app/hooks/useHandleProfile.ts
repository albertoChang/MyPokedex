import { useState } from "react";
import { step1Schema, step2Schema } from "../components/FormSteps/validation";
import { useTrainerStore } from "../store/trainerStore";

export interface FormValues {
  fullName: string;
  age: string;
  email: string;
  district: string;
  favoriteType: string;
}

const initialValues: FormValues = {
  fullName: "",
  age: "",
  email: "",
  district: "",
  favoriteType: "",
};

export const useHandleProfile = () => {
  const trainer = useTrainerStore((state) => state.trainer);
  const setTrainer = useTrainerStore((state) => state.setTrainer);
  const resetTrainer = useTrainerStore((state) => state.reset);

  const [step, setStep] = useState(1);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = async (
    schema: typeof step1Schema | typeof step2Schema,
    fields: (keyof FormValues)[],
  ) => {
    try {
      const subset = fields.reduce(
        (acc, field) => ({ ...acc, [field]: values[field] }),
        {},
      );
      await schema.validate(subset, { abortEarly: false });
      return true;
    } catch (validationError: any) {
      const nextErrors: Partial<Record<keyof FormValues, string>> = {};
      validationError.inner?.forEach((err: any) => {
        if (err.path) nextErrors[err.path as keyof FormValues] = err.message;
      });
      setErrors(nextErrors);
      return false;
    }
  };

  const handleNext = async () => {
    const isValid = await validate(step1Schema, ["fullName", "age", "email"]);
    if (isValid) {
      setErrors({});
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    const isValid = await validate(step2Schema, ["district", "favoriteType"]);
    if (isValid) {
      setErrors({});
      setTrainer(values);
    }
  };

  const handleReset = () => {
    resetTrainer();
    setValues(initialValues);
    setErrors({});
    setStep(1);
  };

  const handleBack = () => setStep(1);

  return {
    trainer,
    step,
    values,
    errors,
    handleChange,
    handleNext,
    handleSubmit,
    handleReset,
    handleBack,
  };
};

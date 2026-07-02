import * as yup from "yup";

export const step1Schema = yup.object({
  fullName: yup.string().trim().required("El nombre completo es obligatorio"),
  age: yup
    .number()
    .typeError("La edad debe ser un número")
    .required("La edad es obligatoria")
    .integer("La edad debe ser un número entero")
    .moreThan(10, "Debes ser mayor de 10 años"),
  email: yup
    .string()
    .trim()
    .required("El correo electrónico es obligatorio")
    .email("Ingresa un correo electrónico válido"),
});

export const step2Schema = yup.object({
  district: yup.string().required("Selecciona un distrito de origen"),
  favoriteType: yup.string().required("Selecciona un tipo de Pokémon favorito"),
});

export const DISTRICTS = ["Ate", "Breña", "Miraflores", "Kanto", "Johto"];

export const POKEMON_TYPES = ["Fuego", "Agua", "Planta"];

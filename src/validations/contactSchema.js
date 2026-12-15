
import { z } from "zod";

const SERVICES = [
  "diseno-personalizado",
  "linea-fina-geometria",
  "cover-up",
  "asesoria-cita",
];

// Normaliza números de teléfono colombianos
const normalizePhone = (value) =>
  value.replace(/[\s().-]/g, "").replace(/^\+?57/, "");

export const contactSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "¿Cómo te llamas? Escríbenos tu nombre.")
    .max(80, "Tu nombre es un poco largo. Revísalo, por favor.")
    .regex(/^[\p{L}\s'.-]+$/u, "Usa solo letras en este campo."),

  correo: z
    .string()
    .trim()
    .min(1, "Déjanos tu correo electrónico.")
    .email("Parece que tu correo tiene algún error. Revísalo."),

  telefono: z
    .string()
    .trim()
    .min(1, "¿A qué número podemos contactarte?")
    .refine(
      (value) => /^(3\d{9}|60\d{8})$/.test(normalizePhone(value)),
      "Escríbenos un número válido, por ejemplo: 312 810 3686.",
    )
    .transform((value) => `+57${normalizePhone(value)}`),

  servicio: z
    .string()
    .min(1, "Cuéntanos qué servicio te interesa.")
    .refine(
      (value) => SERVICES.includes(value),
      "Selecciona uno de los servicios disponibles.",
    ),

  mensaje: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poquito más sobre tu idea (mínimo 10 caracteres).")
    .max(1000, "Tu mensaje es demasiado largo. Intenta resumirlo un poco."),

  privacidad: z
    .boolean()
    .refine(
      (value) => value === true,
      "Antes de continuar, necesitamos tu autorización.",
    ),
});

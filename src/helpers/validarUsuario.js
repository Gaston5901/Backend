import { body } from "express-validator";

export const validarUsuario = [
  body("username", "El nombre de usuario es obligatorio").notEmpty().isLength({ min: 3 }),
  body("password", "La contraseña es obligatoria y debe tener al menos 6 caracteres").notEmpty().isLength({ min: 6 }),
  body("rol", "El rol es obligatorio y debe ser 'admin' o 'user'").notEmpty().isIn(["admin", "user"])
];

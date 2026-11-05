
import Joi from "joi";

// Validação para cadastrar usuário
export const createUserSchema = Joi.object({
  name: Joi.string().trim().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  userTypeId: Joi.number().integer().positive().required()
});

// Validação para atualizar usuário
export const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(3),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  userTypeId: Joi.number().integer().positive()
}).min(1);

// Validação do ID
export const userIdSchema = Joi.object({
  id: Joi.number().integer().positive().required()
});

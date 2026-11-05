
import Joi from "joi";

// Validação do cadastro de produtos
export const createProductSchema = Joi.object({
  name: Joi.string().trim().min(3).max(191).required(),

  description: Joi.string().trim().max(191).allow(null, "").optional(),

  price: Joi.number().positive().required(),

  quantity: Joi.number().integer().min(0).required()
});

// Validação da atualização de produtos
export const updateProductSchema = Joi.object({
  name: Joi.string().trim().min(3).max(191),

  description: Joi.string().trim().max(191).allow(null, ""),

  price: Joi.number().positive(),

  quantity: Joi.number().integer().min(0)
}).min(1);

// Validação do ID do produto
export const productIdSchema = Joi.object({
  id: Joi.number().integer().positive().required()
});

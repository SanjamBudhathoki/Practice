import Joi from "joi";

export const productSchema = Joi.object({
  name: Joi.string().required().min(4).max(50).trim(),
  brand: Joi.string().required().min(4).max(50).trim(),
  price: Joi.number().required(),
  color: Joi.string(),
  quantity: Joi.number().min(1).required(),
  freeShipping: Joi.boolean(),
  inStock: Joi.boolean(),
  category: Joi.string()
    .required()
    .trim()
    .valid(
      "grocery",
      "kitchen",
      "clothing",
      "electronics",
      "furniture",
      "bakery",
      "liquor",
      "music"
    ),
});

export const paginationDetailValidationSchema = Joi.object({
  page: Joi.number().integer().required().min(1),
  limit: Joi.number().integer().required().min(1),
});

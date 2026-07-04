import Joi from "joi";

export const registerSchema = Joi.object({
  email: Joi.string().email().required().trim().min(5).max(40).lowercase(),
  password: Joi.string().required().trim().min(4).max(20),
  location: Joi.string().required().trim().min(2).max(55),
  gender: Joi.string().required().valid("male", "female", "preferNotToSay"),
  firstName: Joi.string().required().trim().min(3).max(30),
  lastName: Joi.string().required().trim().min(3).max(30),
  role: Joi.string().valid("buyer", "seller").trim().required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required().trim().min(5).max(40).lowercase(),
  password: Joi.string().required().trim().min(4).max(20),
});

export const editSchema = Joi.object({
  email: Joi.string().email().required().trim().min(5).max(40).lowercase(),
  password: Joi.string().required().trim().min(4).max(20),
  location: Joi.string().required().trim().min(2).max(55),
  gender: Joi.string().required().valid("male", "female", "preferNotToSay"),
});

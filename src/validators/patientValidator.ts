import Joi from "joi";

export const patientSchema = Joi.object({
    name: Joi.string()
        .pattern(/^[A-Za-zÀ-ÿ\s]+$/) // solo letras y espacios
        .min(2)
        .max(255)
        .required()
        .messages({
            "string.base": "Name must be a string",
            "string.empty": "Name is required",
            "string.pattern.base": "Name must contain only letters",
            "string.min": "Name must have at least 2 characters",
            "string.max": "Name must have at most 50 characters"
        }),

    age: Joi.number()
        .integer()
        .min(0)
        .required()
        .messages({
            "number.base": "Age must be a number",
            "number.min": "Age cannot be negative",
            "any.required": "Age is required"
        }),

    symptoms: Joi.array()
        .items(Joi.string().min(2))
        .min(1)
        .required()
        .messages({
            "array.base": "Symptoms must be an array",
            "array.min": "At least one symptom is required"
        })
});

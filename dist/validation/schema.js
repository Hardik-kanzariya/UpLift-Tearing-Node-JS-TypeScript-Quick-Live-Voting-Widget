import Joi from "joi";
export const Validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false,
        });
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.details.map((err) => ({
                    field: err.path.join("."),
                    message: err.message,
                })),
            });
        }
        req.validatedData = value;
        next();
    };
};
export const pollVoteSchema = Joi.object({
    pollId: Joi.string().required(),
    option: Joi.string().required(),
});
export const pollCreateSchema = Joi.object({
    question: Joi.string().min(5).required(),
    options: Joi.array().items(Joi.string().required()).min(2).required(),
});
export const pollQuerySchema = Joi.object({
    id: Joi.string().optional(),
});
export const userSignUpSchema = Joi.object({
    username: Joi.string().min(3).max(30).required().messages({
        "string.empty": "Username is required",
        "string.min": "Username must be at least 3 characters",
        "string.max": "Username cannot exceed 30 characters",
    }),
    email: Joi.string().email().required().messages({
        "string.empty": "Email is required",
        "string.email": "Email must be valid",
    }),
    password: Joi.string()
        .min(6)
        .pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)
        .required()
        .messages({
        "string.empty": "Password is required",
        "string.min": "Password must be at least 6 characters",
        "string.pattern.base": "Password must contain at least one letter and one number",
    }),
    role: Joi.string()
        .messages({
        "any.only": "Role must be one of ADMIN, OWNER, or USER",
    }),
});
/* ---------------- USER SIGNIN SCHEMA ---------------- */
export const userSignInSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});
//# sourceMappingURL=schema.js.map
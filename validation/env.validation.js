const joi = require("joi");

const envVarSchema = joi.object({
    PORT: joi.number().positive().default(3000),
    DB_CONNECTION: joi.string().required(),
    NODE_ENV: joi.string().valid('development', 'production').default('development'),
}).unknown();

module.exports = envVarSchema;
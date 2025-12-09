const envVarSchema = require('../validation/env.validation');
const logger = require('./logger');

const { value: envVars, error } = envVarSchema.validate(process.env);

if (error) {
    logger.error(error);
}

module.exports = {
    port: envVars.PORT,
    dbConnection: envVars.DB_CONNECTION,
    env: envVars.NODE_ENV,
};
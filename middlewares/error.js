const mongoose = require('mongoose');
const { status: httpStatus } = require('http-status');

const config = require('../config/config');
const ApiError = require('../utils/ApiError');
const logger = require('../config/logger');

const errorHandler = (err, req, res, next) => {
    let { statusCode, message } = err;

    if (config.env === 'production' && !err.isOperational) {
        statusCode = httpStatus.INTERNAL_SERVER_ERROR;
        message = httpStatus[statusCode];
    }

    const response = {
        error: true,
        code: statusCode,
        message,
        ...(config.env === 'development' && { stack: err.stack })
    };

    res.locals.errorMessage = message;

    if (config.env === 'development') {
        logger.error(err);
    }

    res.status(statusCode).send(response);
};

const errorConverter = (err, req, res, next) => {
    let error = err;
    if (!(error instanceof ApiError)) {
        const statusCode = error.statusCode || error instanceof mongoose.Error ? httpStatus.BAD_REQUEST : httpStatus.INTERNAL_SERVER_ERROR;
        const message = error.message || httpStatus[statusCode];
        error = new ApiError(statusCode, message, statusCode < 500);
    }

    next(error);
};

module.exports = { errorHandler, errorConverter };
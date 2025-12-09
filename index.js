const http = require('http');
const mongoose = require('mongoose');
const { status: httpStatus } = require('http-status');
require('dotenv').config();

const config = require('./config/config');
const unexpectedErrorHandler = require('./utils/unexpectedErrorHandler');
const app = require('./server');
const logger = require('./config/logger');

mongoose.connect(config.dbConnection)
    .then(() => logger.info('MongoDB Connected...'))
    .catch(err => logger.error(err));

const httpServer = http.createServer(app);
const server = httpServer.listen(config.port, () => logger.info(`Server started on port ${process.env.PORT}...`));

process.on('uncaughtException', unexpectedErrorHandler(server));
process.on('unhandledRejection', unexpectedErrorHandler(server));

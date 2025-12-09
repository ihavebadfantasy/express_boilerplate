const express = require('express');
const { status: httpStatus } = require('http-status');

const blogRouter = require('./routes/blog.route');
const { errorConverter, errorHandler } = require('./middlewares/error');
const ApiError = require('./utils/ApiError');
const { successHandler: morganSuccessHandler, errorHandler: morganErrorHandler } = require('./config/morgan');

const app = express();

app.use(morganSuccessHandler);
app.use(morganErrorHandler);
app.use(express.json());
app.use(blogRouter);
app.use((req, res, next) => next(new ApiError(httpStatus.NOT_FOUND, 'Not found')))
app.use(errorConverter);
app.use(errorHandler);

module.exports = app;
const { status: httpStatus } = require('http-status');
const catchAsync = require('../utils/catchAsync');
const blogsService = require('../services/blog.service');


const createBlog = catchAsync(async (req, res) => {
    await blogsService.createBlog(req.body);
    res.status(httpStatus.CREATED).send({success: true, message: 'Blog created successfully'});
});

const getBlogs = catchAsync(async (req, res) => {
    res.send(await blogsService.getBlogs());
});

module.exports = { createBlog, getBlogs };
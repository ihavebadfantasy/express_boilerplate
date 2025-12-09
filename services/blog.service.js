const Blog = require("../models/blog.model");

const createBlog =  async (blog) => {
    return Blog.create(blog);
};

const getBlogs = async () => {
    return Blog.find();
};

module.exports = { createBlog, getBlogs };
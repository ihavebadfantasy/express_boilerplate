const express = require('express');
const { createBlog, getBlogs } = require('../controllers/blog.controller');
const { createBlogSchema } = require('../validation/blog.validation');
const validate = require('../middlewares/validate');

const router = express.Router();

router.get('/blogs', getBlogs);
router.post('/blog', validate(createBlogSchema), createBlog);

module.exports = router;
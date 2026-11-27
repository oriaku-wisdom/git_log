const router = require('express').Router()

const {createPost, getOnePost} = require('../controllers/post')

router.post('/posts/:userId', createPost); 

router.get('/getone/:id', getOnePost)

module.exports = router;

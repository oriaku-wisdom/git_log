const express = require('express');
require('dotenv').config()
 require('./database/database')
const PORT = process.env.PORT || 9000;
const userRouter = require('./routes/userRouter')
const postRouter = require('./routes/postRouter')
const app = express();
app.use(express.json());
 app.use(userRouter)

app.use(postRouter)
 

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    
})
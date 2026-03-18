const express = require('express');
require('dotenv').config();

const app = express();
const connectDB = require('./config/db');
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// app.use((req, res, next)=>{
//   console.log('Middleware 1 Example');
//   next()
// })

const urlRoutes = require('./routes/url');
const userRoutes = require('./routes/user');
app.use('/api/user', userRoutes);
app.use('/api/url', urlRoutes);

app.listen(process.env.PORT, ()=>{
  console.log(`Server started running on ${process.env.PORT}`);
})
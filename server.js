const express = require('express');
const app = express()
const port = 5000

app.get('/', (req, res) => {
  res.json({meaaage:"Welcome to Express.js Server"})
})
app.get('/about',(req,res)=>{
    res.json({message:"This is About page"})
})
app.get('/contact',(req,res)=>{
    res.json({message:"This is Contact page"})
})
app.get('/service',(req,res)=>{
    res.json({message:"Our service"})
})
app.get('student',(res,req)=>{
    res.json({message:"Student list"})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
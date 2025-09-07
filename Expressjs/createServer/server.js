import express from 'express'

const app = express();
app.get('/',(req,res)=>{
    res.send("<h1>Hello Express</h1>")
})

app.get('/about',(req,res)=>{
    res.send("<h1>Your in a About Page</h1>")
})

const port = 3000;

app.listen(port,()=>
    console.log(`Server is Running On http://localhost:${port}`)
)
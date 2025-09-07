import express from 'express'
const app =  express();


let products =[
    {id:1,title:"iphone-12pro",price: 30000},
    {id:2,title:"SamSung Galaxy",price: 40000},
    {id:3,title:"Nothing",price: 60000},
]
app.get('/',(req,res)=>{
    let name='ram'
    res.render('index.ejs',{name,products})//Auto detect views Folder
})

const port = 3000;
app.listen(port,()=>{
    console.log(`server is Running on http://localhost:${port}`)
})
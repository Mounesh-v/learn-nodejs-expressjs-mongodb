import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("<h1>CURD Operations</h1>");
});

// C= create (method=post)
app.post('/instagram',(req,res)=>{
    
})


// R = Read (method = get)
app.get('/about',(req,res)=>{
    
})

// U = Update (method = put )
app.put('/profile',(req,res)=>{
    
})

// D = Delete (method= delete)
app.delete('/signout',(req,res)=>{

})

const port = 3000;
app.listen(port, () =>
  console.log(`Server is running is Running on http://localhost:${port}`)
);

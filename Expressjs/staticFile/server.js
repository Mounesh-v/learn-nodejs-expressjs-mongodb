import express from "express";
import path from "path"
const app = express();


// Middleware
app.use(express.static(path.join(path.resolve(),'public')))

app.get('/',(req,res)=>{
    let name = 'ram'
    res.render('index.ejs',{name})
})

const port = 3000;
app.listen(port, () =>
  console.log(`Server is Running On http://localhost:${port}`)
);

import express from "express";
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.post("/form-submitted", (req, res) => {
    console.log(req.body)
    res.send("<h1>Form Successfully Submitted</h1>");
//   res.json({ message: "Form Successfully Submitted", success: true });
});

const port = 3000;
app.listen(port, () =>
  console.log(`Server is Running on http://localhost:${port}`)
);

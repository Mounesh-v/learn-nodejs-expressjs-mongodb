import express from "express";
import path from "path";
const app = express();

const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    inStock: true,
  },
  {
    id: 2,
    name: "Gaming Keyboard",
    category: "Electronics",
    price: 2499,
    inStock: true,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1599,
    inStock: false,
  },
  {
    id: 4,
    name: "Running Shoes",
    category: "Fashion",
    price: 2999,
    inStock: true,
  },
  {
    id: 5,
    name: "Backpack",
    category: "Accessories",
    price: 1299,
    inStock: true,
  },
  {
    id: 6,
    name: "Smartphone",
    category: "Electronics",
    price: 15999,
    inStock: false,
  },
  {
    id: 7,
    name: "Water Bottle",
    category: "Home & Kitchen",
    price: 499,
    inStock: true,
  },
  {
    id: 8,
    name: "Office Chair",
    category: "Furniture",
    price: 5499,
    inStock: true,
  },
  {
    id: 9,
    name: "Notebook",
    category: "Stationery",
    price: 99,
    inStock: true,
  },
  {
    id: 10,
    name: "LED Monitor",
    category: "Electronics",
    price: 8999,
    inStock: false,
  },
];

// Send Response in JSON
app.get("/", (req, res) => {
  res.json({ msg: "Fetched all Products", products, success: "true" });
});

// Send Response in Html
app.get("/html", (req, res) => {
  res.send("<h1>This is your Response</h1>");
});

// Send Response in Html File

app.get("/html-file", (req, res) => {
  const dir = path.resolve(); //It give Absolute Path
  // console.log("my Path = ",dir)
  const url = path.join(dir, "./index.html"); // it join  the sending file
  console.log("my url = ", url);
  res.sendFile(url);
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server is Running on http://localhost:${port}`);
});

const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());


let PRODUCTDB = [];

app.post("/add-product", (req, res) => {
    const { storeName, goods, unitPrice, quantity } = req.body;

    
    if (!storeName || !goods || !unitPrice || !quantity) {
        return res.status(400).json({ error: "All fields are required" });
    }


    const quantityNumber = parseFloat(quantity);
    const priceNumber = parseFloat(unitPrice);

    
    const totalPrice = (priceNumber * quantityNumber).toFixed(2);


    const ProductItem = {
        storeName,
        goods,
        unitPrice,
        quantity,
        totalPrice,
        isAvailable: true
    };

    
    PRODUCTDB.push(ProductItem);

    res.status(201).json(ProductItem);
});


app.get("/groceries", (req, res) => {
    res.json(PRODUCTDB);
});


app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
 
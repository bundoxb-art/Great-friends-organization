const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

app.post("/donate", (req, res) => {

    const {
        name,
        email,
        amount
    } = req.body;

    console.log("Donation Received");

    res.status(200).json({
        success: true,
        message: "Donation processed successfully",
        donor: name,
        amount
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose")

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> {
    console.log("MongoDB Connected");

});

app.use("/api/auth", require("./routes/authroutes"));


app.listen(process.env.PORT, () => {
    console.log(`Server runing on ${process.env.PORT}`

    );
});

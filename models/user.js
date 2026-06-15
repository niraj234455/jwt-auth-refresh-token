const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: "String",
    email:{
        type: String,
        unique: true,
    },
    password: String,
    refreshToken: String,
})

module.export = mongoose.model("User", userSchema);
const express=require("express");
const mongoose = require("mongoose")
require("dotenv").config()
const app=express()
const connectedToDb=require("./src/db/db");
const cookies=require("cookie-parser")

app.use(cookies());

app.use(express.json());
const userRouter=require("./src/routes/userRoutes")
const productRouter=require("./src/routes/productRoutes")



connectedToDb()

app.listen(3000,()=>{
    console.log("server is connected at 3000")
})

app.use("/user",userRouter);
app.use("/product",productRouter);



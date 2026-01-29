const mongoose=require("mongoose");

const connectedToDb = () =>{

    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("Connected to mongodb")
    })
}

module.exports=connectedToDb
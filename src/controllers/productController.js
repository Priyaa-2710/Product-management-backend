const product=require("../model/products_model");

//add
const addProduct = async(req,res)=>{
 const productCreate=product.create({
    ...req.body
 })
 res.json({
    message:"Product Created",
    productCreate
 })
}

//update
const updateProduct=async(req,res)=>{
const updates={}

if(req.body.price){updates.price=req.body.price}
if(req.body.stock){updates.stock=req.body.stock}

const productUpdate = await product.findOneAndUpdate({name:req.params.name},updates,{
   new:true
});
res.json({
   message:"product updated",
   productUpdate
})

}

//delete
const deleteProduct=async(req,res)=>{
try{
   const deleted = await product.findOneAndDelete({
      name:req.body.name
   })

if(!deleted){
   return res.status(404).json({
      message:"product not found"
   })
}
res.status(200).json({message:"Product Deleted Successfully"})
}
catch(error){
   res.status(500).json({message:error.message})
}}


//findAll
const getAllProducts=async(req,res)=>{
const all= await product.find()

res.json({
    message:"Fetched all products",
    all
})
}

//findOne
const getOneProduct=async(req,res)=>{
   try{
   const oneProduct= await product.findOne(
      {name:req.params.name}
   )
   if(!oneProduct){
      return res.status(404).json({
         message:"product not found"
      })
   }
   res.status(200).json({message:oneProduct})

   }
   catch(error){
      res.status(500).json({message:error.message})
   }
}
//findCategory
const getCategory = async(req,res)=>{
 try{
   const oneCategory= await product.find({
      category:req.params.category
   })
   if(oneCategory.length===0){
      
      return res.status(404).json({message:"category not found"})
   }
   res.status(200).json({message:oneCategory})
 }
 catch(error){
   res.status(500).json({message:error.message})
 }
}

module.exports={addProduct,getAllProducts,getOneProduct,getCategory,updateProduct,deleteProduct}


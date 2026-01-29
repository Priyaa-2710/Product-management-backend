const express=require("express");
const router=express.Router();
const auth=require("../middleware/auth.middleware")
const {addProduct,getAllProducts,getOneProduct,getCategory,updateProduct,deleteProduct}=require("../controllers/productController");

router.use(express.json());

router.post("/add",auth,addProduct);
router.get("/",getAllProducts);
router.get("/one/:name",getOneProduct);
router.get("/onecat/:category",getCategory);
router.put("/update/:name",updateProduct);
router.delete("/delete",deleteProduct);

module.exports=router;
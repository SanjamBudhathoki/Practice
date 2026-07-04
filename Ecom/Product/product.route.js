import { Product } from "./product.model.js";
import express from "express";
//import { isBuyer, isSeller, isUser } from "./checkSeller.js";
// import { productSchema } from "./joi.check.js";
import {
  addProduct,
  deleteProduct,
  getAlProducts,
  getOneProduct,
} from "./product.service.js";
import mongoose from "mongoose";
// import mongoose from "mongoose";

const route = express.Router();

//TODO: Add Product
route.post("/product/add", addProduct);

//TODO: Delete Product
route.delete("/product/delete/:id", deleteProduct);

//TODO: Get Product
route.get("/product/getInfo/:id", getOneProduct);

//TODO: getALl Product
//!Seller POV
route.post("/product/buyer/all", getAlProducts);

//TODO: Edit product
//edit pass,location,gender,names;

route.put("/product/edit/:id", async () => {
  //extract new values from req.body
  const productId = req.params.id;
  //validate new values
  checkMongoValidity = mongoose.Types.ObjectId.isValid(productId);
  //if !valid,terminate
  if (!checkMongoValidity) {
    return res.status(400).send({ message: "Invalid Mongo Id" });
  }
  //find Product
  const productNeeded = await Product.findOneAndUpdate({ _id: productId });
  //if !product,terminate
  if (!productNeeded) {
    return res.status(404).send({ message: "product not found" });
  }
  //return product
  return res.status(200).send(productNeeded);
});

export default route;

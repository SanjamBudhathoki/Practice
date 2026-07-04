import mongoose from "mongoose";
import {
  paginationDetailValidationSchema,
  productSchema,
} from "./joi.check.js";
import { Product } from "./product.model.js";
//TODO: Add Product
export const addProduct = async (req, res) => {
  //! Phase 2

  // Let user add Product

  const newProduct = req.body;

  //   validate product using Joi
  const schema = productSchema;

  //   validate product using validateAsync
  try {
    await schema.validateAsync(newProduct);
  } catch (error) {
    //   if validation fail, terminate
    return res.status(400).send({ message: error.message });
  }
  //   add seller id
  newProduct.sellerId = req.loggedInUser.id;

  // create new product
  await Product.create(newProduct);

  // send response
  return res.status(201).send({ message: "Product is added successfully." });
};

//TODO: Delete Product
export const deleteProduct = async (req, res) => {
  // extract id from params
  const productId = req.params.id;
  // validate id fro mongoId
  const checkMongoValidity = mongoose.Types.ObjectId.isValid(productId);

  // if !mongoId,terminate
  if (!checkMongoValidity) {
    return res.status(400).send({ message: "inValid mongo Id" });
  }

  // find product
  const product = await Product.findOne({ _id: productId });
  // console.log(product);
  // if !product,terminate
  if (!product) {
    return res.status(404).send({ message: "Product Not Found" });
  }
  // check product id ownerShip (sellerId)
  // loggedInUser id must match with seller id
  const checkOwnerOrNot = product.sellerId.equals(req.loggedInUser._id);
  // if !match,terminate
  if (!checkOwnerOrNot) {
    return res
      .status(403)
      .send({ message: "Access Not Granted.This is not your Product" });
  }
  // delete Product
  await Product.deleteOne({ _id: productId });
  // send response
  return res.status(202).send({ message: "Product Deleted Successfully" });
};

//TODO: Delete Product
export const getOneProduct = async (req, res) => {
  //extract id from params
  const productId = req.params.id;
  //check for mongo validity
  const checkMongoValidity = mongoose.Types.ObjectId.isValid(productId);
  //if !valid,terminate
  if (!checkMongoValidity) {
    return res.status(400).send({ message: "Invalid Mongo Id" });
  }
  //find Product
  const productNeeded = await Product.findOne({ _id: productId });
  //if !product,terminate
  if (!productNeeded) {
    return res.status(404).send({ message: "product not found" });
  }
  //return product
  return res.status(200).send(productNeeded);
};

//TODO: GetAll Product
export const getAlProducts = async (req, res) => {
  // extract pagination details from req.body
  const paginationDetails = req.body;

  //validate pagination details
  try {
    await paginationDetailValidationSchema.validateAsync(paginationDetails);
  } catch (error) {
    // if not valid, terminate
    return res.status(400).send({ message: error.message });
  }

  // calculate skip
  // skip=(page-1)* limit
  const skip = (paginationDetails.page - 1) * paginationDetails.limit;

  const products = await Product.aggregate([
    {
      $match: {},
    },
    {
      $skip: skip,
    },
    {
      $limit: paginationDetails.limit,
    },
    {
      $project: {
        name: 1,
        price: 1,
        company: 1,
      },
    },
  ]);

  return res.status(200).send(products);
};

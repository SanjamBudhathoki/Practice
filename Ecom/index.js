
import express from "express";
import { dbConnect } from "./db.connection.js";
import productRoute from "./Product/product.route.js";
import cors from "cors";
import userRoute from "./user/user.route.js";
const app = express();
// to make app understand json
app.use(express.json());

app.use(cors());
// db connection
await dbConnect();

// register routes
app.use(userRoute);
app.use(productRoute);


const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Serving on port ${port}`);
});

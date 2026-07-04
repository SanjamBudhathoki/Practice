import { User } from "./user.module.js";
import { editSchema, registerSchema } from "./joi.check.js";
import bcrypt from "bcrypt";
import { loginSchema } from "./joi.check.js";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  // extract req.body
  const newUser = req.body;
  // console.log(newUser);
  // validate userData with joi
  const schema = registerSchema;
  try {
    await schema.validateAsync(newUser);
  } catch (error) {
    // if !valid,terminate
    return res.status(400).send({ message: error.message });
  }
  //check if user email already exists

  const user = await User.findOne({ email: newUser.email });

  //if yes,terminate
  if (user) {
    return res
      .status(401)
      .send({ message: "User with this Email already exists" });
  }
  // hash password using bcrypt.hash()
  const hashedPassword = await bcrypt.hash(newUser.password, 10);

  // replace password with hash
  newUser.password = hashedPassword;

  // create user
  await User.create(newUser);

  // send response
  return res.status(201).send({ message: "User has been added to server" });
};

export const loginUser = async (req, res) => {
  //   extract login credentials from req.body
  const loginCredentials = req.body;
  //   validate login credentials
  const schemaLog = loginSchema;
  try {
    await schemaLog.validateAsync(loginCredentials);
  } catch (error) {
    // if error, throw error
    return res.status(400).send({ message: error });
  }
  //   find user by email
  const user = await User.findOne({ email: loginCredentials.email });

  // if not user, throw error
  if (!user) {
    return res.status(400).send({ message: "User Not Found" });
  }
  // password match check
  const passwordMatch = await bcrypt.compare(
    loginCredentials.password, //plain_password
    user.password, //hashed password
  );
  //   if not password match, throw error
  if (!user) {
    return res.status(404).send({ message: "Invalid credentials." });
  }
  //   generate a token
  const token = jwt.sign(
    { email: user.email },
    process.env.JWT_ACCESS_TOKEN_SECRET_KEY,
  );

  //   hide password
  user.password = undefined;
  // send appropriate response
  return res.status(200).send({ user, token });
};

export const editUserInfo = async (req, res) => {
  // extract new values from req.body
  const updatedValues = req.body;

  const schema = editSchema;

  // validate new values
  try {
    await schema.validateAsync(updatedValues);
  } catch (error) {
    // if validation fails, terminate
    return res.status(400).send({ message: error.message });
  }

  // extract logged in user id from req.loggedInUser._id
  const userId = req.loggedInUser._id;

  //   hashPassword
  const hashedPassword = await bcrypt.hash(updatedValues.password, 10);

  //   update user data
  await User.updateOne(
    { _id: userId },
    {
      $set: {
        password: hashedPassword,
        gender: updatedValues.gender,
        firstName: updatedValues.firstName,
        lastName: updatedValues.lastName,
        location: updatedValues.location,
      },
    },
  );

  // return res
  return res.status(200).send({ message: "Profile is updated successfully." });
};

export const deleteOwnAccount = async (req, res) => {
  // before removing user, remove all  associated data with that user
  //   delete all products if user is seller
  const user = req.loggedInUser;

  if (user.role === "seller") {
    // delete all products created by that seller
    await User.deleteMany({ sellerId: user._id });
  }

  // delete user
  await User.deleteOne({ _id: user._id });

  return res
    .status(200)
    .send({ message: "You account has been permanently deleted." });
};

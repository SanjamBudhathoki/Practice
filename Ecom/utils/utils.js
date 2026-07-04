import { randomBytes } from "crypto";

const generateRandomString = (srgLength) => {
  const randomString = randomBytes(srgLength).toString("hex");
  console.log(randomString);
};

export const rdstr = generateRandomString(64);

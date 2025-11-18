// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//     name:String,
//     age : Number,
//     email : String,
//     phone : String,
//     adress : String
// })



// export default mongoose.model('user',userSchema)

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: { type: String, unique: true },
  phone: String,
  adress: String,
  password: String,
  role: { type: String, enum: ["user", "admin"], default: "user" }
});

export default mongoose.model("User", userSchema);

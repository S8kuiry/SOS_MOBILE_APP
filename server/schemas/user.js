import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    
  first_name: { type: String, required: true },

  last_name: { type: String, required: true },
  phone_number: { type: Number, required: true },
  aadhar_number: { type: Number,unique:true, required: true },
  user_pic : {type:String,default:""},
  aadhar_pic: { type: String, default: "" },
}, { timestamps: true });

// Changed model name to create a new collection
const User = mongoose.model("testUser", UserSchema);

export default User;

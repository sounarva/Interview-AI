import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true, "Username already exists"],
        required:[true, "Username is required"],
        trim:true,
        lowercase:true,
    },
    email:{
        type:String,
        unique:[true, "Email already exists"],
        required:[true, "Email is required"],
        trim:true,
        lowercase:true,
    },
    password:{
        type:String,
        required:[true, "Password is required"],
        trim:true
    }
})

userSchema.pre("save", async function(){
    if(!this.isModified("password")){
        return
    }
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password, this.password)
}

const UserModel = mongoose.model("User", userSchema)

export default UserModel
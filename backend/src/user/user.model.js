import {model, Schema} from "mongoose";
import bcrypt from "bcrypt";

const userSchema=new Schema({
    fullname:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },
     mobile:{
        type:String,
        required:true,
        trim:true
    },
     email:{
        type:String,
        required:true,
        trim:true,
        unique: true,
        lowercase: true
    },
     password:{
        type:String,
        required:true,
        trim:true
    },
     status:{
        type:Boolean,
        default:false
    },
    role:{
        type:String,
        default:"user",
        enum :['user']
    }

},{timestamps:true});

userSchema.pre('save', async function () {
    // 1. Agar password change nahi hua, to yahan se wapis chale jayein
    if (!this.isModified('password')) return;

    try {
        // 2. Password ko hash karein
        const hashedPass = await bcrypt.hash(this.password.toString(), 10);
        
        // 3. Asli password ko replace karein
        this.password = hashedPass;
        
        // Note: Async function mein 'next()' ki zaroorat nahi hoti
    } catch (error) {
        // Agar error aye to use throw karein taake catch block handle kare
        throw error;
    }
});
const UserModel=model('User',userSchema)
export default UserModel;
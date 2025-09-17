import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        name: {type: String, require: true, trim: true},
        email: {type: String, require: true, unique: true, lowercase: true},
        password: {type: String, require: true},
        role: {type: String, enum: ['user', 'admin'], default: 'user'},
        bio: {type: String},
        avatar: {type: String}
    },
    {timestamps: true}
);

userSchema.methods.matchPassword = async function ( enteredPassword){
    return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
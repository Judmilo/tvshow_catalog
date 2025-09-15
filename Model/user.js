import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name: {type: String, minlength: 3, required: true},
    email: {type: String, minlength: 10, required: true},
    password: {type: String, minlength: 6, required: true},
    date: {type: Date, default: Date.now}
})

export default mongoose.model("user", userSchema)
import mongoose from 'mongoose'

const movieSchema = new mongoose.Schema({
    title: {type: String, minlength: 4, required: true},
    description: {type: String, required: true},
    genre: {type: String, required: true},
    year: {type: Number, required: true}
})

export default mongoose.model("TV Shows", movieSchema)
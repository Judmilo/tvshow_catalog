import show from '../Model/show.js'
import { showValidate } from './validate.js'

class showController {
    async listAll(request, response){
        try{
            const tvShows = await show.find()
            response.json(tvShows)
        }
        catch{
            response.status(500).json({message: "Server Error"})
        }
       
    }
    
    async listOne(request, response){
        try{
            const { id } = request.params
            const theshow = await show.findById(id)
            response.json(theshow)
        }
        catch{
            response.status(500).json({message: "Server Error"})
        }
        
    }

    async postOne(request, response){
        try{
            const { error } = showValidate(request.body)
            if (error) return response.json({"error": error.message}) 
            
            const { title, description, genre, year } = request.body
            const exists = await show.findOne({title})

            if (exists) return response.json({message: "TV Show already listed"})
                
            const tvShow = await show.create({ title, description, genre, year })
            response.json(tvShow)
        }
        catch (error){
            response.status(500).json({message: "error"})
        }

    }

    async deleteOne(request, response){
        try{
            const { id } = request.params;
            await show.findByIdAndDelete(id)
            response.status(204).json()
        }
        catch{
            response.status(500).json({message: "Server Error"})
        }
    }

    async updateOne(request, response){
        try{
            const { id } = request.params
            const { title, description, genre, year } = request.body
            const updated = await show.findByIdAndUpdate(id, { title, description, genre, year })
            response.json(updated)
        }
        catch{
            response.status(500).json({message: "Server Error"})
        }

    }
}

export default new showController()
import dotenv from "dotenv"
import user from "../Model/user.js"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { registerValidate } from './validate.js'

dotenv.config()

class userController {
    async register(request, response){
        try{
            const { error } = registerValidate(request.body)
            if(error) return(response.json({"error": error.message}))

            const { name, email, password } = request.body
            const userExists = await user.findOne({ email })
            if(userExists) return(response.status(404).json({"warning": "User Already exists"}))
            
            const salt = await bcrypt.genSalt(10)
            const passwordEncrypted = await bcrypt.hash(password, salt)

            const newUser = await user.create({name, email, password: passwordEncrypted})

            const token = jwt.sign({ name, email, password }, process.env.SECRET)

            response.setHeader("Authorization", token)
            response.json(newUser)
         
        }catch(err){
            response.send(err)
        }
        
    }

    async login(request, response){
        const { email, password } = request.body
        const userExists = await user.findOne({ email })
        
        if(!userExists) return(response.status(404).json({"Warning": "email or password wrong"}))
        
        const passInserted = await bcrypt.compare(password, userExists.password)

        if(!passInserted) return(response.status(404).json({"warning":"email or password wrong"}))
        
        response.json({
            "name": userExists.name,
            "email": userExists.email,
            "logged": true
        })

    }
    
    async showAll(resquest, response){
        const allusers = await user.find()
        response.json(allusers)
    }

    async deleteOne(request, response){
        const { id } = request.params
        await user.findByIdAndDelete(id)
        response.status(204).json()
    }
    
    async updateOne(request, response){
        const { id } = request.params
        const { name, email } =  request.body
        const newUser = await user.findByIdAndUpdate(id, {name, email})
        response.json(newUser)
    }
}

export default new userController()

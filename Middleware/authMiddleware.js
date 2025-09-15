import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

dotenv.config()

export default function authentication(request, response, next) {
    try{
        const header = request.get("Authorization")
        const token = jwt.verify(header, process.env.SECRET)
        if (!token) return response.json({"message": "token Invalido"})
        next()
    }catch(err){
        response.json({"error": err})
    }
}
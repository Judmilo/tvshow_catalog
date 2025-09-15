import { Router } from 'express'
import userController from '../Controller/userController.js'
import authentication from '../Middleware/authMiddleware.js'

const route = Router()

route.post('/register', userController.register)
route.post('/login', authentication, userController.login)
route.get('/allusers', userController.showAll)
route.delete('/:id', userController.deleteOne)
route.put('/:id', userController.updateOne)

export default route 
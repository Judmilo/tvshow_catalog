import { Router } from 'express'
import showController from '../Controller/showController.js'

const route = Router()

route.get('/', showController.listAll)
route.get('/:id', showController.listOne)
route.post('/', showController.postOne)
route.delete('/:id', showController.deleteOne)
route.put('/:id', showController.updateOne)

export default route
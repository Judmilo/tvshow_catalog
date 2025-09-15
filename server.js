import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import userRoutes from './Routes/userRoutes.js'
import showRoutes from './Routes/showRoutes.js'
import helmet from 'helmet'

dotenv.config()
const app = express()

mongoose.connect(process.env.MONGO_LINK)
.then(() => console.log('Database is connected'))
.catch('Impossible to connect the database')

app.use(express.json())
app.use(helmet())
app.use("/user", userRoutes)
app.use("/show", showRoutes)


app.listen(3000, () => {
    console.log("User Logged")
})
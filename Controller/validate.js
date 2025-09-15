import joi from "joi"

export function registerValidate(data){
    const schema = joi.object({
        name: joi.string().required().min(3).max(100),
        email: joi.string().required().min(10).max(100),
        password: joi.string().required().min(6).max(100),
    })
    return schema.validate(data)
}

export function showValidate(data){
    const schema = joi.object({
        title: joi.string().required().min(3),
        description: joi.string().required(),
        genre: joi.string().required(),
        year: joi.string().required().min(4),
    })
    return schema.validate(data)
}


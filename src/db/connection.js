import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

export async function connectioToDataBase() {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log('CONEXÃO FEITA COM SUCESSO!')
    } catch (error) {
        console.log(`NÃO FOI POSSIVEL SE CONECTAR AO BANCO DE DADOS ${error}`)
    }
    
}

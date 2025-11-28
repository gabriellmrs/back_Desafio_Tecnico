import mongoose, { now } from "mongoose";

const ProjetoModel = new mongoose.Schema({
    nome: { type: String, require: true },
    descricao: { type: String, require: true},
    dataInicio: { type: Date, default: Date.now},
    prazo: { type: String, require: true},
    status: { type: String, enum: ['Planejamento', 'Andamento', 'Concluído', 'Cancelado)']},
    isDeleted: { type: Boolean, default: false, required: true }
}, { minimize: false })

export default mongoose.model('ProjetoModel', ProjetoModel)
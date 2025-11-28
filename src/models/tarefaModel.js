import mongoose, { now } from "mongoose";

const TarefaModel = new mongoose.Schema({
    projetoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ProjetoModel',
        required: true
    },
    responsavelId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UsuarioModel',
        required: true
    },
    progresso: { type: Number, default: 0, min: 0, max: 100, required: true},
    prioridade: { type: String, enum: ['Baixa', 'Média', 'Alta', 'Urgente'], default: 'Baixa'},
    descricao: { type: String, required: true},
    dataInicio: { type: Date, default: Date.now},
    prazo: { type: Number},
    concluida: { type: Boolean, default: false},
    isDeleted: { type: Boolean, default: false}
})

export default mongoose.model('TarefaModel', TarefaModel)
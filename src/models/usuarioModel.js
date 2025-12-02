import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const UsuarioSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    funcao: {
        type: String, enum: [
            'Desenvolvedor', 'Designer', 'Gerente',
            'Administrador', 'Qualidade de Software ', 'Analista'
        ], required: true
    },
    permissoes: { type: String, enum: ['admin','membro'], default: 'membro' },
    email: { type: String, required: true, unique: true },
    telefone: {type: Number, required: true},
    dataNascimento: {type: Date, required: true},
    senha: { type: String, required: true },
    isDelete: { type: Boolean, default: false }
});


UsuarioSchema.pre("save", async function () {
    if (!this.isModified("senha")) return;
    this.senha = await bcrypt.hash(this.senha, 10);
});



export default mongoose.model("UsuarioModel", UsuarioSchema);

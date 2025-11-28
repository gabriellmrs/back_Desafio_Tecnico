import usuarioModel from "../models/usuarioModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv"

const login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        const usuario = await usuarioModel.findOne({ email, isDelete: false });
        if (!usuario) {
            return res.json({ error: "Usuário não encontrado" });
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) {
            return res.json({ error: "Senha incorreta" });
        }

        const token = jwt.sign(
            {
                id: usuario._id,
                permissoes: usuario.permissoes,
                nome: usuario.nome
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login realizado com sucesso",
            token
        });

    } catch (error) {
        console.log("Erro no login:", error);
        res.status(500).json({ error: "Erro interno no servidor" });
    }
};

export default { login };

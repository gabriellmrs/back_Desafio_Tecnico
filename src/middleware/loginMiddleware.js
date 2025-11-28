import jwt from "jsonwebtoken";

export const autenticar = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.json({ error: "Token não fornecido" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decoded; // Armazena os dados do usuário
        next();
    } catch (error) {
        return res.json({ error: "Token inválido" });
    }
};

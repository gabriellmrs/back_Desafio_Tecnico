export const permitir = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.usuario.permissoes)) {
            return res.status(403).json({ error: "Acesso negado" });
        }
        next();
    };
};

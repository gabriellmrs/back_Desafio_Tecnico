import usuarioModel from "../models/usuarioModel.js";

const postUsuario = (async (req, res) => {
    try {
        const membro = await usuarioModel.create(req.body)
        res.status(200).json(membro)
    } catch (error) {
        console.error(`Erro ao criar novo membro ${error}`)
    }
})

const getUsuario = (async (req, res) => {
    try {
        const equipe = await usuarioModel.find({isDelete: false}).select("nome email telefone dataNascimento funcao permissoes ")
        res.status(200).json(equipe)
    } catch (error) {
        console.error(`Erro ao buscar equipe ${error}`)
    }
})

const putUsuario = (async (req, res) => {
    try {
        const id = req.params.id
        const dados = req.body

        const alteracao = await usuarioModel.findByIdAndUpdate(id, dados, {new: true})
        res.status(200).json(alteracao)
    } catch (error) {
        console.error(`Erro ao atualizar membro ${error}`)
    }
})

const deleteUsuario = (async (req, res) => {
    try {
        await usuarioModel.findByIdAndUpdate(req.params.id, {isDelete: true})
        res.status(200).send('Membro Deletado com Sucesso')
    } catch (error) {
        console.error(`Erro ao deletar membro ${error}`)
    }
})

export default{
    postUsuario,
    getUsuario,
    putUsuario,
    deleteUsuario
}
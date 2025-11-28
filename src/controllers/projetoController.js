import projetoModel from "../models/projetoModel.js";
import tarefaModel from "../models/tarefaModel.js";

const postProjeto = (async (req, res) => {
    try {
        const novoProjeto = await projetoModel.create(req.body)
        res.status(200).send(novoProjeto)

    } catch (error) {
        console.log(`Erro ao criar projeto ${error}`)
    }
})

const getProjeto = (async (req, res) => {
    try {
        const todosProjetos = await projetoModel.find({ isDeleted: false })
        res.status(200).send(todosProjetos)
    } catch (error) {
        console.log(`Erro ao buscar projetos ${error}`)
    }
})

const getStatusProjeto = (async (req, res) => {
    try {
        const status = req.params.status
        const result = await projetoModel.find({ status: status, isDeleted: false })
        res.status(200).json(result)
    } catch (error) {
        console.log(`Erro ao buscar por status ${error}`)
    }
})

const putProjeto = (async (req, res) => {
    try {
        const id = req.params.id
        const dados = req.body
        const alteracao = await projetoModel.findByIdAndUpdate(
            id,
            dados,
            { new: true }
        )
        if (!alteracao) {
            return res.status(404).json({ mensagem: "Projeto não encontrado" });
        }
        res.json(alteracao)
    } catch (error) {
        console.log(`Erro ao alterar projeto ${error}`)
    }
})

const deleteProjeto = (async (req, res) => {
    try {
        const id = req.params.id
        await projetoModel.findByIdAndUpdate(id, { isDeleted: true });
        res.send('Projeto Deletado')
    } catch (error) {
        console.log(`Erro ao deletar projeto ${error}`)
    }
})

const getDetalhesCompletoDoProjeto = async (req, res) => {
    try {
        const id = req.params.id;

  
        const projeto = await projetoModel.findById(id).select("nome descricao prazo status dataInicio");

        if (!projeto) {
            return res.status(404).json({ mensagem: "Projeto não encontrado" });
        }

        // Buscar tarefas e filtrar campos, além de popular o responsavel
        const tarefas = await tarefaModel.find({ projetoId: id })
            .select("progresso prioridade descricao prazo")
            .populate({
                path: "responsavelId",
                select: "nome funcao permissoes" 
            });

        return res.status(200).json({ projeto, tarefas });

    } catch (error) {
        console.error("Erro ao realizar consulta:", error);
        return res.status(500).json({ erro: "Erro interno no servidor" });
    }
}


export default {
    getProjeto,
    getStatusProjeto,
    postProjeto,
    putProjeto,
    deleteProjeto,
    getDetalhesCompletoDoProjeto
}
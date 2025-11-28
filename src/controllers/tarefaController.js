import tarefaModel from '../models/tarefaModel.js'


const postTarefa = (async (req, res) => {
    try {
        const tarefa = await tarefaModel.create(req.body)
        res.status(200).json(tarefa)
    } catch (error) {
        console.error(`Erro ao criar tarefa: ${error}`)
    }

})

const getTarefa = (async (req, res) => {
    try {
        const tarefa = await tarefaModel.find({ isDeleted: false })
        res.status(200).json(tarefa)
    } catch (error) {
        console.error(`Erro ao buscar tarefas: ${error}`)
    }
})

const putTarefa = (async (req, res) => {
    try {
        const id = req.params.id
        const dados = req.body

        const alteracao = await tarefaModel.findByIdAndUpdate(id, dados, { new: true })
        res.status(200).json(alteracao)

    } catch (error) {
        console.error(`Erro ao atualizar tarefa: ${error}`)
    }
})

const deleteTarefa = (async (req, res) => {
    try {
        const id = req.params.id
        await tarefaModel.findByIdAndUpdate(id, { isDeleted: true })
        res.status(200).send('Tarefa Deletada')
    } catch (error) {
        console.error('Erro ao deletar tarefa')
    }
})

export default {
    postTarefa,
    getTarefa,
    putTarefa,
    deleteTarefa
}
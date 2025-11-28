import cron from "node-cron";
import tarefaModel from "../models/tarefaModel.js";
import usuarioModel from "../models/usuarioModel.js";

// roda todos os dias às 08:00
cron.schedule("0 8 * * *", async () => {
    console.log("Verificando prazos...");

    const tarefas = await tarefaModel.find({ isDeleted: false });

    const hoje = new Date();
    let houveNotificacao = false; 

    for (let tarefa of tarefas) {

        if (!tarefa.prazo || !tarefa.dataInicio) continue;

        const dataInicio = new Date(tarefa.dataInicio);
        const prazoTotalDias = tarefa.prazo;

        const dataFinal = new Date(dataInicio);
        dataFinal.setDate(dataFinal.getDate() + prazoTotalDias);

        // valor em milissegundos
        const diffTime = dataFinal - hoje; 

        //Transformar milissegundos em dias, arredondando pra cima
        const diasRestantes = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

        // buscar o responsável
        const responsavel = await usuarioModel.findById(tarefa.responsavelId);

        
        if (diasRestantes === 7) {
            console.log(`Notificação: FALTAM ${diasRestantes} dias para entregar a tarefa: ${responsavel.nome}: ${tarefa.descricao}`)
            houveNotificacao = true
        }

        if (diasRestantes === 3) {
            console.log(`Notificação: FALTAM ${diasRestantes} dias para entregar a tarefa: ${responsavel.nome}: ${tarefa.descricao}`)
            houveNotificacao = true
        }

        if (diasRestantes < 0) {
            console.log(`Atrasada: ${responsavel.nome}: ${tarefa.descricao}`)
            houveNotificacao = true
        }
    }
     // Se chegou até aqui e nenhuma notificação ocorreu
    if (!houveNotificacao) {
        console.log("✅ Todas as tarefas estão em dia!");
    }

});

export default {}
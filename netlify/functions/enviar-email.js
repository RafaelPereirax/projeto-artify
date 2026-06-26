exports.handler = async function(event, context) {
    
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Método não permitido" };
    }

    try {
        const dados = JSON.parse(event.body);
        console.log("Recebido:", dados.email, dados.mensagem);

        
        return {
            statusCode: 200,
            body: JSON.stringify({ message: "E-mail enviado com sucesso!" })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Erro ao processar o envio." })
        };
    }
};
const nodemailer = require('nodemailer');

exports.handler = async (event, context) => {
  
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Método não permitido" };
  }

  try {
    const { email, mensagem } = JSON.parse(event.body); 

    
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS  
      }
    });

    
    await transporter.sendMail({
      from: `"Suporte Artify AI" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER, 
      subject: `🎨 Novo Ticket de Suporte de: ${email}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; background-color: #0f172a; color: #ffffff;">
          <h2 style="color: #a855f7;">Novo chamado recebido!</h2>
          <p><strong>E-mail do Usuário:</strong> ${email}</p>
          <p><strong>Problema relatado:</strong></p>
          <p style="background: #1e293b; padding: 15px; border-left: 4px solid #a855f7;">${mensagem}</p>
        </div>
      `
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "E-mail enviado com sucesso!" })
    };
  } catch (error) {
    console.error("Erro ao enviar:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Erro interno no servidor" })
    };
  }
};
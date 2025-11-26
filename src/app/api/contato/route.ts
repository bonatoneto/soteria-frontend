import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "");

export async function POST(request: Request) {
  try {
    // Verificar se a API key está configurada
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY não está configurada");
      return NextResponse.json(
        {
          error: "Serviço de email temporariamente indisponível",
          message: "Por favor, entre em contato diretamente pelo telefone ou email"
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const {
      name,
      position,
      company,
      collaborators,
      description,
      email,
      phone,
    } = body;

    if (!name || !email || !phone || !company || !position || !description) {
      return NextResponse.json(
        { error: "Todos os campos são obrigatórios" },
        { status: 400 }
      );
    }

    // Enviar email
    const { data, error } = await resend.emails.send({
      from: "Soteria Contato <onboarding@resend.dev>",
      to: ["dev@obra.ag"],
      replyTo: email,
      subject: `Novo contato: ${name} - ${company}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background-color: #f4f4f4;
                padding: 20px;
                border-radius: 5px;
                margin-bottom: 20px;
              }
              .field {
                margin-bottom: 15px;
              }
              .label {
                font-weight: bold;
                color: #666;
              }
              .value {
                margin-top: 5px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>Novo Contato Recebido</h2>
              </div>

              <div class="field">
                <div class="label">Nome:</div>
                <div class="value">${name}</div>
              </div>

              <div class="field">
                <div class="label">Posição:</div>
                <div class="value">${position}</div>
              </div>

              <div class="field">
                <div class="label">Empresa:</div>
                <div class="value">${company}</div>
              </div>

              <div class="field">
                <div class="label">Número de Colaboradores:</div>
                <div class="value">${collaborators}</div>
              </div>

              <div class="field">
                <div class="label">E-mail:</div>
                <div class="value"><a href="mailto:${email}">${email}</a></div>
              </div>

              <div class="field">
                <div class="label">Telefone:</div>
                <div class="value"><a href="tel:${phone}">${phone}</a></div>
              </div>

              <div class="field">
                <div class="label">Descrição do Projeto:</div>
                <div class="value">${description}</div>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error("Erro ao enviar email:", error);
      console.error("Detalhes do erro:", JSON.stringify(error, null, 2));
      return NextResponse.json(
        { error: "Erro ao enviar email", details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Erro na API:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}

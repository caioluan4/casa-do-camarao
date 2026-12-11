# Próximos passos — página de receitas (QR code)

Ideias combinadas para depois. A página `/receitas/` e a planilha de contatos
já estão funcionando (dezembro de 2026).

## 1. Mandar o link das receitas para quem se cadastra

Assim o link fica salvo na conversa do WhatsApp e a pessoa volta às receitas
sem precisar do QR (ajuda também no iPhone, que esquece o cadastro).

| Opção | Como funciona | Custo / trabalho |
|---|---|---|
| **A. A pessoa manda para a loja** | Depois do cadastro aparece o botão "Receber o link no meu WhatsApp", que abre a conversa com a loja com a mensagem pronta ("Oi! Me cadastrei nas receitas: link"). Ao enviar, o link fica na conversa dela e a loja recebe o contato. | Grátis. Minutos para fazer. Depende da pessoa apertar enviar. |
| **B. Loja manda com um clique** | Nova coluna na planilha com link pronto por contato; alguém da loja clica e envia pelo WhatsApp Business. | Grátis. Depende de alguém fazer todo dia. |
| **C. Automático (API oficial do WhatsApp, Meta)** | A planilha manda a mensagem sozinha a cada cadastro, do número da loja. | Número cadastrado na Meta, texto aprovado por eles, alguns centavos por mensagem. Mais trabalho para montar. |

**Sugestão:** começar pela **A**; ir para a **C** junto com o item 2.

## 2. Mensagens para quem marcou "Sim"

Usar a coluna "Aceita mensagens" da planilha para mandar novidades e ofertas.
Mesmas opções do item 1: links prontos na planilha (manual), lista de
transmissão do WhatsApp Business, ou API oficial do WhatsApp (automático).
Só mandar para quem está "Sim"; quem pedir para sair vira "Não" na planilha.

## 3. Aba "Receitas" no painel de estatísticas (`/stats`)

Os números já são registrados no GoatCounter desde dezembro de 2026; falta a
tela. Eventos disponíveis:

- `receitas-qr` — leituras do QR code
- `receitas-cadastro` / `receitas-aceita-whatsapp` — cadastros e aceites
- `receitas-ver/<receita>` — receitas abertas
- `receitas-whatsapp/<receita>` / `receitas-catalogo/<receita>` — cliques para pedir
- `receitas-compartilhar/<receita>` / `receitas-link-aberto` — compartilhamentos e aberturas por link
- `receitas-salvar/<receita>`, `receitas-ampliar/<receita>`, `receitas-texto/<receita>`

## 4. Reavaliar o recadastro no iPhone

O Safari apaga o cadastro guardado se a pessoa ficar 7 dias sem abrir a página.
Umas 2 a 3 semanas depois do QR estar na loja, olhar a planilha: linhas com
"Atualizado em" diferente de "Data do cadastro" são recadastros. Se forem
muitos, criar o botão "Já me cadastrei" (só o telefone).

## Lembrete ao cadastrar receitas novas

Depois de editar `receitas/receitas.js`, rodar
`python3 receitas/gerar-compartilhamento.py` (cria o link e a prévia do WhatsApp).

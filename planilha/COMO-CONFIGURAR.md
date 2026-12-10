# Planilha de contatos da página de receitas

Leva uns 5 minutos e é feito uma vez só, na sua conta Google.

1. Abra o [Google Planilhas](https://sheets.google.com) e crie uma planilha em branco.
   Dê um nome, por exemplo **Contatos — Receitas Casa do Camarão**.
2. No menu, clique em **Extensões → Apps Script**.
3. Apague o que estiver escrito no editor, cole todo o conteúdo do arquivo
   `Codigo.gs` (desta pasta) e clique no ícone de disquete para **salvar**.
4. Clique em **Implantar → Nova implantação**.
   - Na engrenagem ao lado de "Selecione o tipo", escolha **App da Web**.
   - **Executar como:** Eu (seu e-mail).
   - **Quem pode acessar:** Qualquer pessoa.
   - Clique em **Implantar**.
5. O Google vai pedir autorização. Clique em **Autorizar acesso**, escolha sua conta.
   Se aparecer "O Google não verificou este app", clique em **Avançado →
   Acessar (não seguro)**. É normal: o app é seu e só mexe nesta planilha.
6. Copie a **URL do App da Web** (termina em `/exec`) e mande para quem cuida do site.

Para testar, abra essa URL no navegador: deve aparecer
`"Planilha de receitas funcionando."`.

A aba **Contatos** é criada sozinha no primeiro cadastro.

## Se precisar mudar o script depois

Depois de editar o código, vá em **Implantar → Gerenciar implantações**, clique no
lápis, em **Versão** escolha **Nova versão** e clique em **Implantar**.
Assim a URL continua a mesma.

## Pedidos para apagar dados (LGPD)

Se um cliente pedir pelo WhatsApp para apagar os dados, é só achar o telefone
na planilha e excluir a linha inteira.

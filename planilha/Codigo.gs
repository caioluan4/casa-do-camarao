/**
 * Recebe os cadastros da página de receitas (casadocamaraoam1.com.br/receitas/)
 * e grava na aba "Contatos" desta planilha.
 *
 * Como instalar: veja COMO-CONFIGURAR.md, na mesma pasta.
 *
 * Colunas: Data do cadastro | Nome | Telefone | WhatsApp | Aceita mensagens | Atualizado em
 * Se o mesmo telefone se cadastrar de novo, a linha existente é atualizada (não duplica).
 * Planilha antiga, com coluna "Sobrenome": no primeiro cadastro (ou rodando juntarNomeESobrenome)
 * o sobrenome é juntado ao nome e a coluna é apagada.
 */

var NOME_ABA = 'Contatos';
var CABECALHO = ['Data do cadastro', 'Nome', 'Telefone', 'WhatsApp', 'Aceita mensagens', 'Atualizado em'];
var COL_NOME = 2;
var COL_TELEFONE = 3;
var COL_ACEITA = 5;

function doPost(e) {
  var p = (e && e.parameter) || {};

  // O site manda "nomeCompleto"; nome + sobrenome fica para envios antigos.
  var nome = limparNome(p.nomeCompleto || ((p.nome || '') + ' ' + (p.sobrenome || '')), 100);
  var tel = String(p.telefone || '').replace(/\D/g, '');
  var aceita = p.aceita === 'sim' ? 'Sim' : 'Não';

  if (!nome || nome.indexOf(' ') === -1 || !/^[1-9]{2}(9\d{8}|[2-5]\d{7})$/.test(tel)) {
    return resposta({ ok: false, erro: 'dados inválidos' });
  }

  var telefone = formatarTelefone(tel);
  var whatsapp = 'https://wa.me/55' + tel;
  var agora = new Date();

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var aba = obterAba();
    var ultima = aba.getLastRow();
    if (ultima > 1) {
      var telefones = aba.getRange(2, COL_TELEFONE, ultima - 1, 1).getDisplayValues();
      for (var i = 0; i < telefones.length; i++) {
        if (telefones[i][0] === telefone) {
          var linha = i + 2;
          // Quem já aceitou continua "Sim": o iPhone esquece o cadastro e a pessoa
          // pode se cadastrar de novo sem marcar a caixa. Para sair, ela pede pelo WhatsApp.
          if (aba.getRange(linha, COL_ACEITA).getDisplayValue() === 'Sim') aceita = 'Sim';
          aba.getRange(linha, COL_NOME).setValue(nome);
          aba.getRange(linha, COL_ACEITA, 1, 2).setValues([[aceita, agora]]);
          return resposta({ ok: true, atualizado: true });
        }
      }
    }
    aba.appendRow([agora, nome, telefone, whatsapp, aceita, agora]);
  } finally {
    lock.releaseLock();
  }
  return resposta({ ok: true });
}

// Abrir a URL do App da Web no navegador mostra esta mensagem: serve para testar.
function doGet() {
  return resposta({ ok: true, mensagem: 'Planilha de receitas funcionando.' });
}

function obterAba() {
  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  var aba = planilha.getSheetByName(NOME_ABA);
  if (!aba) {
    aba = planilha.insertSheet(NOME_ABA);
  }
  if (aba.getLastRow() === 0) {
    aba.appendRow(CABECALHO);
    aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold');
    aba.setFrozenRows(1);
    // Telefone como texto puro, para a planilha não transformar em número.
    aba.getRange('C:C').setNumberFormat('@');
    aba.getRange('A:A').setNumberFormat('dd/mm/yyyy hh:mm');
    aba.getRange('F:F').setNumberFormat('dd/mm/yyyy hh:mm');
    pintarAceite(aba);
  } else if (aba.getRange(1, 3).getDisplayValue() === 'Sobrenome') {
    migrarSobrenome(aba);
  }
  return aba;
}

// Junta "Sobrenome" à coluna "Nome" e apaga a coluna "Sobrenome" (planilhas antigas).
// Acontece sozinho no próximo cadastro; para fazer na hora, escolha
// "juntarNomeESobrenome" no menu de funções do editor e clique em Executar.
function juntarNomeESobrenome() {
  obterAba();
}

function migrarSobrenome(aba) {
  var ultima = aba.getLastRow();
  if (ultima > 1) {
    var valores = aba.getRange(2, 2, ultima - 1, 2).getDisplayValues();
    var nomes = valores.map(function (v) { return [(v[0] + ' ' + v[1]).replace(/\s+/g, ' ').trim()]; });
    aba.getRange(2, 2, ultima - 1, 1).setValues(nomes);
  }
  aba.deleteColumn(3);
  pintarAceite(aba);
}

// Pinta a coluna "Aceita mensagens": Sim em verde, Não em vermelho.
// Para uma planilha que já existe, escolha "aplicarCores" no menu de funções
// do editor e clique em Executar (uma vez só).
function aplicarCores() {
  pintarAceite(obterAba());
}

function pintarAceite(aba) {
  var coluna = aba.getRange('E2:E');
  var regras = aba.getConditionalFormatRules().filter(function (regra) {
    return !regra.getRanges().some(function (r) { return r.getColumn() === COL_ACEITA && r.getNumColumns() === 1; });
  });
  regras.push(SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo('Sim').setBackground('#d9f2e3').setFontColor('#137333').setBold(true)
    .setRanges([coluna]).build());
  regras.push(SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo('Não').setBackground('#fce8e6').setFontColor('#c5221f').setBold(true)
    .setRanges([coluna]).build());
  aba.setConditionalFormatRules(regras);
}

// Só letras, espaço, apóstrofo, ponto e hífen; nunca começa com símbolo
// (evita que a planilha interprete o texto como fórmula).
function limparNome(valor, max) {
  var s = String(valor || '')
    .replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' .-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[' .-]+/, '')
    .slice(0, max)
    .trim();
  return /[A-Za-zÀ-ÖØ-öø-ÿ]{2}/.test(s) ? s : '';
}

function formatarTelefone(d) {
  if (d.length === 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

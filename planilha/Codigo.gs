/**
 * Recebe os cadastros da página de receitas (casadocamaraoam1.com.br/receitas/)
 * e grava na aba "Contatos" desta planilha.
 *
 * Como instalar: veja COMO-CONFIGURAR.md, na mesma pasta.
 *
 * Colunas: Data do cadastro | Nome | Sobrenome | Telefone | WhatsApp | Aceita mensagens | Atualizado em
 * Se o mesmo telefone se cadastrar de novo, a linha existente é atualizada (não duplica).
 */

var NOME_ABA = 'Contatos';
var CABECALHO = ['Data do cadastro', 'Nome', 'Sobrenome', 'Telefone', 'WhatsApp', 'Aceita mensagens', 'Atualizado em'];
var COL_TELEFONE = 4;

function doPost(e) {
  var p = (e && e.parameter) || {};

  var nome = limparNome(p.nome, 40);
  var sobrenome = limparNome(p.sobrenome, 60);
  var tel = String(p.telefone || '').replace(/\D/g, '');
  var aceita = p.aceita === 'sim' ? 'Sim' : 'Não';

  if (!nome || !sobrenome || !/^[1-9]{2}(9\d{8}|[2-5]\d{7})$/.test(tel)) {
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
          if (aba.getRange(linha, 6).getDisplayValue() === 'Sim') aceita = 'Sim';
          aba.getRange(linha, 2, 1, 2).setValues([[nome, sobrenome]]);
          aba.getRange(linha, 6, 1, 2).setValues([[aceita, agora]]);
          return resposta({ ok: true, atualizado: true });
        }
      }
    }
    aba.appendRow([agora, nome, sobrenome, telefone, whatsapp, aceita, agora]);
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
    aba.getRange('D:D').setNumberFormat('@');
    aba.getRange('A:A').setNumberFormat('dd/mm/yyyy hh:mm');
    aba.getRange('G:G').setNumberFormat('dd/mm/yyyy hh:mm');
    pintarAceite(aba);
  }
  return aba;
}

// Pinta a coluna "Aceita mensagens": Sim em verde, Não em vermelho.
// Para uma planilha que já existe, escolha "aplicarCores" no menu de funções
// do editor e clique em Executar (uma vez só).
function aplicarCores() {
  pintarAceite(obterAba());
}

function pintarAceite(aba) {
  var coluna = aba.getRange('F2:F');
  var regras = aba.getConditionalFormatRules().filter(function (regra) {
    return !regra.getRanges().some(function (r) { return r.getColumn() === 6 && r.getNumColumns() === 1; });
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

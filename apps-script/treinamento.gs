// Recebe os cadastros da página /treinamento/ e grava uma linha por envio
// na planilha "Cadastros - Treinamento das escolas parceiras".
// Colar em Extensões > Apps Script da planilha e implantar como
// App da Web (executar como: eu; acesso: qualquer pessoa).

function doPost(e) {
  const p = e.parameter;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
      new Date(),
      p.nome || "",
      p.cargo || "",
      p.participantes || "",
      p.escola || "",
      p.cidade || "",
      "'" + (p.whatsapp || ""),
      p.email || "",
      p.aceite ? "Sim" : "Não",
    ]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

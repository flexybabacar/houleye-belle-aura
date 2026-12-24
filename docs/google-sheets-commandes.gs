/**
 * Houleye : réception des commandes du site dans Google Sheets.
 *
 * À coller dans Extensions > Apps Script du tableur, puis déployer en
 * « Application Web » (Exécuter en tant que : moi ; Accès : tout le monde).
 * Remplacez SECRET par la même valeur que ORDERS_SHEET_SECRET sur le site.
 */
const SECRET = "remplacez-moi-par-un-mot-de-passe-long";
const SHEET_NAME = "Commandes";
const HEADERS = [
  "Date",
  "Référence",
  "Statut",
  "Paiement",
  "Cliente",
  "Téléphone",
  "E-mail",
  "Adresse",
  "Ville",
  "Pays",
  "Articles",
  "Sous-total",
  "Livraison",
  "Total",
];

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (error) {
    return reply({ ok: false, error: "json" });
  }
  if (data.secret !== SECRET) return reply({ ok: false, error: "secret" });

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sheet = getSheet();
    if (data.action === "create") {
      const o = data.order;
      const c = o.customer;
      sheet.appendRow([
        new Date(o.createdAt),
        o.id,
        o.status,
        o.method === "delivery" ? "À la livraison" : "En ligne (PayTech)",
        safe(c.firstName + " " + c.lastName),
        safe(c.phone),
        safe(c.email),
        safe(c.address),
        safe(c.city),
        safe(c.country),
        safe(o.items),
        o.subtotal,
        o.shipping,
        o.total,
      ]);
      return reply({ ok: true });
    }
    if (data.action === "status") {
      const ids = sheet.getRange(1, 2, Math.max(sheet.getLastRow(), 1), 1).getValues();
      for (let row = ids.length - 1; row >= 1; row--) {
        if (ids[row][0] === data.id) {
          sheet.getRange(row + 1, 3).setValue(data.status);
          if (data.payment) sheet.getRange(row + 1, 4).setValue(safe("En ligne : " + data.payment));
          return reply({ ok: true });
        }
      }
      return reply({ ok: false, error: "introuvable" });
    }
    return reply({ ok: false, error: "action" });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

/** Empêche une saisie de la cliente d'être lue comme une formule. */
function safe(value) {
  const text = String(value == null ? "" : value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

// NK Mushrooms Orders — Google Apps Script (free endpoint)
// Setup (one time, Neelan Google account-la):
// 1. script.google.com -> New project -> indha code paste pannunga
// 2. Deploy -> New deployment -> Web app -> Execute as: Me, Who has access: Anyone
// 3. Vandha Web app URL-a website index.html-la SHEET_ENDPOINT-la paste pannanum
var SHEET_ID = '1XcW_saLuwUe-6o7T1qPK_DKSTTm7IP6KWqFEB1iLLSw';
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName('Orders');
  sheet.appendRow([new Date(), d.name || '', d.phone || '', d.address || '',
    d.pincode || '', d.product || '', d.amount || '', d.paymentMethod || '',
    d.status || 'Order received - Payment pending', d.trackId || '']);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

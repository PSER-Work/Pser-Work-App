// ============================================================
// TEHSILS: one line for every tehsil.
//   n   = tehsil name (shown in the app and in the Excel reports)
//   url = the Apps Script "Web app" URL of that tehsil's Google Sheet
//         (Apps Script > Deploy > Manage deployments > copy "Web app" URL, it ends with /exec)
// A line that still contains PASTE_ is shown as "Not connected yet" and is ignored.
// ============================================================
const TEHSILS=[
 {n:'Liaquatpur',        url:'https://script.google.com/macros/s/AKfycbyarXwK_GprPRERQ6yE5euIR3VtONBvOeB8T5NPIrCk_KCTcmTCtqeK60-OnuwaHJCUYw/exec'},
 {n:'Khanpur',     url:'https://script.google.com/macros/s/AKfycby4WYOmykIm9o3I9GdSqS1WlE6H69ht4aBS7fXwWSECUDqyhNpI8pNpMGq--2KO4z901g/exec'},
 {n:'Rahim Yar Khan', url:'PASTE_RAHIM_YAR_KHAN_WEB_APP_URL_HERE'},
 {n:'Sadiqabad',      url:'PASTE_SADIQABAD_WEB_APP_URL_HERE'}
];
// kept for compatibility with older code: the first tehsil
const API_URL=TEHSILS[0].url;

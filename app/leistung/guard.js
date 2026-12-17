/* WiFitPro: Leistungsdiagnostik nur mit Anmeldung (Web-App). Im Claude-Artefakt fehlen Supabase und config.js – dann wirkt diese Datei nicht. */
(function () {
  var C = window.WF_CONFIG;
  if (!window.supabase || !C || !C.supabaseUrl || !C.supabaseKey) return;
  var root = document.documentElement; root.style.visibility = "hidden";
  var back = function () { location.replace("../index.html"); };
  try {
    var sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
    sb.auth.getSession().then(function (r) { if (r && r.data && r.data.session) root.style.visibility = ""; else back(); }, back);
  } catch (e) { back(); }
})();

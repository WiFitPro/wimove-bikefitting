/* WiFitPro: Leistungsdiagnostik nur mit Anmeldung und Freigabe (Web-App). Im Claude-Artefakt fehlen Supabase und config.js – dann wirkt diese Datei nicht. */
(function () {
  var C = window.WF_CONFIG;
  if (!window.supabase || !C || !C.supabaseUrl || !C.supabaseKey) return;
  var root = document.documentElement; root.style.visibility = "hidden";
  var back = function () { location.replace("../index.html"); };
  try {
    var sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
    sb.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session; if (!s) return back();
      return sb.from("profiles").select("*").eq("id", s.user.id).maybeSingle().then(function (q) {
        var p = q && q.data;
        if (p && p.approved && (p.role === "admin" || p.ld === true)) root.style.visibility = ""; else back();   // nur freigeschaltete Konten
      });
    }).catch(back);
  } catch (e) { back(); }
})();

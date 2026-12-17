/* WiFitPro: Leistungsdiagnostik nur mit Anmeldung und Freigabe (Web-App). Im Claude-Artefakt fehlen Supabase und config.js – dann wirkt diese Datei nicht.
   Stellt außerdem LD_HOST bereit: Admin-Erkennung und zentraler Speicher für „Felder verwalten“ (Supabase app_docs, settings/ldfelder). */
(function () {
  var C = window.WF_CONFIG;
  if (!window.supabase || !C || !C.supabaseUrl || !C.supabaseKey) return;
  var root = document.documentElement; root.style.visibility = "hidden";
  var back = function () { location.replace("../index.html"); };
  var setAdmin, PATH = "settings/ldfelder";
  try {
    var sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
    window.LD_HOST = {
      admin: new Promise(function (r) { setAdmin = r; }),
      db: {
        get: function () { return sb.from("app_docs").select("data").eq("path", PATH).maybeSingle().then(function (q) { if (q.error) throw q.error; return q.data ? q.data.data : null; }); },
        set: function (v) { return sb.from("app_docs").upsert({ path: PATH, data: v, updated_at: new Date().toISOString() }).then(function (q) { if (q.error) throw q.error; }); }
      }
    };
    sb.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session; if (!s) return back();
      return sb.from("profiles").select("*").eq("id", s.user.id).maybeSingle().then(function (q) {
        var p = q && q.data;
        if (p && p.approved && (p.role === "admin" || p.ld === true)) { root.style.visibility = ""; setAdmin(p.role === "admin"); } else back();   // nur freigeschaltete Konten
      });
    }).catch(back);
  } catch (e) { back(); }
})();

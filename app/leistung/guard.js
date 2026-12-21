/* WiFitPro: Leistungsdiagnostik nur mit Anmeldung und Freigabe (Web-App). Im Claude-Artefakt fehlen Supabase und config.js – dann wirkt diese Datei nicht.
   Stellt außerdem LD_HOST bereit (Admin-Erkennung, Speicher für „Felder verwalten“: app_docs settings/ldfelder)
   und window.claude.use("db") für die Pakete (app_docs pakete/<id>), damit sie wie im Artefakt zentral für alle gelten. */
(function () {
  var C = window.WF_CONFIG;
  if (!window.supabase || !C || !C.supabaseUrl || !C.supabaseKey) return;
  var root = document.documentElement; root.style.visibility = "hidden";
  var back = function () { location.replace("../index.html"); };
  var setAdmin, setUid, PATH = "settings/ldfelder";
  try {
    var sb = window.supabase.createClient(C.supabaseUrl, C.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
    window.LD_HOST = {
      admin: new Promise(function (r) { setAdmin = r; }),
      uidP: new Promise(function (r) { setUid = r; }),
      db: {
        get: function () { return sb.from("app_docs").select("data").eq("path", PATH).maybeSingle().then(function (q) { if (q.error) throw q.error; return q.data ? q.data.data : null; }); },
        set: function (v) { return sb.from("app_docs").upsert({ path: PATH, data: v, updated_at: new Date().toISOString() }).then(function (q) { if (q.error) throw q.error; }); }
      }
    };
    /* Pakete zentral in Supabase (app_docs, pakete/<id>) statt nur im Browser: gleiche Schnittstelle wie der Speicher im Claude-Artefakt */
    var put = function (path, v) { return sb.from("app_docs").upsert({ path: path, data: v, updated_at: new Date().toISOString() }).then(function (q) { if (q.error) throw q.error; }); };
    var DB = {
      doc: function (path) { return {
        get: function () { return sb.from("app_docs").select("data").eq("path", path).maybeSingle().then(function (q) { if (q.error) throw q.error; return { exists: !!q.data, data: function () { return q.data ? q.data.data : undefined; } }; }); },
        set: function (v) { return put(path, v); },
        delete: function () { return sb.from("app_docs").delete().eq("path", path).then(function (q) { if (q.error) throw q.error; }); }
      }; },
      collection: function (c) { return {
        onSnapshot: function (cb, err) {
          sb.from("app_docs").select("path,data").like("path", c + "/%").then(function (q) {
            if (q.error) { if (err) err(q.error); return; }
            var docs = (q.data || []).filter(function (r) { return r.path.indexOf("/", c.length + 1) < 0; }).map(function (r) { return { id: r.path.slice(c.length + 1), data: function () { return r.data; } }; });
            cb({ empty: !docs.length, docs: docs, metadata: { fromCache: false } });
          }, function (e) { if (err) err(e); });
          return function () {};
        }
      }; }
    };
    if (!window.claude) window.claude = { use: function (n) { return Promise.resolve(n === "db" ? DB : null); } };
    /* Konto für den Reiter „Daten“: angemeldete E-Mail, Abmelden bzw. mit anderem Konto anmelden (Anmeldeseite der Web-App) */
    window.LD_HOST.auth = { email: "", name: "", changePw: function (pw) { return sb.auth.updateUser({ password: pw }).then(function (q) { if (q.error) throw q.error; }); }, signOut: function () { return sb.auth.signOut().catch(function () {}).then(function () { location.replace("../index.html"); }); } };
    sb.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session; if (!s) return back(); window.LD_HOST.uid = s.user.id; setUid(s.user.id);
      window.LD_HOST.auth.email = (s.user && s.user.email) || ""; document.dispatchEvent(new Event("ld-auth"));
      return sb.from("profiles").select("*").eq("id", s.user.id).maybeSingle().then(function (q) {
        var p = q && q.data; if (p) { window.LD_HOST.auth.name = p.full_name || ""; window.LD_HOST.auth.email = p.email || window.LD_HOST.auth.email; document.dispatchEvent(new Event("ld-auth")); }
        if (p && p.approved && (p.role === "admin" || p.ld === true)) { root.style.visibility = ""; setAdmin(p.role === "admin");
          if (p.role !== "admin") { var st = document.createElement("style"); st.textContent = "#ldfDlg{display:none!important}"; document.head.appendChild(st); } }   /* Felder ändern nur Admins; eigene Pakete darf jeder */
        else back();   /* nur freigeschaltete Konten (stand vorher versehentlich im Kommentar und wirkte nicht) */
      });
    }).catch(back);
  } catch (e) { back(); }
})();

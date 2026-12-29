/**
 * Un environnement Worker de test : vraie base, faux seau.
 *
 * LA BASE EST VRAIE. Elle est creee a partir de src/schema.sql, dans un
 * SQLite en memoire. Les contraintes, les index et les types sont donc
 * exactement ceux de la production : un INSERT que ce test accepte, D1
 * l'acceptera, et reciproquement. Un faux objet { prepare: () => {} }
 * n'aurait rien prouve.
 *
 * LE SEAU EST FAUX, parce que R2 n'a pas d'equivalent local. Il tient
 * dans une Map et respecte la surface utilisee par le code : put, get,
 * delete, list. Il compte aussi ses appels, ce qui permet de verifier
 * qu'un objet orphelin est bien retire.
 */
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

/** Enveloppe SQLite dans l'interface de D1. */
function baseD1(sqlite) {
  const prepare = (sql) => {
    const lecture = /^\s*(SELECT|WITH)/i.test(sql);
    let args = [];
    const self = {
      bind: (...a) => { args = a; return self; },
      all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
      first: async () => sqlite.prepare(sql).get(...args) ?? null,
      run: async () => {
        if (lecture) return { meta: { changes: 0 } };
        const r = sqlite.prepare(sql).run(...args);
        return { meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
      },
      _exec: () => sqlite.prepare(sql).run(...args),
    };
    return self;
  };
  return {
    prepare,
    // D1 execute le lot dans une seule transaction.
    batch: async (liste) => {
      sqlite.exec("BEGIN");
      try { liste.forEach((p) => p._exec()); sqlite.exec("COMMIT"); }
      catch (e) { sqlite.exec("ROLLBACK"); throw e; }
      return liste.map(() => ({ meta: { changes: 1 } }));
    },
  };
}

/** Un seau R2 en memoire. */
function seau() {
  const m = new Map();
  const appels = { put: 0, get: 0, delete: 0, list: 0 };
  return {
    _objets: m,
    _appels: appels,
    put: async (cle, corps, opts) => {
      appels.put++;
      const o = corps instanceof Uint8Array ? corps : new Uint8Array(corps);
      m.set(cle, { octets: o, type: opts?.httpMetadata?.contentType || "" });
      return { key: cle };
    },
    get: async (cle) => {
      appels.get++;
      const o = m.get(cle);
      if (!o) return null;
      return { body: o.octets, httpMetadata: { contentType: o.type },
               size: o.octets.length };
    },
    delete: async (cle) => { appels.delete++; m.delete(cle); },
    list: async ({ prefix } = {}) => {
      appels.list++;
      return { objects: [...m.entries()]
        .filter(([k]) => !prefix || k.startsWith(prefix))
        .map(([k, v]) => ({ key: k, size: v.octets.length, uploaded: new Date() })) };
    },
  };
}

export function fauxEnv({ avecSeau = true } = {}) {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(readFileSync(new URL("../src/schema.sql", import.meta.url), "utf8"));
  const FICHIERS = avecSeau ? seau() : undefined;
  return { DB: baseD1(sqlite), FICHIERS, _sqlite: sqlite,
           ADMIN_TEAM: "grafycom", ADMIN_AUD: "aud-de-test" };
}

/** Un fichier image reel, reconnaissable a ses octets. */
export function image(tete, octets = 1024) {
  const u = new Uint8Array(octets);
  u.set(typeof tete === "string" ? [...tete].map((c) => c.charCodeAt(0)) : tete);
  return u;
}
export const JPEG = (o) => image([0xff, 0xd8, 0xff, 0xe0], o);
export const PNG = (o) => image([0x89, 0x50, 0x4e, 0x47], o);
export const HEIC = (o) => image([0, 0, 0, 0x18, ...[..."ftypheic"].map((c) => c.charCodeAt(0))], o);

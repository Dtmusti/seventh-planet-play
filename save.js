/* Tarayıcı depolaması için küçük ve güvenli arayüz. Yerel dosya kısıtlarında
 * depolama kullanılamazsa oyun yine normal şekilde çalışmaya devam eder. */
const GameSave = {
  key: window.SARM_DEMO ? "seventh-planet-sarm-3d-demo-v2" : "seventh-planet-sarm-save-v1",
  load() {
    try {
      const raw = window.localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  },
  store(data) {
    try {
      window.localStorage.setItem(this.key, JSON.stringify(data));
      return true;
    } catch (_) {
      return false;
    }
  },
  clear() {
    try { window.localStorage.removeItem(this.key); } catch (_) { /* Depolama isteğe bağlıdır. */ }
  },
};

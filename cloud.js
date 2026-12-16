/* Hesap oturumu ve bulut kayıt katmanı. Oyun, bağlantı yoksa yalnızca yerel
 * kayıtla çalışmaya devam eder. */
const CloudSave = (() => {
  let client = null;
  let user = null;
  let queuedCampaign = null;
  let pushTimer = null;

  let syncedUser = null, revision = null, writing = false;
  const report = message => window.dispatchEvent(new CustomEvent("cloud-status", { detail: message }));
  const ready = () => Boolean(!window.SARM_DEMO && window.supabase && CLOUD_CONFIG?.url && CLOUD_CONFIG?.publishableKey);
  const emit = () => window.dispatchEvent(new CustomEvent("seventh-planet-cloud-auth", { detail: { user } }));

  async function init() {
    if (!ready()) return null;
    if (!client) client = window.supabase.createClient(CLOUD_CONFIG.url, CLOUD_CONFIG.publishableKey);
    const { data } = await client.auth.getSession();
    user = data.session?.user || null;
    client.auth.onAuthStateChange((_event, session) => { if (session?.user?.id !== user?.id) {
        syncedUser = queuedCampaign = null;
        window.clearTimeout(pushTimer);
      }
      user = session?.user || null;
      emit(); });
    emit();
    return user;
  }

  async function signUp(email, password) {
    if (!client) await init();
    return client.auth.signUp({ email, password });
  }

  async function signIn(email, password) {
    if (!client) await init();
    return client.auth.signInWithPassword({ email, password });
  }

  async function signOut() {
    if (!client) return { error: null };
    return client.auth.signOut();
  }

  async function pull() {
    const id = user?.id;
    if (!id) throw Error("Oturum yok");
    syncedUser = null;
    const { data, error } = await client.from("player_saves").select("save_data,updated_at").eq("user_id", id).maybeSingle();
    if (error || user?.id !== id) throw error || Error("Oturum değişti");
    revision = data?.updated_at || null;
    syncedUser = id;
    return data?.save_data || null;
  }

  async function pushNow() {
    if (writing || !queuedCampaign || !syncedUser || syncedUser !== user?.id) return;
    const id = syncedUser, campaign = queuedCampaign;
    queuedCampaign = null;
    writing = true;
    try {
      const table = client.from("player_saves");
      const row = { user_id:id, save_data:campaign, updated_at:new Date().toISOString() };
      const query = revision ? table.update(row).eq("user_id",id).eq("updated_at",revision) : table.insert(row);
      const { data, error } = await query.select("updated_at").maybeSingle();
      if (syncedUser !== id) return;
      if (error || !data) {
        if (error && error.code !== "23505") throw error;
        syncedUser = null;
        report("Bulut kaydı değişti. Yerel kayıt korundu. Yeniden eşitlemek için ana menüyü aç.");
        return;
      }
      revision = data.updated_at;
      report("Buluta kaydedildi · " + new Date().toLocaleTimeString("tr-TR"));
    } catch {
      if (syncedUser === id) {
        queuedCampaign ||= campaign;
        report("Buluta yazılamadı. Yerel kayıt korunuyor, yeniden denenecek.");
      }
    } finally {
      writing = false;
      if (queuedCampaign && syncedUser) schedule(5000);
    }
  }

  function schedule(delay) {
    window.clearTimeout(pushTimer);
    pushTimer = window.setTimeout(pushNow,delay);
  }
  function queuePush(campaign) {
    if (!user || syncedUser !== user.id) return;
    queuedCampaign = campaign;
    schedule(document.hidden ? 0 : 900);
  }
  async function reset(email) {
    if (!client) await init();
    return client.auth.resetPasswordForEmail(email, {redirectTo: new URL(".",location.href).href});
  }
  return {
    init, signUp, signIn, signOut, pull, queuePush, reset,
    changePassword: password => client.auth.updateUser({password}),
    get user() { return user; },
    get enabled() { return ready(); },
  };
})();

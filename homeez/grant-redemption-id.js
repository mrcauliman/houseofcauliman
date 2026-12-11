(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.HOMEEZ_GRANT_REDEMPTION = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var KEY = 'homeez_grant_redemption_v1';
  var CLAIM_KEY = 'homeez_grant_claim_v1';
  function defaultStore() {
    try { if (typeof localStorage !== 'undefined') return localStorage; } catch (e) {}
    throw new Error('Browser storage is required to safely retry granted turns.');
  }
  function pendingSlot(account, series) { return KEY + ':' + encodeURIComponent(account) + ':' + encodeURIComponent(series); }
  function loadPending(store, account, series) {
    store = store || defaultStore();
    try { return JSON.parse((account && series ? store.getItem(pendingSlot(account, series)) : null) || store.getItem(KEY) || 'null'); } catch (e) { return null; }
  }
  function persistPending(record, store) {
    store = store || defaultStore();
    // MUST be written before the redeem request leaves the machine.
    var key = pendingSlot(record.account, record.series);
    var raw = JSON.stringify(record);
    store.setItem(key, raw);
    if (store.getItem(key) !== raw) throw new Error('Could not save the pending redemption. No request was sent.');
  }
  function clearPending(account, series, redemptionKey, store) {
    store = store || defaultStore();
    var cur = loadPending(store, account, series);
    if (cur && cur.account === account && cur.series === series && (!redemptionKey || cur.redemptionKey === redemptionKey)) {
      store.removeItem(pendingSlot(account, series));
      var old = loadPending(store);
      if (old && old.account === account && old.series === series && old.redemptionKey === cur.redemptionKey) store.removeItem(KEY);
    }
  }
  function newId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    var b = (typeof crypto !== 'undefined' && crypto.getRandomValues) ? crypto.getRandomValues(new Uint8Array(16)) : null;
    if (!b) throw new Error('Cannot generate a redemption id');
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    var h = [];
    for (var i = 0; i < 16; i++) h.push((b[i] + 0x100).toString(16).slice(1));
    return h.slice(0, 4).join('') + '-' + h[4] + h[5] + '-' + h[6] + h[7] + '-' + h[8] + h[9] + '-' + h.slice(10).join('');
  }
  function requiredId(account, series, store) {
    if (!account || !series) throw new Error('account and series are required to create a redemption id');
    store = store || defaultStore();
    var cur = loadPending(store, account, series);
    if (cur && cur.account === account && cur.series === series && typeof cur.redemptionKey === 'string' && cur.redemptionKey.length >= 8) {
      return cur.redemptionKey;
    }
    var id = newId();
    persistPending({ account: account, series: series, redemptionKey: id, createdAt: Date.now() }, store);
    return id;
  }
  function loadClaims(store) {
    store = store || defaultStore();
    try { return JSON.parse(store.getItem(CLAIM_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function requiredClaimId(account, grantRef, store) {
    if (!account || !grantRef) throw new Error('account and grantRef are required to create a claim id');
    store = store || defaultStore();
    var all = loadClaims(store);
    var slot = String(account) + '::' + String(grantRef);
    if (typeof all[slot] === 'string' && all[slot].length >= 8) return all[slot];
    var id = newId();
    all[slot] = id;
    // MUST be written before the claim request leaves the machine.
    var raw = JSON.stringify(all);
    store.setItem(CLAIM_KEY, raw);
    if (store.getItem(CLAIM_KEY) !== raw) throw new Error('Could not save the pending gift. No request was sent.');
    return id;
  }
  function clearClaim(account, grantRef, claimKey, store) {
    store = store || defaultStore();
    var all = loadClaims(store);
    var slot = String(account) + '::' + String(grantRef);
    if (all[slot] && (!claimKey || all[slot] === claimKey)) {
      delete all[slot];
      store.setItem(CLAIM_KEY, JSON.stringify(all));
    }
  }
  return { KEY: KEY, CLAIM_KEY: CLAIM_KEY, requiredId: requiredId, loadPending: loadPending, persistPending: persistPending, clearPending: clearPending, requiredClaimId: requiredClaimId, loadClaims: loadClaims, clearClaim: clearClaim };
});

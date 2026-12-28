/* Saves one record per player in Firebase. Players can write only their own; see firestore.rules. */
(() => {
  const cfg = window.FIREBASE_CONFIG || {};
  if (!window.firebase || !cfg.projectId || cfg.projectId === 'YAHAN_DAALO') return;
  firebase.initializeApp(cfg);
  const signedIn = firebase.auth().setPersistence('local')
    .then(() => new Promise(done => { const off = firebase.auth().onAuthStateChanged(u => { off(); done(u); }); }))
    .then(u => u || firebase.auth().signInAnonymously().then(r => r.user));
  window.claude = { use: async name => {
    if (name !== 'db' && name !== 'user') return null;
    try {
      const user = await signedIn;
      if (name === 'user') return { id: async () => user.uid, canEdit: async () => false };
      return { doc: path => firebase.firestore().doc(path) };
    } catch (e) { return null; }
  } };
})();

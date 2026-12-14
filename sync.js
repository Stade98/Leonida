// Leonida: sincronizzazione con Firebase, nello stesso progetto e con lo stesso account di Plancia.
// I progressi stanno in leonida/<id dell'account>: solo il titolare li legge e li scrive (vedi regole-firestore.txt).
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const cfg = {
  apiKey: 'AIzaSyAsvyHJN7WFBA2XP-5ZXYYLcMt97LF7KfM',
  authDomain: 'plancia-a4e81.firebaseapp.com',
  projectId: 'plancia-a4e81',
  storageBucket: 'plancia-a4e81.firebasestorage.app',
  messagingSenderId: '186385561389',
  appId: '1:186385561389:web:f9fb8edbe91d167712c5a4'
};
const app = initializeApp(cfg);
const auth = getAuth(app);
const db = getFirestore(app);
const ERR = {
  'auth/invalid-email': 'L’indirizzo email non è valido.',
  'auth/missing-password': 'Inserisci la password.',
  'auth/invalid-credential': 'Email o password non corrette.',
  'auth/wrong-password': 'Email o password non corrette.',
  'auth/user-not-found': 'Nessun account con questa email.',
  'auth/too-many-requests': 'Troppi tentativi. Attendi qualche minuto e riprova.',
  'auth/network-request-failed': 'Nessuna connessione. Riprova quando sei online.',
  'permission-denied': 'Il salvataggio online non è ancora attivo: manca la regola di Firestore per Leonida.'
};
let st = { ready: false, email: null, msg: '' }, uid = null, unsub = null, pushT = null, lastPushed = 0;
const say = m => { st.msg = m; window.LeoApp && LeoApp.renderAccount(); };

onAuthStateChanged(auth, async user => {
  st.ready = true; st.email = user ? user.email : null; uid = user ? user.uid : null;
  if (unsub) { unsub(); unsub = null; }
  if (!user) { say(''); return; }
  const ref = doc(db, 'leonida', uid);
  try {
    const snap = await getDoc(ref);
    const local = LeoApp.state;
    if (!snap.exists() || !snap.data().d) await push(local, true);
    else { const remote = JSON.parse(snap.data().d); if ((remote.t || 0) > (local.t || 0)) LeoApp.apply(remote); else if ((local.t || 0) > (remote.t || 0)) await push(local, true); }
    unsub = onSnapshot(ref, s => { if (!s.exists() || !s.data().d) return; const r = JSON.parse(s.data().d); if ((r.t || 0) > lastPushed) LeoApp.apply(r); });
    say('Sincronizzato.');
  } catch (e) { say(ERR[e.code] || 'Sincronizzazione non riuscita: ' + (e.code || e.message)); }
});

async function push(state, now) {
  if (!uid) return;
  const run = async () => {
    try { lastPushed = state.t || Date.now(); await setDoc(doc(db, 'leonida', uid), { d: JSON.stringify(state), t: lastPushed }); say('Salvato sul tuo account.'); }
    catch (e) { say(ERR[e.code] || 'Salvataggio online non riuscito: ' + (e.code || e.message)); }
  };
  clearTimeout(pushT);
  if (now) return run();
  pushT = setTimeout(run, 400);
}

window.LeoSync = {
  status: () => st,
  push: s => push(s),
  login: async (email, pw) => { try { await signInWithEmailAndPassword(auth, (email || '').trim(), pw || ''); } catch (e) { say(ERR[e.code] || 'Accesso non riuscito.'); } },
  logout: () => signOut(auth)
};
window.LeoApp && LeoApp.renderAccount();

import {firebaseConfig} from './firebase-config.js';
import {loginURL} from './auth-return.js';
const root=document.documentElement;
const status=document.getElementById('eth-login-status');
const link=document.getElementById('eth-login-link');
link.href=loginURL();
let auth, initialized=false;
function lock(){root.dataset.ethAuth='waiting';}
function render(u){if(u){delete root.dataset.ethAuth;}else{lock();status.textContent='इस resource को खोलने के लिए Email ID से Login करें।';location.replace(loginURL());}}
function fail(){lock();status.textContent='Login session check failed. Check your internet connection and try signing in again.';}
window.addEventListener('pagehide',lock);
window.addEventListener('pageshow',e=>{if(e.persisted&&initialized){render(auth.currentUser);}});
try{const base='https://www.gstatic.com/firebasejs/12.6.0/';const [app,api]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js')]);auth=api.getAuth(app.getApps().length?app.getApp():app.initializeApp(firebaseConfig));api.onAuthStateChanged(auth,u=>{initialized=true;render(u);},fail);}catch{fail();}

import { firebaseConfig } from './firebase-config.js';
const base='https://www.gstatic.com/firebasejs/12.6.0/';
try {
 const [app,api]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js')]);
 const auth=api.getAuth(app.getApps().length?app.getApp():app.initializeApp(firebaseConfig));
 api.onAuthStateChanged(auth,user=>{
  const greeting=document.getElementById('front-greeting');
  if(greeting) greeting.textContent=user?`Welcome back, ${user.displayName||'Student'}! Choose a folder to continue learning.`:'Welcome to Electro Tech Hub. Choose a folder to explore tutorials, study notes and tools.';
  document.querySelectorAll('.front-account').forEach(a=>{a.href=user?'dashboard.html':'account.html';a.textContent=user?'My Student Dashboard →':'Login / Register →';});
  document.querySelectorAll('.auth-nav,.auth-mobile').forEach(a=>{
   a.href=user?'dashboard.html':'account.html';
   a.title=user?'Student Dashboard':'Login / Register';
   a.setAttribute('aria-label',a.title);
   if(a.classList.contains('auth-nav'))a.textContent=user?'My Account':'Login / Register';
  });
 });
} catch { /* Public homepage remains usable if Auth is offline. */ }

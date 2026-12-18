"use strict";
const access=document.getElementById('access-screen'),shell=document.getElementById('portal-shell'),pw=document.getElementById('shared-password');
document.getElementById('show-password').addEventListener('click',e=>{const visible=pw.type==='password';pw.type=visible?'text':'password';e.currentTarget.textContent=visible?'Ocultar':'Mostrar'});
document.getElementById('preview-enter').addEventListener('click',()=>{pw.value='';access.hidden=true;shell.hidden=false;window.scrollTo(0,0)});
document.getElementById('demo-exit').addEventListener('click',()=>{shell.hidden=true;access.hidden=false;window.scrollTo(0,0)});

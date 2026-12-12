import React from 'react';import {createRoot} from 'react-dom/client';import {BrowserRouter} from 'react-router-dom';
import App from './App.jsx';import {LangProvider} from './lang.jsx';import './index.css';
document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('.btn,nav a,.card');if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')});
createRoot(document.getElementById('root')).render(<BrowserRouter><LangProvider><App/></LangProvider></BrowserRouter>);
if('serviceWorker' in navigator&&import.meta.env.PROD)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));

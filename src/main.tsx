import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserPreferencesProvider } from './contexts/UserPreferencesContext';
import { Toaster } from './components/ui/toaster';

// Development error overlay helpers: capture uncaught errors and display them in the page
function renderErrorOverlay(message: string) {
  try {
    const root = document.getElementById('root');
    if (root) {
      root.innerHTML = '';
      const pre = document.createElement('pre');
      pre.style.whiteSpace = 'pre-wrap';
      pre.style.background = '#fff';
      pre.style.color = '#c00';
      pre.style.padding = '16px';
      pre.style.border = '1px solid #fcc';
      pre.style.borderRadius = '6px';
      pre.textContent = message;
      root.appendChild(pre);
    } else {
      // fallback to body
      document.body.innerHTML = `<pre style="white-space:pre-wrap;background:#fff;color:#c00;padding:16px;border:1px solid #fcc;border-radius:6px">${message}</pre>`;
    }
  } catch (e) {
    // ignore
    // eslint-disable-next-line no-console
    console.error('Failed to render error overlay', e);
  }
}

window.addEventListener('error', (ev) => {
  const err = ev.error || ev.message || String(ev);
  renderErrorOverlay(String(err));
});

window.addEventListener('unhandledrejection', (ev) => {
  const reason = (ev.reason && (ev.reason.stack || ev.reason.message)) || String(ev.reason || ev);
  renderErrorOverlay(String(reason));
});

try {
  // Quick runtime sanity checks — these will appear in the browser console immediately
  try {
    // eslint-disable-next-line no-console
    console.log('[main] script loaded');
    const _root = document.getElementById('root');
    if (_root) {
      // temporary visual marker so we can see JS ran before React mounts
      const marker = document.createElement('div');
      marker.id = 'js-check-marker';
      marker.textContent = 'JS RUNNING — mounting app...';
      marker.style.position = 'fixed';
      marker.style.top = '8px';
      marker.style.right = '8px';
      marker.style.background = '#10b981';
      marker.style.color = 'white';
      marker.style.padding = '6px 10px';
      marker.style.zIndex = '99999';
      marker.style.borderRadius = '6px';
      marker.style.fontFamily = 'Arial, sans-serif';
      marker.style.fontSize = '13px';
      document.body.appendChild(marker);
    }
  } catch (e) {
    // ignore
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <UserPreferencesProvider>
        <NotificationProvider>
          <App />
          <Toaster />
        </NotificationProvider>
      </UserPreferencesProvider>
    </StrictMode>,
  );
} catch (e: unknown) {
  renderErrorOverlay(String(e));
}

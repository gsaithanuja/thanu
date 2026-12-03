(() => {
  const showOfflineMessage = () => {
    let notice = document.getElementById('fun-world-offline-notice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'fun-world-offline-notice';
      notice.setAttribute('role', 'status');
      notice.textContent = 'You are offline. Your account and saved learning progress need an internet connection.';
      Object.assign(notice.style, {
        position: 'fixed', bottom: '12px', left: '12px', right: '12px', zIndex: '99999',
        padding: '14px 18px', borderRadius: '18px', background: '#fff0c7', color: '#513a00',
        boxShadow: '0 5px 20px #55334433', font: '600 16px/1.4 system-ui, sans-serif', textAlign: 'center'
      });
      document.body.append(notice);
    }
  };
  const hideOfflineMessage = () => document.getElementById('fun-world-offline-notice')?.remove();
  window.addEventListener('offline', showOfflineMessage);
  window.addEventListener('online', hideOfflineMessage);
  if (!navigator.onLine) showOfflineMessage();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // The site remains usable; service workers require HTTPS or localhost.
      });
    });
  }

  let installPrompt;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    if (document.getElementById('fun-world-install-button')) return;
    const button = document.createElement('button');
    button.id = 'fun-world-install-button';
    button.type = 'button';
    button.textContent = '📲 Install Fun World';
    Object.assign(button.style, {
      position: 'fixed', top: '12px', left: '12px', zIndex: '99998', border: '0',
      borderRadius: '999px', padding: '12px 16px', background: '#ff75a0', color: '#fff',
      boxShadow: '0 4px 14px #55334433', font: '700 15px system-ui, sans-serif', cursor: 'pointer'
    });
    button.addEventListener('click', async () => {
      if (!installPrompt) return;
      await installPrompt.prompt();
      installPrompt = null;
      button.remove();
    });
    document.body.append(button);
  });
  window.addEventListener('appinstalled', () => document.getElementById('fun-world-install-button')?.remove());

  const shareButton = document.getElementById('share-fun-world');
  shareButton?.addEventListener('click', async () => {
    const link = location.origin + '/';
    const shareData = { title: 'Fun World', text: 'Join me on Fun World, a fun learning adventure!', url: link };
    const status = document.getElementById('share-status');
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        if (status) status.textContent = 'Thanks for sharing Fun World!';
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(link);
        if (status) status.textContent = 'Fun World link copied. Send it to your friends!';
      } else {
        window.prompt('Copy this link and send it to your friends:', link);
      }
    } catch (error) {
      if (error?.name !== 'AbortError' && status) status.textContent = 'Please copy this link to share Fun World: ' + link;
    }
  });
})();

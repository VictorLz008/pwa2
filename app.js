if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/pwa/service-worker.js')
    .then(() => console.log('Service Worker registrado'))
    .catch(err => console.log('Error al registrar Service Worker:', err));
}

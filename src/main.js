import './globals.js';
import './app.jsx';

function watchServiceWorkerUpdates(serviceWorker) {
    const banner = document.getElementById('sw-update');
    const refresh = document.getElementById('sw-refresh');
    const dismiss = document.getElementById('sw-dismiss');
    let registration;
    let controller = serviceWorker.controller;
    let updatedController;
    let dismissedWorker;
    let requestedWorker;
    let reloading = false;

    const availableWorker = () => controller && (registration?.waiting || updatedController);
    const render = () => {
        const worker = requestedWorker || availableWorker();
        banner.hidden = !worker || worker === dismissedWorker;
        refresh.disabled = dismiss.disabled = Boolean(requestedWorker);
    };
    const reload = () => {
        if (reloading) return;
        reloading = true;
        window.location.reload();
    };

    serviceWorker.addEventListener('controllerchange', () => {
        const previous = controller;
        controller = serviceWorker.controller;
        if (!previous || !controller || previous === controller) return;
        if (controller === requestedWorker) {
            reload();
            return;
        }
        updatedController = controller;
        render();
    });

    refresh.addEventListener('click', () => {
        const worker = availableWorker();
        if (!worker || requestedWorker || reloading) return;
        if (worker === serviceWorker.controller) {
            reload();
            return;
        }
        requestedWorker = worker;
        worker.addEventListener('statechange', () => {
            if (worker.state === 'redundant' && requestedWorker === worker) {
                requestedWorker = undefined;
                render();
            }
        });
        worker.postMessage({ type: 'SKIP_WAITING' });
        render();
    });

    dismiss.addEventListener('click', () => {
        dismissedWorker = availableWorker();
        render();
    });

    const registerSW = async () => {
        try {
            registration = await serviceWorker.register('/sw.js');
        } catch {
            return;
        }
        if (!registration) return;

        const observeInstalling = () => {
            registration.installing?.addEventListener('statechange', render);
        };
        registration.addEventListener('updatefound', observeInstalling);
        observeInstalling();
        render();
    };
    if (document.readyState === 'complete') {
        registerSW();
    } else {
        window.addEventListener('load', registerSW);
    }
}

if ('serviceWorker' in navigator) {
    watchServiceWorkerUpdates(navigator.serviceWorker);
}

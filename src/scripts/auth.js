import { initApp, state } from "./core.js";

function handleAuth() {
    const input = document.getElementById('master-key').value;

    /* Si no hay key almacenada, se almacena */
    if (!state.masterKey) {
        state.masterKey = input; // Asignamos la clave ingresada al estado de la sesisón.
        localStorage.setItem('sf_master', input); // Almacenamos en LS la clave.
    }

    // Validación de clave.
    if (input === state.masterKey) {
        document.getElementById('auth-gateway').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
        setTimeout(() => 
            document.getElementById('main-app').classList.add('opacity-100'), 
        50);

        console.log("Clave válida, iniciando app...");

        initApp();
    } else {
        const inputEl = document.getElementById('master-key');
        inputEl.classList.add('shake', 'border-danger');
        setTimeout(() => 
            inputEl.classList.remove('shake', 'border-danger'),
        500);
    }
}

document.getElementById('btn-unlock').addEventListener('click', handleAuth);

document.getElementById('master-key').onkeypress = (e) => {
    if (e.key === 'Enter') handleAuth();
};
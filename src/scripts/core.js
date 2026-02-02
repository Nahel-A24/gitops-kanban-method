
let time = 60; /* <-- El tiempo que indique el usuario * 60, por defecto 120 minutos o 2 h */

export let state = {
    tasks: JSON.parse(localStorage.getItem('sf_tasks')) || [],
    mode: localStorage.getItem('sf_mode') || 'local',
    activeId: null,
    timer: time || 120 * 60,
    timerRunning: false,
    masterKey: localStorage.getItem('sf_master') || null
};

export function initApp() {
    
}
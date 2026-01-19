const regForm = document.getElementById('regForm');
const regStatus = document.getElementById('regStatus');
const regBtn = document.getElementById('regBtn');


const simulateNetworkRequest = (ms) => new Promise(resolve => setTimeout(resolve, ms));

regForm.addEventListener('submit', async (event) => {
    event.preventDefault(); 

    const username = document.getElementById('username').value;

    
    regBtn.disabled = true;
    regBtn.classList.add('btn-disabled');
    regBtn.innerText = 'Ellenőrzés...';
    
    regStatus.style.display = 'flex';
    regStatus.className = 'message-box waiting';
    regStatus.innerHTML = 'Adatok ellenőrzése és tárolása folyamatban...';


    await simulateNetworkRequest(2000);

    
    if (username.toLowerCase() === 'admin') {
        regStatus.className = 'message-box error';
        regStatus.innerHTML = '❌ Hiba: Ez a felhasználónév már foglalt! Kérjük, válassz másikat.';
    } else {
        regStatus.className = 'message-box success';
        regStatus.innerHTML = '🎉 Sikeres regisztráció! Az adataidat aszinkron módon feldolgoztuk és tároltuk.';
        regForm.reset();
    }

    regBtn.disabled = false;
    regBtn.classList.remove('btn-disabled');
    regBtn.innerText = 'Regisztráció';
});
const actionBtn = document.getElementById('actionBtn');
const statusBox = document.getElementById('statusBox');
const clickCounterSpan = document.getElementById('clickCounter');
let clickCount = 0;


const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

actionBtn.addEventListener('click', async () => {

    clickCount++;
    clickCounterSpan.innerText = clickCount;


    actionBtn.disabled = true;
    actionBtn.classList.add('btn-disabled');
    
    statusBox.style.display = 'flex';
    statusBox.className = 'message-box waiting';
    statusBox.innerHTML = '⏳ Várakozás 1 másodpercig...';

    await wait(1000);


    actionBtn.disabled = false;
    actionBtn.classList.remove('btn-disabled');
    
    statusBox.className = 'message-box success';
    statusBox.innerHTML = '✅ Üzenet megjelenítve! A gombra kattintottál és 1 másodperc után ez az üzenet jelent meg.';
});
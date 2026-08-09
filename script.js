const navItems = document.querySelectorAll('.sidebar ul li');

navItems.forEach(item => {
    item.addEventListener('click', function() {
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
    });
});

setInterval(() => {
    const numbers = document.querySelectorAll('.stat-card .numbers');
    
    let randomCpu = Math.floor(Math.random() * 25) + 35;
    let randomMem = (Math.random() * 5 + 65).toFixed(1);
    
    if(numbers[0]) numbers[0].innerText = randomCpu + '%';
    if(numbers[1]) numbers[1].innerText = randomMem + ' GB';
}, 3000);

const deployBtn = document.getElementById('deploy-btn');
const deployLog = document.getElementById('deploy-log');

if(deployBtn) {
    deployBtn.addEventListener('click', () => {
        deployBtn.innerText = "Provisioning...";
        deployBtn.style.opacity = "0.7";
        deployBtn.disabled = true;
        
        deployLog.innerHTML = "> [INFO] Initializing handshake with AWS US-East region...<br>";
        
        setTimeout(() => {
            deployLog.innerHTML += "> [INFO] Allocating secure container cluster...<br>";
        }, 1000);

        setTimeout(() => {
            deployLog.innerHTML += "> [SUCCESS] Instance deployed and linked successfully!";
            deployBtn.innerText = "Launch Instance";
            deployBtn.style.opacity = "1";
            deployBtn.disabled = false;
        }, 2500);
    });
}
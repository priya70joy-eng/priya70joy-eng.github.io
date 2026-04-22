const output = document.getElementById('output');
const input = document.getElementById('command-input');
const intelPopup = document.getElementById('intel-popup');
const closePopupButton = document.getElementById('close-popup');
const finalLoading = document.getElementById('final-loading');
const celebrationScreen = document.getElementById('celebration-screen');
const shivaEasterEgg = document.getElementById('shiva-easter-egg');
const thunderSound = document.getElementById('thunder-sound');

const phase2Container = document.getElementById('phase2-container');
const phase2Timer = document.getElementById('phase2-timer');
const phase2Button = document.getElementById('phase2-button');
const phase3Container = document.getElementById('phase3-container');
const phase3Timer = document.getElementById('phase3-timer');
const phase3Button = document.getElementById('phase3-button');
const terminalTimerContainer = document.getElementById('terminal-timer-container');
const terminalTimerVal = document.getElementById('terminal-timer-val');
const finalGreetingScreen = document.getElementById('final-greeting-screen');
const videoScreen = document.getElementById('video-screen');
const birthdayVideo = document.getElementById('birthday-video');
const clickMeBtn = document.getElementById('click-me-btn');
const teaPopup = document.getElementById('tea-popup');
const teaYes = document.getElementById('tea-yes');
const teaNo = document.getElementById('tea-no');
const teaQuestion = document.getElementById('tea-question');

const TARGET_IP = "192.168.28.9";
const USERNAME = "priyabrata";
const PASSWORD = "23042007";

let state = 'INIT'; // INIT, POPUP, NMAP_DONE, WAITING, FTP_PROMPT, USER_WAIT, PASS_WAIT, LOADING, REVEALED, PHASE2_WAITING_CMD, FINAL_REVEALED, PHASE3_WAITING_CMD, PROPOSAL_WAIT, LOVE_WAIT, VIDEO_REVEALED

function print(text, color = null, delay = 0) {
    return new Promise(resolve => {
        setTimeout(() => {
            const p = document.createElement('p');
            if (color) p.style.color = color;
            p.textContent = text;
            output.appendChild(p);
            output.scrollTop = output.scrollHeight;
            resolve();
        }, delay);
    });
}

async function initSystem() {
    await print("Initializing system...", "#00ff41", 500);
    await print("Loading security modules...", null, 500);
    await print("Bypassing firewall...", null, 500);
    await print("System Ready.", "#00ff41", 500);
    
    setTimeout(() => {
        intelPopup.classList.remove('hidden');
        state = 'POPUP';
    }, 1000);
}

closePopupButton.onclick = () => {
    intelPopup.classList.add('hidden');
    state = 'INIT';
    input.focus();
};

input.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter') {
        const val = input.value.trim().toLowerCase();
        const originalVal = input.value.trim();
        input.value = '';
        
        if (state !== 'PASS_WAIT') {
            await print(`guest@cyber-student:~$ ${originalVal}`, "#fff");
        } else {
            await print(`guest@cyber-student:~$ ********`, "#fff");
        }

        if (state === 'INIT') {
            if (val === `nmap -sv ${TARGET_IP}`) {
                await print("Starting Nmap 7.80 ( https://nmap.org ) at 2026-04-22...", null, 500);
                await print(`Nmap scan report for ${TARGET_IP}`, null, 500);
                await print("Host is up (0.00015s latency).", null, 200);
                await print("Not shown: 999 closed ports", null, 200);
                await print("PORT   STATE SERVICE VERSION", "#00ff41", 200);
                await print("21/tcp open  ftp     vsftpd 3.0.3", "#27c93f", 200);
                await print("Service Info: OS: Unix", null, 200);
                
                state = 'WAITING';
                await print("Please wait for connection...", "#ffbd2e", 500);
                
                terminalTimerContainer.classList.remove('hidden');
                let seconds = 15;
                terminalTimerVal.textContent = seconds;

                const timer = setInterval(async () => {
                    seconds--;
                    terminalTimerVal.textContent = seconds;
                    
                    if (seconds <= 0) {
                        clearInterval(timer);
                        terminalTimerContainer.classList.add('hidden');
                        state = 'FTP_PROMPT';
                        await print("Connection Established.", "#27c93f", 500);
                        await print(`Run: ftp ${TARGET_IP}`, "#ffbd2e", 500);
                    }
                }, 1000);
            } else {
                await print("Command failed. Hint: Check the target intel popup.", "#ff5f56");
            }
        } 
        else if (state === 'FTP_PROMPT') {
            if (val === `ftp ${TARGET_IP}`) {
                await print(`Connected to ${TARGET_IP}.`, "#27c93f", 500);
                await print("220 (vsFTPd 3.0.3)", null, 200);
                await print("Name (192.168.28.9:guest): (Hint: your 1st name)", "#ffbd2e", 200);
                state = 'USER_WAIT';
            }
        }
        else if (state === 'USER_WAIT') {
            if (val === USERNAME) {
                await print(`331 Please specify the password for ${USERNAME}.`, "#ffbd2e", 200);
                await print("Password: (Hint: ddmmyyyy)", "#ffbd2e", 200);
                input.type = "password";
                state = 'PASS_WAIT';
            } else {
                await print("Login incorrect. Hint: Username is priyabrata", "#ff5f56");
            }
        }
        else if (state === 'PASS_WAIT') {
            if (val === PASSWORD) {
                input.type = "text";
                await print("230 Login successful.", "#27c93f", 500);
                await print("Remote system type is UNIX.", null, 200);
                await print("Fetching birthday_payload.zip...", "#00ff41", 500);
                
                setTimeout(() => {
                    startFinalLoading();
                }, 1000);
            } else {
                await print("530 Login incorrect. Try again.", "#ff5f56");
            }
        }
        else if (state === 'PHASE2_WAITING_CMD') {
            if (val === 'sudo useradd koyel') {
                await print("Creating user 'koyel'...", "#00ff41", 500);
                await print("User 'koyel' created successfully.", "#27c93f", 500);
                await print("Partner protocol initiated.", "#00ff41", 500);
                await print("Redirecting to secure greeting...", "#ffbd2e", 1000);
                
                setTimeout(() => {
                    showFinalGreeting();
                }, 2000);
            } else if (val === 'useradd koyel') {
                await print("Permission denied: Are you root?", "#ff5f56", 200);
                await print("Hint: try to use sudo", "#ffbd2e", 500);
            } else {
                await print("Command failed. Hint: search - how to add a new user in linux", "#ff5f56");
            }
        }
        else if (state === 'PHASE3_WAITING_CMD') {
            if (val === 'ls -al') {
                await print("total 1", null, 200);
                await print("-rw-r--r-- 1 root root 42 Apr 22 2026 .secret.txt", "#00ff41", 200);
            } 
            else if (val === 'cat .secret.txt') {
                await print("Bro try this - 'open /usr/share/p7h.mp4'", "#ffbd2e", 500);
            }
            else if (val === 'open /usr/share/p7h.mp4') {
                await print("System verification required...", "#ffbd2e", 500);
                await print("QUESTION: Will You Marry Koyel & Send Invitation Me ? (yes/no)", "#00ff41", 500);
                state = 'PROPOSAL_WAIT';
            }
            else {
                await print("Command not found. Try 'ls -al' to see hidden files.", "#ff5f56");
            }
        }
        else if (state === 'PROPOSAL_WAIT') {
            if (val === 'yes') {
                await print("Proposal Accepted. Final authentication required...", "#27c93f", 500);
                await print("Say: I Love You Koyel", "#00ff41", 500);
                state = 'LOVE_WAIT';
            } else {
                await print("ERROR: Incorrect response detected. Access Denied.", "#ff5f56", 200);
                await print("RE-ENTRY REQUIRED: Will You Marry Koyel & Send Invitation Me ? (yes/no)", "#00ff41", 500);
            }
        }
        else if (state === 'LOVE_WAIT') {
            if (val === 'i love you koyel') {
                await print("AUTHENTICATION SUCCESSFUL. Loading celebration...", "#27c93f", 500);
                setTimeout(() => {
                    showVideoGreeting();
                }, 1500);
            } else {
                await print("ERROR: Verification failed.", "#ff5f56", 200);
                await print("RE-ENTRY REQUIRED: Say: I Love You Koyel", "#00ff41", 500);
            }
        }
    }
});

function startFinalLoading() {
    state = 'LOADING';
    finalLoading.classList.remove('hidden');
    
    setTimeout(() => {
        finalLoading.classList.add('hidden');
        showCelebration();
    }, 2000);
}

function typeWriter(elementId, text, speed = 50) {
    return new Promise(resolve => {
        let i = 0;
        const element = document.getElementById(elementId);
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        type();
    });
}

async function showCelebration() {
    celebrationScreen.classList.remove('hidden');
    setTimeout(() => celebrationScreen.classList.add('show'), 100);
    state = 'REVEALED';
    createConfetti();
    
    // Typing animation for first greeting
    await typeWriter('type-msg-1', "Access Granted. Authentication successful. May your year be bug-free and full of high-availability happiness!", 30);
    await typeWriter('type-joke', "Why did the programmer quit his job? Because he didn't get arrays (a raise)! 😂", 30);
    await typeWriter('type-sig-1', "Shubh Janmadin, Priyabrata! — From your bro, Mrinal", 50);

    // Start Phase 2 Timer
    let countdown = 20;
    const timer = setInterval(() => {
        countdown--;
        phase2Timer.textContent = countdown;
        if (countdown <= 0) {
            clearInterval(timer);
            document.getElementById('phase2-message').classList.add('hidden');
            phase2Button.classList.remove('hidden');
        }
    }, 1000);

    // Easter Egg
    let buffer = "";
    window.addEventListener('keydown', (e) => {
        buffer += e.key.toUpperCase();
        if (buffer.endsWith("SHIVA")) {
            triggerShivaEgg();
            buffer = "";
        }
        if (buffer.length > 10) buffer = buffer.substring(1);
    });
}

phase2Button.onclick = async () => {
    celebrationScreen.classList.add('hidden');
    celebrationScreen.classList.remove('show');
    document.getElementById('terminal-screen').classList.add('active');
    output.innerHTML = '';
    state = 'PHASE2_WAITING_CMD';
    await print("Phase 2 System Access Granted.", "#00ff41", 500);
    await print("NEW MISSION: Create user 'koyel' to grant access to the partner protocol.", "#ffbd2e", 500);
    await print("(Hint: search - how to add a new user in linux)", "#00ff41", 500);
    input.focus();
};

async function showFinalGreeting() {
    document.getElementById('terminal-screen').classList.remove('active');
    finalGreetingScreen.classList.remove('hidden');
    setTimeout(() => finalGreetingScreen.classList.add('show'), 100);
    state = 'FINAL_REVEALED';
    createHearts();

    // Typing animation for romantic greeting
    const romanticText = "A warm happy birthday to my patidev. just be happy with me and make sure you planed our marriage life. Oh ha tumi amake kobe nite asbe cetao amake janiye rekho. Baba volenath tomar somosto sopno puron koruk jano ami tomar wife hoye tomar bari te jete pari khoob taratari. \"subho jonmodin swami ji\". Be happy with me if not still you have to happy with me... i am not going to leave you in any condition.";
    await typeWriter('type-romantic-msg', romanticText, 60);

    // Show Phase 3 countdown after typing is done
    phase3Container.classList.remove('hidden');
    let countdown = 20;
    const timer = setInterval(() => {
        countdown--;
        phase3Timer.textContent = countdown;
        if (countdown <= 0) {
            clearInterval(timer);
            document.getElementById('phase3-message').classList.add('hidden');
            phase3Button.classList.remove('hidden');
        }
    }, 1000);
}

phase3Button.onclick = async () => {
    finalGreetingScreen.classList.add('hidden');
    finalGreetingScreen.classList.remove('show');
    document.getElementById('terminal-screen').classList.add('active');
    output.innerHTML = '';
    state = 'PHASE3_WAITING_CMD';
    await print("Entering Encrypted Root Directory...", "#00ff41", 500);
    await print("Permission granted. You are now root.", "#27c93f", 500);
    await print("Find the hidden secret to proceed.", "#ffbd2e", 500);
    input.focus();
};

async function showVideoGreeting() {
    document.getElementById('terminal-screen').classList.remove('active');
    videoScreen.classList.remove('hidden');
    setTimeout(() => videoScreen.classList.add('show'), 100);
    state = 'VIDEO_REVEALED';
    createHearts('video-hearts');
    
    await typeWriter('type-video-msg', "Just stay happy with your closest person & Happiest birthday bro", 60);
    await typeWriter('type-apology-msg', "Bro if i did any mistake then please don't mind it please... ", 50);
    birthdayVideo.play();
}

clickMeBtn.onclick = () => {
    teaPopup.classList.remove('hidden');
};

teaYes.onclick = () => {
    teaQuestion.textContent = "Thank Y0u bro ❤️";
    document.querySelector('.tea-buttons').style.display = 'none';
    setTimeout(() => {
        teaPopup.classList.add('hidden');
        teaQuestion.textContent = "Motida er dokan e cha Khoabi ??";
        document.querySelector('.tea-buttons').style.display = 'flex';
    }, 3000);
};

teaNo.onmouseover = () => {
    const maxX = 200;
    const maxY = 150;
    const randomX = Math.floor(Math.random() * maxX) - (maxX / 2);
    const randomY = Math.floor(Math.random() * maxY) - (maxY / 2);
    teaNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
};

function triggerShivaEgg() {
    shivaEasterEgg.classList.remove('hidden');
    document.querySelector('.thunder-flash').classList.add('flash-anim');
    thunderSound.play();
    setTimeout(() => {
        shivaEasterEgg.classList.add('hidden');
        document.querySelector('.thunder-flash').classList.remove('flash-anim');
    }, 3000);
}

function createConfetti() {
    const container = document.getElementById('confetti');
    const colors = ['#f5af19', '#f12711', '#fff', '#ffd700', '#ff4500'];
    for (let i = 0; i < 150; i++) {
        const c = document.createElement('div');
        c.classList.add('confetti');
        c.style.left = Math.random() * 100 + 'vw';
        c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        c.style.animationDuration = (Math.random() * 3 + 2) + 's';
        c.style.opacity = Math.random();
        container.appendChild(c);
    }
}

function createHearts(containerId = 'hearts') {
    const container = document.getElementById(containerId);
    if (!container) return;
    const symbols = ['❤️', '💖', '💗', '💓', '✨'];
    for (let i = 0; i < 100; i++) {
        const h = document.createElement('div');
        h.classList.add('heart');
        h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        h.style.left = Math.random() * 100 + 'vw';
        h.style.fontSize = (Math.random() * 20 + 20) + 'px';
        h.style.animationDuration = (Math.random() * 3 + 4) + 's';
        h.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(h);
    }
}

window.onload = initSystem;

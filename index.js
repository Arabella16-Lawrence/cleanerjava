/**
 * ASO ROCK - SECURE ACCESS CONTROL SYSTEM
 * Architecture: State-Driven UI with Dynamic CSS Injection
 */

(function() {
    // 1. DYNAMIC SYSTEM STYLING
    const style = document.createElement('style');
    style.textContent = `
        :root {
            --gold: #d4af37;
            --deep-green: #006747;
            --slate: #1e272e;
            --danger: #ff3f34;
        }
        body {
            margin: 0;
            background-color: #0a0a0a;
            color: white;
            font-family: 'Inter', 'Segoe UI', sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            overflow: hidden;
        }
        #security-system {
            background: var(--slate);
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 0 50px rgba(0,0,0,0.8);
            border: 1px solid #333;
            width: 350px;
            text-align: center;
        }
        .seal {
            width: 80px;
            height: 80px;
            margin-bottom: 20px;
            border-radius: 50%;
            border: 2px solid var(--gold);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: var(--gold);
            font-size: 0.7rem;
        }
        h2 { font-size: 1.2rem; letter-spacing: 2px; margin-bottom: 30px; color: #eee; }
        
        .keypad {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
            margin-bottom: 30px;
        }
        .key {
            background: #2f3640;
            border: none;
            color: white;
            padding: 20px;
            border-radius: 10px;
            font-size: 1.2rem;
            cursor: pointer;
            transition: background 0.2s;
        }
        .key:hover { background: #3d4652; }
        .key:active { background: var(--gold); color: black; }

        #pass-display {
            background: #000;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-family: monospace;
            font-size: 1.5rem;
            letter-spacing: 5px;
            color: var(--gold);
            min-height: 35px;
        }

        #briefing-room {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: var(--deep-green);
            display: none;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 100;
            text-align: center;
            padding: 20px;
        }
        .briefing-card {
            max-width: 600px;
            animation: fadeIn 0.8s ease;
        }
        .briefing-card h1 { font-size: 3rem; margin-bottom: 10px; }
        .briefing-card p { font-size: 1.5rem; line-height: 1.6; opacity: 0.9; }
        
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
        
        .logout-btn {
            margin-top: 40px;
            background: transparent;
            border: 1px solid white;
            color: white;
            padding: 10px 20px;
            cursor: pointer;
            border-radius: 5px;
        }
    `;
    document.head.appendChild(style);

    // 2. DOM INITIALIZATION
    const root = document.getElementById('security-system');
    root.innerHTML = `
        <div class="seal">OFFICIAL<br>ACCESS</div>
        <h2>ASO ROCK TERMINAL</h2>
        <div id="pass-display"></div>
        <div class="keypad" id="keypad">
            ${[1,2,3,4,5,6,7,8,9,'C',0,'OK'].map(num => `<button class="key">${num}</button>`).join('')}
        </div>
    `;

    const briefingRoom = document.createElement('div');
    briefingRoom.id = 'briefing-room';
    document.body.appendChild(briefingRoom);

    // 3. LOGIC & USER DATABASE
    let currentInput = "";
    const display = document.getElementById('pass-display');

    const users = {
        "1234": {
            role: "Cleaner",
            msg: "Welcome to the cleaner. Please clean the office before 9am, turn on the AC and leave."
        },
        "5555": {
            role: "Vice President",
            msg: "Welcome Vice President. Meeting is in 1 hour. Head to your office and wait."
        },
        "0001": {
            role: "President",
            msg: "President, welcome. Your office is ready. Your meeting with the team is in 20mins and your flight to anywhere is at 1pm."
        }
    };

    const showBriefing = (user) => {
        briefingRoom.style.display = 'flex';
        briefingRoom.innerHTML = `
            <div class="briefing-card">
                <p style="color: var(--gold); letter-spacing: 3px; margin:0;">SECURITY CLEARANCE GRANTED</p>
                <h1>${user.role}</h1>
                <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 20px 0;">
                <p>${user.msg}</p>
                <button class="logout-btn" onclick="location.reload()">LOCK TERMINAL</button>
            </div>
        `;
    };

    // KEYPAD EVENT LISTENER
    document.getElementById('keypad').addEventListener('click', (e) => {
        if (!e.target.classList.contains('key')) return;
        
        const val = e.target.innerText;

        if (val === 'C') {
            currentInput = "";
        } else if (val === 'OK') {
            if (users[currentInput]) {
                showBriefing(users[currentInput]);
            } else {
                display.style.color = 'var(--danger)';
                display.innerText = "DENIED";
                setTimeout(() => {
                    currentInput = "";
                    display.innerText = "";
                    display.style.color = 'var(--gold)';
                }, 1000);
            }
        } else {
            if (currentInput.length < 4) {
                currentInput += val;
            }
        }
        
        if (val !== 'OK') {
            display.innerText = "*".repeat(currentInput.length);
        }
    });
})();

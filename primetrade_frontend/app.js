let isLoginMode = true;
const BACKEND_URL = 'http://localhost:5000/api/v1/auth';

function toggleForm() {
    isLoginMode = !isLoginMode;
    const formTitle = document.getElementById('form-title');
    const usernameInput = document.getElementById('username');
    const submitBtn = document.getElementById('submit-btn');
    const toggleText = document.getElementById('toggle-text');
    const msgDiv = document.getElementById('message');
    
    msgDiv.innerText = ''; 

    if (isLoginMode) {
        formTitle.innerText = 'Login';
        usernameInput.style.display = 'none';
        submitBtn.innerText = 'Login';
        toggleText.innerText = "Don't have an account? Register";
    } else {
        formTitle.innerText = 'Register';
        usernameInput.style.display = 'block';
        submitBtn.innerText = 'Register';
        toggleText.innerText = 'Already have an account? Login';
    }
}

async function handleSubmit() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('username').value; 
    const msgDiv = document.getElementById('message');

    if (!email || !password || (!isLoginMode && !name)) {
        msgDiv.style.color = '#ff4d4d';
        msgDiv.innerText = 'Please fill all fields!';
        return;
    }

    const endpoint = isLoginMode ? `${BACKEND_URL}/login` : `${BACKEND_URL}/register`;
    
    const payload = isLoginMode ? { email, password } : { name, email, password }; 

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok) {
            msgDiv.style.color = '#4caf50';
            msgDiv.innerText = isLoginMode ? 'Login Successful! Redirecting...' : 'Registration Successful! Please Login.';
            
            if (isLoginMode) {
                localStorage.setItem('token', data.token);
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                setTimeout(() => {
                    toggleForm();
                }, 1500);
            }
        } else {
            msgDiv.style.color = '#ff4d4d';
            msgDiv.innerText = data.message || data.error || 'Something went wrong!';
        }
    } catch (error) {
        msgDiv.style.color = '#ff4d4d';
        msgDiv.innerText = 'Cannot connect to backend server!';
        console.error(error);
    }
}
import React, { useState } from 'react';

const App = () => {
    const [password, setPassword] = useState('');
    const [isPasswordCorrect, setIsPasswordCorrect] = useState(false);
    const [language, setLanguage] = useState('English');

    const checkPassword = () => {
        if (password === '21/08/2002') {
            setIsPasswordCorrect(true);
        } else {
            alert('Incorrect Password');
        }
    };

    const toggleLanguage = () => {
        setLanguage(language === 'English' ? 'Tanglish' : 'English');
    };

    return (
        <div style={{
            background: 'linear-gradient(to bottom right, #FFC0CB, #FF69B4)',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff'
        }}>
            {!isPasswordCorrect ? (
                <div>
                    <input
                        type='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='Enter password'
                        style={{ padding: '10px', margin: '10px', borderRadius: '5px' }}
                    />
                    <button onClick={checkPassword} style={{ padding: '10px', borderRadius: '5px' }}>Submit</button>
                </div>
            ) : (
                <div style={{ textAlign: 'center' }}>
                    <h1>{language === 'English' ? 'Welcome!' : 'Terrikku Avaru!'}</h1>
                    <button onClick={toggleLanguage} style={{ padding: '10px', borderRadius: '5px' }}>
                        {language === 'English' ? 'Switch to Tanglish' : 'Tanglish-la poga!'}
                    </button>
                    <div style={{ marginTop: '20px' }}>
                        <div style={{ margin: '20px', padding: '20px', border: '1px solid #fff', borderRadius: '10px' }}>
                            <h2>Requests</h2>
                            <p>Contact: <span style={{color: '#FFD700'}}>Your Name</span></p>
                        </div>
                        <div style={{ margin: '20px', padding: '20px', border: '1px solid #fff', borderRadius: '10px' }}>
                            <h2>Blessings</h2>
                            <p>Contact: <span style={{color: '#FFD700'}}>Your Name</span></p>
                        </div>
                    </div>
                </div>
            )}
            <div style={{ position: 'absolute', bottom: '10px', left: '10px' }}>
                <p>☁️💖 🐼 💖 🐦☁️</p>
            </div>
        </div>
    );
};

export default App;
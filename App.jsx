import React from 'react';

const App = () => {
    const [password, setPassword] = React.useState('');
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);
    const [language, setLanguage] = React.useState('en');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple password check (replace with a more secure method in a real app)
        if (password === 'kaviya123') {
            setIsAuthenticated(true);
        } else {
            alert('Incorrect password!');
        }
    };

    if (!isAuthenticated) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h1 style={{ color: 'red', fontFamily: 'cursive' }}>Romantic Webpage</h1>
                <form onSubmit={handleSubmit}>
                    <input 
                        type='password' 
                        placeholder='Enter Password' 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ padding: '10px', margin: '10px'}}
                    />
                    <button type='submit' style={{ padding: '10px 20px' }}>Submit</button>
                </form>
            </div>
        );
    }
    
    const toggleLanguage = () => {
        setLanguage(prev => (prev === 'en' ? 'tn' : 'en'));
    };
    
    return (
        <div style={{ padding: '20px', backgroundColor: '#f0e7e5' }}>
            <button onClick={toggleLanguage} style={{ marginBottom: '20px'}}>
                {language === 'en' ? 'Switch to Tanglish' : 'Switch to English'}
            </button>
            <h2 style={{ color: 'blue' }}>
                {language === 'en' ? 'A Love Letter to Kaviya' : 'Kaviya kku oru kaadhal pa.Man'},
            </h2>
            <p style={{ fontStyle: 'italic' }}>
                {language === 'en'
                ? "Dearest Kaviya,\n                In this vast universe, my heart finds its home in you. Your laughter is the music of my soul, and your joy is the purpose of my existence.\n                Forever yours,\n                Your Love"
                : "Enathu Kanniyin moochu,\n                idhu ulagaiyum thodarnthu, en manadhil unmai! Un mozhi enge un kanavil, un vaazhkai en adhisaya!\n                Kaalai maariyathai naamin,\n                Un karaiyil, unnai thaane paathai."
                }
            </p>
        </div>
    );
};

export default App;
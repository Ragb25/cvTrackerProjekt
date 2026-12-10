import { useState } from 'react';


/*
Komponent Registrierung
 */
function Registrierung(){

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('')

    /**
     * Hier wird das Formular mit dem Backend verbindet.
     * @param {*} event 
     */
    const handleSubmit = (event) => {
        event.preventDefault();
        
        if (password !== passwordConfirm) {
            alert('Passwörter stimmen nicht überein!');
            return;
        }
        fetch('http://localhost:8080/registrieren',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error(error));
    };

    return(
        <form onSubmit={handleSubmit}>
            <h2>Registrierung</h2>

            <label>Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

            <label>Email:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

            <label>Passwort:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <label>Passwort bestätigen:</label>
            <input type="passwort" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} />

            <button type="submit">Registrieren</button>
        </form>
    );
}

export default Registrierung;
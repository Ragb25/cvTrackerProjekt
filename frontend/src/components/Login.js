import { useState } from 'react'

/**
 * Komponent Login
 */
function Login(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    const handleSubmit = (event) => {
        event.preventDefault();

        fetch('http://localhost:8080/anmelden',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error(error));
    }

    return (
        <form onSubmit = {handleSubmit}>
            <h2>Login</h2>
            <label> email </label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}/> 

            <label> passwort </label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>

             <button type='submit'>Anmelden</button>
        </form>
    );
}

export default Login;
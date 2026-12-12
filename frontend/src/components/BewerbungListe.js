import {useState, useEffect} from 'react';

function BewerbungListe(){
    const [bewerbungen, setBewerbung] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8080/bewerbungen')
        .then(response=>response.json())
        .then(data=>setBewerbung(data))
        .catch(error=>console.error(error));
        
    },[]);

    return (
        <div>
            <h1>Deine Bewerbungen</h1>
            <ul>
                {bewerbungen.map((bewerbung) => (
                    <li key={bewerbung.id}>
                        {bewerbung.titel} - {bewerbung.unternehmen} - {bewerbung.ort} <button>Anzeigen</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BewerbungListe;
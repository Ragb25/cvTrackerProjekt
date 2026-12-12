import { useState } from 'react';


/**
 * 
 * @returns Komponent BewerbungErstellen und enthält Bewerbungsfelder
 */
function BewerbungErstellen(){
    const [antwortdatum, setAntwortdatum] = useState('');
    const [beschreibung, setBeschreibung] = useState('');
    const [gehalt, setGehalt] = useState('');
    const [kontaktRecruiter, setKontaktRecruiter] = useState('');
    const [linkStellenanzeige, setLinkStellenanzeige] = useState('');
    const [ort, setOrt] = useState('');
    const [sendedatum, setSendedatum] = useState('');
    const [titel, setTitel] = useState('');
    const [unternehmen, setUnternehmen] = useState('');
    const [vertragsart, setVertragsart] = useState('');
    const benutzerId = 1;
    const [status, setStatus] = useState('ENTWERFEN');

    const STATUS = [
        { wert: 'ENTWERFEN', label: 'Entwurf' },
        { wert: 'GESENDET', label: 'Gesendet' },
        { wert: 'EINLADUNG', label: 'Einladung' },
        { wert: 'VORSTELLUNGSGESPRAECH', label: 'Vorstellungsgespräch' },
        { wert: 'ANGENOMMEN', label: 'Angenommen' },
        { wert: 'ABGELEHNT', label: 'Abgelehnt' },
    ];

    const handleSubmit = (event) => {
        event.preventDefault();

        fetch('http://localhost:8080/bewerbungErstellen',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                antwortdatum: antwortdatum,
                beschreibung: beschreibung,
                gehalt: gehalt,
                kontaktRecruiter: kontaktRecruiter,
                linkStellenanzeige: linkStellenanzeige,
                ort: ort,
                sendedatum: sendedatum,
                status: status,
                titel: titel,
                unternehmen: unternehmen,
                vertragsart: vertragsart,
                benutzer: {id: benutzerId}
            })
        })
        .then(response => response.json())
        .then (data => console.log(data))
        .catch(error => console.error(error));
    };

    return(
        <form onSubmit={handleSubmit}>
            <h1>Bewerbung Erstellen</h1>

            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUS.map((s) => (
                    <option key={s.wert} value={s.wert}>{s.label}</option>
                ))}
            </select>

            <label>Titel</label>
            <input type='text' value={titel} onChange={(e) => setTitel(e.target.value)} placeholder='Titel des Jobs'/>
            
            <label>Unternehmen</label>
            <input type='text' value={unternehmen} onChange={(e) => setUnternehmen(e.target.value)} placeholder='Name von dem Unternehmen'/>

            <label>Ort</label>
            <input type='text' value={ort} onChange={(e) => setOrt(e.target.value)} placeholder='Arbeitsort'/>

            <label>Beschreigung</label>
            <input type='text' value={beschreibung} onChange={(e) => setBeschreibung(e.target.value)} placeholder='Jobbeschreibung'/>
 
            <label>Link</label>
            <input type='url' value={linkStellenanzeige} onChange = {(e) => setLinkStellenanzeige(e.target.value)} placeholder='Link der Stelle'/>

            <label>Kontakt von dem Recruiter</label>
            <input type='email' value={kontaktRecruiter} onChange = {(e) => setKontaktRecruiter(e.target.value)} placeholder='Kontakt'/>

            <label>Art des Vertrags</label>
            <input type='text' value={vertragsart} onChange = {(e) => setVertragsart(e.target.value)} placeholder='...'/>

            <label>Gehalt</label>
            <input type='number' value={gehalt} onChange = {(e) => setGehalt(e.target.value)} placeholder='Gehalt'/>

            <label>Sendedatum</label>
            <input type='date' value={sendedatum} onChange = {(e) => setSendedatum(e.target.value)} placeholder='Sendedatum'/>

            <label>Antwortdatum</label>
            <input type='date' value={antwortdatum} onChange = {(e) => setAntwortdatum(e.target.value)} placeholder='Antwortdatum'/>
            
            <button type='submit'>Bewerbung speichern</button>
        </form>
    );

}

export default BewerbungErstellen;
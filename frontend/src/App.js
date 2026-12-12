import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Registrierung from './components/Registrierung';
import Login from './components/Login';
import BewerbungErstellen from './components/BewerbungErstellen';
import BewerbungListe from './components/BewerbungListe';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/registrieren" element={<Registrierung />} />
                <Route path="/anmelden" element={<Login />} />
                <Route path='bewerbungErstellen' element={<BewerbungErstellen/>}/>
                <Route path='bewerbungen' element={<BewerbungListe/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
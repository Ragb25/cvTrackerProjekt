import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Registrierung from './components/Registrierung';
import Login from './components/Login';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/registrieren" element={<Registrierung />} />
                <Route path="/anmelden" element={<Login />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
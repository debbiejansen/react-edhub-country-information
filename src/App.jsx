import './App.css';
import axios from "axios";

function App() {

    async function fetchWorldInfo() {
        try {
            const response = await axios.get();
        } catch(error) {
            console.error(error);
        }
    }


    return (
        <>
            Maak je applicatie hier!
            <button type="button" onClick={fetchWorldInfo}>Klik hier</button>

        </>
    )
}

export default App

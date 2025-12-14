import './App.css';
import axios from "axios";
import {useState} from "react";

function App() {
const [counrtyNames, setCounrtyNames] = useState('');
const [error, toggleError] = useState(false);
const [loading, toggleLoading] = useState(false);

    async function fetchWorldInfo() {
        try {
            toggleLoading(true);
            toggleError(false);

            const response = await axios.get('https://restcountries.com/v3.1/all?fields=name', {
                params: {

                }
            });
            console.log(response.data.name);
            // setCounrtyNames(response.data.name);
        } catch(error) {
            console.error(error);
            toggleError(true);
        } finally {
            toggleLoading(false);
        }
    }


    return (
        <>
            <header></header>
            <main className="container">
            Maak je applicatie hier!
            <button type="button" onClick={fetchWorldInfo} disabled={loading === true}>Klik hier</button>
                {error && <p className="error-message"}>Er is iets mis gegaan</p>}
                {<p>{counrtyNames}</p>}
            </main>

        </>
    )
}

export default App

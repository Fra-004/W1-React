function Benvenuto({ titolo, crescente, decrescente }) {
    return (
        <div className="container">
            <h1>Benvenuto nella libreria digitale</h1>
            <p>Qui puoi cercare il tuo libro</p>
            <div>
                <button onClick={titolo}>Titolo</button>
                <button onClick={crescente}>Prezzo crescente</button>
                <button onClick={decrescente}>Prezzo decrescente</button>
            </div>
        </div>
    )
}

export default Benvenuto
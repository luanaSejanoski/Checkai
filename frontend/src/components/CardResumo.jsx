
function CardResumo({ titulo, valor, icone }) {
    return (
        <div className="card">
            <div className="card-icone">{icone}</div>

            <h3>{titulo}</h3>

            <strong>{valor}</strong>
        </div>
    );
}

export default CardResumo;

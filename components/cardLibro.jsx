function CardLibro({libro}) {
    return (
        <div className="card  shadow-sm">
            <div className="hcontainer">
                <img src={libro.img} alt={libro.title}  className="card-img-top heigthimg"/>

            </div>
            <div className="card-body d-flex flex-column ">

                <h5 className="card-title">
                    {libro.title}
                </h5>

                <p className="card-text mt-auto prezzo">
                    Prezzo: {libro.price}$
                </p>

            </div>

        </div>
    )
}

export default CardLibro
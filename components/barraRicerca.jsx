function Navbar () {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3">
            <div className="container">

                <a className="navbar-brand" href="#">
                    Library 
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <a className="nav-link active" href="#">
                                Home
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#">
                                Chi siamo
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#">
                                Contatti
                            </a>
                        </li>

                    </ul>

                </div>
            </div>
        </nav>
    )
}
 export default Navbar

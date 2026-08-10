function Greeting({name,proceedToCounter}) {

    return(

        <div className="container py-5  min-vh-90 mt-5">
            <div className="glass-card animate_animated animate_fadeIn ">

                <h1 className="display-5 fw-bold mb-4 bg-danger-subtle text-danger-emphasis text-center">

                    Nice to have you, <span className="bg-secondary-subtle px-2">{name}</span>!

                </h1>

                <p className="lead">
                    Feel free to explore my Smart Counter Dashboard.
                </p>

                <div className="row mt-5">

                    <div className="col-md-3 mb-3">

                        <div className="info-card">

                            <h5 className=" text-muted fw-bold fs-5">Visitor</h5>

                            <p>{name}</p>


                        </div>

                    </div>

                    <div className="col-md-3 mb-3">

                        <div className="info-card">

                            <h5 className=" text-muted fw-bold fs-5">Developer</h5>

                            <p>Nurudeen AbdulSalam</p>

                        </div>

                    </div>

                    <div className="col-md-3 mb-3">

                        <div className="info-card">

                            <h5 className=" text-muted fw-bold fs-5">Version</h5>

                            <p>1.0.0</p>

                        </div>

                    </div>


                    <div className="col-md-3 mb-3">

                        <div className="info-card">

                            <h5 className="text-muted fw-bold fs-5">Year</h5>

                            <p>{new Date().getFullYear()}</p>

                        </div>

                    </div>

                </div>

                <div className="text-center mt-5">

                    <button 
                        className="btn btn-success btn-lg btn-custom"

                        onClick={proceedToCounter}                    
                    >

                        Proceed To Counter Dashboard

                    </button>

                </div>


            </div>

        </div>
    );
}
export default Greeting
const Welcome = ({ name, handleNameChange, handleContinue, error }) => {


/*    const  handleNameChange = (event) => {

        setName((event.target.value));
    };
*/

  return (
    <div className="container py-5 min-vh-90 mt-5">
      <div className="glass-card text-center animate_animated animate_fadeIn">
        <h1 className="display-4 fw-bold  mb-4">
          Welcome to My First React App
        </h1>

        <p className="lead">My name is Nurudeen AbdulSalam</p>

        <p className="text-info">A Technology Lead transitioning into Modern Web Development.</p>

        <p>

            Kindly enter your name to continue.
            
        </p>

        <div className="row justify-content-center mt-4">

            <div className="col-md-6">

                <input 
                
                    type="text" 

                    className="form-control form-control-lg"

                    placeholder="Enter Your Name"

                    value={name}

                    onChange={handleNameChange}                    
                />

            </div>

        </div>

            {

                error && (

                    <p className="text-warning mt-3">

                        {error}

                    </p>
                )
            }

            <div className="mt-4">

                <button 
                    className="btn btn-primary btn-custom me-3"

                    onClick={handleContinue}       
                >
                  Continue  
                </button>

                <a 
                    href="https://nurabsystems.github.io/nurudeen-professional-portfolio/"
                    className="btn  view-btn btn-outline-light btn-custom" target="_blank" rel="noopener noreferrer "
                >

                    View Portfolio

                </a>

                
            </div>

      </div>
    </div>
  );
}

export default Welcome;

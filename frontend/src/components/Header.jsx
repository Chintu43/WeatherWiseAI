import "./Header.css";


function Header(){


    const today = new Date();


    const date = today.toLocaleDateString(
        "en-US",
        {
            weekday:"long",
            year:"numeric",
            month:"long",
            day:"numeric"
        }
    );



    return(


        <header className="main-header">


            <div className="brand-section">



                <img

                src="/robot.png"

                alt="Robot"

                className="header-robot"

                />





                <div className="brand-text">


                    <h1>
                        WeatherWise AI
                    </h1>


                    <p>
                        Smart Weather Intelligence System
                    </p>


                </div>



            </div>








            <div className="header-info">


                <div className="ai-status">


                    <span className="status-dot">
                        🟢
                    </span>


                    Prudhvi AI Online


                </div>





                <div className="date">


                    📅 {date}


                </div>



            </div>





        </header>


    );


}



export default Header;
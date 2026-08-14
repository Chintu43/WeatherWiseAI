import "./SearchBar.css";


function SearchBar({

    city,
    setCity,
    onSearch,
    onLocation

}){


return(


<div className="search-container">



<div className="search-box">


<input


type="text"


value={city}


placeholder="Search city..."


onChange={(e)=>setCity(e.target.value)}


/>




<button

onClick={onSearch}

className="search-btn"

>

🔍 Search

</button>



</div>







<button

className="location-btn"

onClick={onLocation}

>


📍 Current Location


</button>





</div>


);


}



export default SearchBar;
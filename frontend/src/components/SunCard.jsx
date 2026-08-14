import "./SunCard.css";


function SunCard({forecast}){


if(!forecast)

return(

<div className="sun-card">

<h2>
🌅 Sun Information
</h2>

<p>
Search a city to view sun details
</p>

</div>

);



return(


<div className="sun-card">


<h2>
🌅 Sun Information
</h2>



<div className="sun-details">



<div className="sun-box">

<span>
🌄
</span>


<p>
Sunrise
</p>


<h3>

{

new Date(

forecast.sunrise[0]

)

.toLocaleTimeString(

[],

{

hour:"2-digit",

minute:"2-digit"

}

)

}

</h3>


</div>





<div className="sun-box">


<span>
🌇
</span>


<p>
Sunset
</p>



<h3>

{

new Date(

forecast.sunset[0]

)

.toLocaleTimeString(

[],

{

hour:"2-digit",

minute:"2-digit"

}

)

}

</h3>


</div>



</div>



</div>


);


}


export default SunCard;
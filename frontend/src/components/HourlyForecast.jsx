import "./HourlyForecast.css";


function HourlyForecast({hourly}){


if(!hourly)

return(

<div className="hourly-container">

<h2>
⏰ Hourly Forecast
</h2>

<p>
Search a city to view hourly weather
</p>

</div>

);




return(


<div className="hourly-container">



<h2>
⏰ Hourly Forecast
</h2>




<div className="hourly-scroll">



{

hourly.time.slice(0,12).map((time,index)=>(


<div

className="hour-card"

key={index}

>


<h4>

{

new Date(time)

.toLocaleTimeString(

"en-US",

{

hour:"numeric"

}

)

}

</h4>



<div className="hour-icon">

🌤

</div>



<h3>

{

Math.round(

hourly.temperature_2m[index]

)

}

°


</h3>



<p>

💧

{

hourly.relative_humidity_2m[index]

}%

</p>



</div>


))

}



</div>



</div>


);


}


export default HourlyForecast;
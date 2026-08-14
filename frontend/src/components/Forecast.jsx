import "./Forecast.css";


function Forecast({forecast}){


if(!forecast)

return(

<div className="forecast-container">

<h2>
📅 7-Day Forecast
</h2>

<p>
Search a city to view forecast
</p>

</div>

);



return(


<div className="forecast-container">


<h2>

📅 7-Day Forecast

</h2>





<div className="forecast-list">



{

forecast.time.slice(0,7).map((day,index)=>(


<div

className="forecast-card"

key={index}

>



<h4>

{

new Date(day)

.toLocaleDateString(

"en-US",

{

weekday:"short"

}

)

}

</h4>





<div className="forecast-icon">

🌤

</div>






<h3>

{

Math.round(

forecast.temperature_2m_max[index]

)

}

°

</h3>





<p>

⬇️

{

Math.round(

forecast.temperature_2m_min[index]

)

}

°

</p>





</div>



))

}



</div>



</div>


);


}



export default Forecast;
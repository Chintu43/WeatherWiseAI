import "./WeatherChart.css";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";


function WeatherChart({hourly}){


if(!hourly)

return(

<div className="chart-container">

<h2>
📈 Temperature Chart
</h2>

<p>
Search weather to view chart
</p>

</div>

);





const data = hourly.time
.slice(0,12)
.map((time,index)=>(

{

time:new Date(time)

.toLocaleTimeString(
[],
{
hour:"numeric"
}
),

temp:

Math.round(

hourly.temperature_2m[index]

)

}


));







return(


<div className="chart-container">


<h2>
📈 Temperature Chart
</h2>




<div className="chart-box">


<ResponsiveContainer

width="100%"

height={300}

>


<LineChart data={data}>


<XAxis dataKey="time"/>


<YAxis/>


<Tooltip/>



<Line

type="monotone"

dataKey="temp"

stroke="#00ffff"

strokeWidth={3}

/>


</LineChart>


</ResponsiveContainer>



</div>



</div>


);


}


export default WeatherChart;
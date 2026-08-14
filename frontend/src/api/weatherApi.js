const API_KEY = "fe2fcd22b36ae8a5a6b28e1f44ba5d13";


export async function getWeather(city){

    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    return data;

}



export async function getForecast(city){

    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    return data;

}
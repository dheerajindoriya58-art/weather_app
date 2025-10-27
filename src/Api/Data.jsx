import axios from "axios";

const apiKey = "88e8c8a135bca6d3a8b7cc6f29c38f9a";

const api = axios.create({
    baseURL: "https://api.openweathermap.org/data/2.5"
});

export const getWeather = (city) => {
    return api.get(`/weather?q=${city}&appid=${apiKey}&units=metric`)
}

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import WbSunnyIcon from '@mui/icons-material/WbSunny';




export default function InfoBox({ info }) {
    const INIT_URL = "https://media.istockphoto.com/id/979270938/photo/sun-light-on-dramatic-moody-sky-with-cloud.jpg?s=612x612&w=0&k=20&c=ysbKRPY9ZFsnU-mu8Rp4EXb14sxDgJVtjOVP14tXSxY=";

    const HOT_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsl9l-OJjDQGJMRzMb3CYp8rVdpbXnYHVF6g&s";
    const COLD_URL = "https://media.istockphoto.com/id/160840799/photo/icicles-and-snowstorm.jpg?s=612x612&w=0&k=20&c=LKgdYGIdh94AZ9Q5F9IE5TSHY1zz4oP4uauG79KIN8w=";
    const RAIN_URL = "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.jpg?s=612x612&w=0&k=20&c=lNvbIw1wReb-owe7_rMgW8lZz1zElqs5BOY1AZhyRXs=";
    

    return (
        <div className="InfoBox">
            <div className="cardContainer">
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity > 70 ? RAIN_URL : info.temp > 30 ? HOT_URL : info.temp < 15 ? COLD_URL : INIT_URL}
                    title={info.weather} 
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city} {info.temp > 30 ? <WbSunnyIcon /> : info.temp < 15 ? <AcUnitIcon /> : <UmbrellaIcon />}
                    </Typography>
                    <Typography variant="body2" component="div" sx={{ color: 'text.secondary' }}>
                        <div>Temperature = {info.temp}°C</div>
                        <div>Feels Like = {info.feelsLike}°C</div>
                        <div>Min Temperature = {info.temp_min}°C</div>
                        <div>Max Temperature = {info.temp_max}°C</div>
                        <div>Humidity = {info.humidity}%</div>
                        <div>Weather = {info.weather}</div>
                    </Typography>
                </CardContent>
            </Card>
            </div>
        </div>
    );
}
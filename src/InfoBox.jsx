import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export default function InfoBox({ info }) {
  // ✅ Weather-specific background images
  const weatherImages = {
    clear: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80", // sunny
    clouds: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=800&q=80", // cloudy
    rain: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80", // rain
    drizzle: "https://images.unsplash.com/photo-1527766833261-b09c3163a791?w=800&q=80", // light rain
    thunderstorm: "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?w=800&q=80", // thunderstorm
    snow: "https://images.unsplash.com/photo-1608889175123-8b4c8a4f2447?w=800&q=80", // snow
    mist: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&q=80", // mist/fog
    haze: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800&q=80", // haze
    default: "https://images.unsplash.com/photo-1503264116251-35a269479413?w=800&q=80", // fallback
  };

  // ✅ Determine which image to use
  const weatherKey = info.weather?.toLowerCase() || "";
  const imageUrl =
    weatherImages[
      Object.keys(weatherImages).find((key) => weatherKey.includes(key))
    ] || weatherImages.default;

  return (
    <div className="flex justify-center mt-6">
      <Card className="max-w-sm shadow-xl rounded-2xl overflow-hidden bg-white">
        {/* ✅ Dynamic weather image */}
        <img
          src={imageUrl}
          alt={info.weather}
          className="w-full h-48 object-cover"
        />

        <CardContent className="bg-gray-50 text-center">
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            component="span"
            className="space-y-1 block"
          >
            <p>🌡️ Temperature: {info.temp}&deg;C</p>
            <p>💧 Humidity: {info.humidity}%</p>
            <p>🔽 Min Temp: {info.tempMin}&deg;C</p>
            <p>🔼 Max Temp: {info.tempMax}&deg;C</p>
            <p>
              🌈 Weather:{" "}
              <i className="font-medium text-gray-700">{info.weather}</i>
            </p>
            <p>🤔 Feels Like: {info.feelsLike}&deg;C</p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

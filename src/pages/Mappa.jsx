import { MapContainer, TileLayer, LayersControl, Marker, Popup } from "react-leaflet";
import { Link } from "react-router";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useFavorites } from "../hooks/useFavorites";

// Fix per le icone di default di Leaflet in Vite
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

export default function Mappa() {
    const { favorites } = useFavorites();
    const owmKey = import.meta.env.VITE_OWM_KEY;

    return (
        <section className="mappa-page">
            <div className="mappa-header">
                <h1>Mappa Inquinamento Luminoso</h1>
                <p>
                    Usa il pannello in alto a destra sulla mappa per combinare le luci
                    notturne con la copertura nuvolosa attuale.
                </p>
            </div>

            <div className="mappa-wrapper">
                <MapContainer
                    center={[41.9028, 12.4964]}
                    zoom={8}
                    className="leaflet-map"
                >
                    <TileLayer
                        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution="&copy; OpenStreetMap contributors"
                        className="dark-base-map"
                    />

                    <LayersControl position="topright">
                        <LayersControl.Overlay checked name="Inquinamento Luminoso (NASA)">
                            <TileLayer
                                url="https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png"
                                opacity={0.8}
                                maxNativeZoom={8}
                                attribution="NASA GIBS"
                            />
                        </LayersControl.Overlay>

                        {owmKey && (
                            <LayersControl.Overlay name="Nuvolosità attuale (OWM)">
                                <TileLayer
                                    url={`https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${owmKey}`}
                                    opacity={1}
                                    attribution="&copy; OpenWeatherMap"
                                />
                            </LayersControl.Overlay>
                        )}
                    </LayersControl>

                    {/* marker per le città preferite */}
                    {Array.isArray(favorites) &&
                        favorites.map((city) => {
                            const lat = city.lat ?? city.coord?.lat;
                            const lon = city.lon ?? city.coord?.lon;
                            const name = city.name ?? city;

                            if (lat == null || lon == null) return null;

                            return (
                                <Marker key={`${name}-${lat}-${lon}`} position={[lat, lon]}>
                                    <Popup>
                                        <strong>{name}</strong>
                                        <br />
                                        <Link to={`/meteo/${encodeURIComponent(name)}`}>
                                            Vai ai dettagli meteo
                                        </Link>
                                    </Popup>
                                </Marker>
                            );
                        })}
                </MapContainer>
            </div>
        </section>
    );
}
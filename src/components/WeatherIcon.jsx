import {
  WiDayCloudy, WiCloudy, WiDaySunny, WiFog, WiNightAltCloudy, WiNightClear,
  WiRain, WiSnow, WiSprinkle, WiThunderstorm,
} from 'react-icons/wi'


const WeatherIcon = ({ id, icon = '', size = 48 }) => {
  const night = icon.endsWith('n')

  let Icon = WiCloudy
  
  if (id >= 200 && id < 300) {
    Icon = WiThunderstorm
  } else if (id >= 300 && id < 400) {
    Icon = WiSprinkle
  } else if (id >= 500 && id < 600) {
    Icon = WiRain
  } else if (id >= 600 && id < 700) {
    Icon = WiSnow
  } else if (id >= 700 && id < 800) {
    Icon = WiFog
  } else if (id === 800) {
    Icon = night ? WiNightClear : WiDaySunny
  } else if (id === 801 || id === 802) {
    Icon = night ? WiNightAltCloudy : WiDayCloudy
  }
  return <Icon size={size} className="weather-icon" aria-hidden="true" />
}

export default WeatherIcon

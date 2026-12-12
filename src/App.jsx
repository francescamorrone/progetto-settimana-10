import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import MeteoDetails from './pages/MeteoDetails'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Profilo from './pages/Profilo'

import Mappa from "./pages/Mappa";

const App = () => (
    <Routes>
        <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="/mappa" element={<Mappa />} />
            <Route path="meteo/:citta" element={<MeteoDetails />} />
            <Route path="profilo" element={<Profilo />} />
            <Route path="login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
        </Route>
    </Routes>
)

export default App

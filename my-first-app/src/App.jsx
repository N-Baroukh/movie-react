import Header from "./components/Header.jsx";
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home.jsx";
import Favorite from "./pages/Favorite.jsx";

export default function App() {
  return (
    <>
        <Header></Header>
        <main>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/favorite' element={<Favorite />} />
            </Routes>
        </main>
    </>
  )
}


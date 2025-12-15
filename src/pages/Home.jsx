import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ArtistCard from "../components/ArtistCard";
import logo from "../assets/logo.jpeg";

export default function Home() {
    const [artists, setArtists] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const buscarArtista = async (nombre) => {
        setLoading(true);
        setError("");
        setArtists([]);

        try {
            const response = await fetch(
                `https://corsproxy.io/?https://www.theaudiodb.com/api/v1/json/2/search.php?s=${encodeURIComponent(
                    nombre
                )}`
            );

            const data = await response.json();

            if (!data.artists) {
                setError("No se encontraron artistas");
            } else {
                setArtists(data.artists);
            }
        } catch (err) {
            setError("Error al buscar artistas");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="bg-black px-6 py-6 flex flex-col md:flex-row justify-between items-center">
                <div className="w-full md:w-2/3 mb-4 md:mb-0">
                    <h1 className="text-white text-4xl font-bold mb-4">MusicExplorer</h1>
                    <SearchBar onSearch={buscarArtista} />
                </div>

                <img
                    src={logo}
                    alt="logo"
                    className="w-32 h-32 rounded-full border-4 border-white"
                />
            </div>

            {loading && (
                <div className="flex justify-center mt-6">
                    <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
                </div>
            )}

            {error && (
                <p className="text-center mt-6 text-red-500 font-semibold">{error}</p>
            )}

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {artists.map((artist) => (
                    <ArtistCard key={artist.idArtist} artist={artist} />
                ))}
            </div>
        </div>
    );
}

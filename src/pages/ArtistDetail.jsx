import {Link} from "react-router";

export default function ArtistDetail({ artist }) {
    return (
        <Link to={`/artist/${artist.idArtist}`}>
            <div className="flex items-center gap-4 p-4 border rounded mb-3 hover:shadow transition">
                <img
                    src={artist.strArtistThumb || "/default-artist.png"}
                    alt={artist.strArtist}
                    className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                    <p className="font-bold">{artist.strArtist}</p>
                    <p className="text-sm text-gray-600">
                        {artist.strGenre || "Desconocido"} • {artist.strCountry || "N/A"}
                    </p>
                </div>
            </div>
        </Link>
    );
}

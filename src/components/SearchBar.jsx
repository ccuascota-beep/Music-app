import { useState } from "react";

export default function SearchBar({ onSearch }) {
    const [value, setValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!value.trim()) return;
        onSearch(value);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-3 rounded-lg">
            <input
                type="text"
                placeholder="Buscar artista"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="border px-4 py-2 w-full"
            />
        </form>
    );
}

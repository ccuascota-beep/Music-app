import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

export default function VideoPlayer({ url, title }) {
    if (!url) return null;

    const videoId = url.split("v=")[1];

    return (
        <LiteYouTubeEmbed
            id={videoId}
            title={title}
            poster="hqdefault"
        />
    );
}

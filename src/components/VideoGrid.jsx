import { useEffect, useState } from "react";
import "../styles/videos.css";

const API_KEY = "AIzaSyDXJCgq_5ZmQyPLKAozjWC4etG_W-l4LD0";
const BASE_URL = "https://www.googleapis.com/youtube/v3/search";

export default function VideoGrid({ searchQuery }) {
  const [videos, setVideos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (searchQuery) {
      fetchSearchVideos(searchQuery);
    } else {
      fetchKannadaReels();
    }
  }, [searchQuery]);

  const fetchKannadaReels = async () => {
    fetchVideos("kannada reels shorts comedy vlog motivation", true);
  };

  const fetchSearchVideos = async (query) => {
    fetchVideos(query, false);
  };

  const fetchVideos = async (query, isReels) => {
    const url =
      BASE_URL +
      "?part=snippet" +
      "&type=video" +
      "&maxResults=12" +
      "&q=" + encodeURIComponent(query) +
      (isReels
        ? "&videoDuration=short&regionCode=IN&relevanceLanguage=kn"
        : "") +
      "&key=" + API_KEY;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.error) {
        setError(data.error.message);
        return;
      }

      setError("");
      setVideos(data.items || []);
    } catch {
      setError("Failed to fetch videos");
    }
  };

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <main className="video-grid">
      {videos.map((video) => (
        <div
          className="video-card"
          key={video.id.videoId}
          onClick={() =>
            window.open(
              `https://www.youtube.com/watch?v=${video.id.videoId}`,
              "_blank"
            )
          }
        >
          <img src={video.snippet.thumbnails.high.url} />
          <h4>{video.snippet.title}</h4>
          <p>{video.snippet.channelTitle}</p>
        </div>
      ))}
    </main>
  );
}

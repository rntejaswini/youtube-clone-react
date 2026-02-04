import { useState } from "react";
import Navbar from "./components/Navbar";
import VideoGrid from "./components/VideoGrid";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <Navbar onSearch={setSearchQuery} />
      <VideoGrid searchQuery={searchQuery} />
    </>
  );
}

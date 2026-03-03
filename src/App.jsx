import { useState, useEffect } from "react";
import axios from "axios";
import TopSpots from "./TopSpots";
import "./App.css";

const haversineDistance = ([lat1, lon1], [lat2, lon2]) => {
  const toRad = (x) => (x * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const App = () => {
  const [topspots, setTopspots] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [visited, setVisited] = useState(0);

  useEffect(() => {
    axios
      .get("https://ccc.helloworldbox.com/items/top_spots")
      .then((response) => response.data.data)
      .then((data) => setTopspots(data));

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
        () => setUserLocation(null),
      );
    }
  }, []);

  const maxDistance =
    userLocation && topspots.length > 0
      ? Math.round(
          Math.max(
            ...topspots.map((s) => haversineDistance(userLocation, s.location)),
          ),
        )
      : null;

  return (
    <>
      <header className="app-hero">
        <div className="app-hero__content">
          <h1 className="app-hero__title">San Diego Top Spots</h1>
          <p className="app-hero__subtitle">
            A list of the top 30 places to see in San Diego, California
          </p>
          <div className="app-hero__stats">
            <div className="app-hero__stat">
              <span className="app-hero__stat-num">30</span>
              <span className="app-hero__stat-label">Top Spots</span>
            </div>
            <div className="app-hero__stat-divider" />
            <div className="app-hero__stat">
              <span className="app-hero__stat-num">
                {maxDistance !== null ? maxDistance : "?"}
              </span>
              <span className="app-hero__stat-label">Mile Radius</span>
            </div>
            <div className="app-hero__stat-divider" />
            <div className="app-hero__stat">
              <span className="app-hero__stat-num">{visited}</span>
              <span className="app-hero__stat-label">Visited</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container pb-5">
        {topspots.length > 0 && (
          <TopSpots
            spots={topspots}
            userLocation={userLocation}
            onVisit={() => setVisited((prev) => prev + 1)}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="container text-center">
          <p className="mb-1">Explore San Diego</p>
          <p className="app-footer__sub mb-0">
            © 2026 San Diego Top Spots · Built with React &amp; Bootstrap
          </p>
        </div>
      </footer>
    </>
  );
};

export default App;

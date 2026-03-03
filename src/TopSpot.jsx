import { useState } from "react";

const haversineDistance = ([lat1, lon1], [lat2, lon2]) => {
  const toRad = (x) => (x * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
};

const TopSpot = ({
  name,
  description,
  location,
  userLocation,
  index,
  onVisit,
}) => {
  const [hovered, setHovered] = useState(false);
  const mapsUrl = `https://maps.google.com/?q=${location[0]},${location[1]}`;
  const distance = userLocation
    ? haversineDistance(userLocation, location)
    : null;

  return (
    <div
      data-testid="topspot"
      className={`topspot-card${hovered ? " topspot-card--hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="topspot-band">
        <span className="topspot-band__number">#{index}</span>
        <div
          className={`topspot-band__info${hovered ? " topspot-band__info--visible" : ""}`}
        >
          <span className="topspot-badge">
            <i className="bi bi-geo-fill me-1" />
            {location[0].toFixed(3)}, {location[1].toFixed(3)}
          </span>
          {distance && (
            <span className="topspot-badge topspot-badge--distance">
              <i className="bi bi-signpost-split me-1" />
              {distance} mi
            </span>
          )}
        </div>
      </div>

      <div className="topspot-body">
        <h4 className="topspot-title">{name}</h4>
        <p className="topspot-description">{description}</p>
        <a
          href={mapsUrl}
          className="btn topspot-btn"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onVisit}
        >
          {/* <i className="bi bi-map me-2" /> */}
          View on Google Maps
        </a>
      </div>
    </div>
  );
};

export default TopSpot;

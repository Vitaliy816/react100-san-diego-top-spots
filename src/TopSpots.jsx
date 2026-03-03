import TopSpot from "./TopSpot";

const TopSpots = ({ spots, userLocation, onVisit }) => {
  return (
    <div
      data-testid="topspots"
      className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4"
    >
      {spots.map((topspot, index) => (
        <div className="col" key={topspot.id}>
          <TopSpot
            name={topspot.name}
            description={topspot.description}
            location={topspot.location}
            userLocation={userLocation}
            index={index + 1}
            onVisit={onVisit}
          />
        </div>
      ))}
    </div>
  );
};

export default TopSpots;

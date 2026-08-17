import "./HomeDecorations.css";

const decorativeImages = [
  {
    id: 1,
    className: "decoration-food",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
    alt: "Hotel food",
  },
  {
    id: 2,
    className: "decoration-room",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=500&q=80",
    alt: "Luxury hotel room",
  },
  {
    id: 3,
    className: "decoration-tour",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=500&q=80",
    alt: "Safari tour",
  },
  {
    id: 4,
    className: "decoration-couple",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=500&q=80",
    alt: "Resort guests",
  },
  {
    id: 5,
    className: "decoration-family",
    image:
      "https://images.unsplash.com/photo-1504151932400-72d4384f04b3?auto=format&fit=crop&w=500&q=80",
    alt: "Family holiday",
  },
];

function HomeDecorations() {
  return (
    <div className="home-decorations" aria-hidden="true">
      {decorativeImages.map((item) => (
        <div
          className={`home-decoration-image ${item.className}`}
          key={item.id}
        >
          <img src={item.image} alt={item.alt} />
        </div>
      ))}

      <span className="home-decoration-dot decoration-dot-one" />
      <span className="home-decoration-dot decoration-dot-two" />
      <span className="home-decoration-dot decoration-dot-three" />
      <span className="home-decoration-dot decoration-dot-four" />
    </div>
  );
}

export default HomeDecorations;
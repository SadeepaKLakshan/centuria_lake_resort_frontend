import { useEffect, useMemo, useState } from "react";
import "./CustomerWelcomeSplash.css";

const splashImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1900&q=95",

  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1900&q=95",

  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1900&q=95",

  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1900&q=95",
];

function CustomerWelcomeSplash({
  customerName = "Guest",
  onComplete,
}) {
  const [imageIndex, setImageIndex] = useState(0);

  const cleanName = useMemo(() => {
    if (!customerName) {
      return "Guest";
    }

    return customerName;
  }, [customerName]);

  useEffect(() => {
    /*
      4 images during approximately 1 second.
    */

    const imageTimer = window.setInterval(() => {
      setImageIndex((previous) => {
        return (previous + 1) % splashImages.length;
      });
    }, 240);

    /*
      Complete splash after 1 second.
    */

    const completeTimer = window.setTimeout(() => {
      window.clearInterval(imageTimer);

      if (onComplete) {
        onComplete();
      }
    }, 1000);

    return () => {
      window.clearInterval(imageTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <section className="customer-welcome-splash">
      {splashImages.map((image, index) => (
        <div
          key={image}
          className={
            imageIndex === index
              ? "customer-splash-background active"
              : "customer-splash-background"
          }
          style={{
            backgroundImage: `url(${image})`,
          }}
        />
      ))}

      <div className="customer-splash-neutral-overlay" />

      <div className="customer-splash-main">
        <div className="customer-splash-logo">
          <img
            src="/images/centuria-header-logo.png"
            alt="Centuria Lake Resort"
          />
        </div>

        <h1>
          Welcome,{" "}
          <strong>{cleanName}</strong>
        </h1>

        <div className="customer-splash-progress">
          <span />
        </div>
      </div>
    </section>
  );
}

export default CustomerWelcomeSplash;
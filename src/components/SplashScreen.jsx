import { motion } from "framer-motion";
import { Hotel, Palmtree, UtensilsCrossed } from "lucide-react";
import "./SplashScreen.css";

function SplashScreen() {
  return (
    <motion.section
      className="splash-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="splash-shape splash-shape-one"
        animate={{
          y: [0, -24, 0],
          x: [0, 12, 0],
          rotate: [0, 8, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="splash-shape splash-shape-two"
        animate={{
          y: [0, 22, 0],
          x: [0, -14, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="splash-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="splash-logo"
          animate={{
            scale: [1, 1.08, 1],
            rotate: [0, 2, -2, 0],
          }}
          transition={{
            duration: 2.3,
            repeat: Infinity,
          }}
        >
          <Hotel size={54} />
        </motion.div>

        <div className="splash-icons">
          <UtensilsCrossed size={20} />
          <Palmtree size={22} />
        </div>

        <h1>Centuria</h1>
        <h2>Lake Resort Udawalawe</h2>
        <p>Stay • Dine • Explore • Experience</p>

        <div className="splash-loader">
          <span />
        </div>
      </motion.div>
    </motion.section>
  );
}

export default SplashScreen;
import { motion } from "framer-motion";

const FeaturedStartups = () => {
  return (
    <section className="startups">

      <h2>Featured Startups</h2>

      <div className="startup-grid">

        <motion.div
          className="startup-card"
          whileHover={{ scale: 1.05 }}
        >
          <h3>EcoKart</h3>
          <p>Sustainable D2C products brand.</p>
        </motion.div>

        <motion.div
          className="startup-card"
          whileHover={{ scale: 1.05 }}
        >
          <h3>FarmTech India</h3>
          <p>Technology solutions for farmers.</p>
        </motion.div>

        <motion.div
          className="startup-card"
          whileHover={{ scale: 1.05 }}
        >
          <h3>UrbanChai</h3>
          <p>Premium chai brand.</p>
        </motion.div>

      </div>

    </section>
    
  );
};

export default FeaturedStartups;
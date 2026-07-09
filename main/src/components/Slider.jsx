import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "./Slider.css";

// Updated Data with specific 'type' field and longer descriptions
const pokemons = [
  { 
    name: "Pikachu", 
    type: "Electric",
    img: "/images/slider1.png", 
    size: "500px", 
    color: "#FFD700", 
    background: "radial-gradient(circle at 70% 50%, #FFD700, #383838)", 
    description: "The world-famous mascot of the franchise. Pikachu stores electricity in its red cheek pouches and releases it in powerful lightning bolts. It is known to be intelligent, friendly, and fiercely loyal to its trainer." 
  },
  { 
    name: "Charizard", 
    type: "Fire / Flying",
    img: "/images/slider2.png", 
    size: "730px", 
    color: "#FF4500", 
    background: "radial-gradient(circle at 70% 50%, #FF4500, #1a0500)", 
    description: "Adraconic beast that seeks out strong opponents. Its breath is hot enough to melt boulders, glaciers, and steel. When Charizard becomes truly angry, the flame at the tip of its tail burns a blazing blue-white." 
  },
  { 
    name: "Pidgeot", 
    type: "Normal / Flying",
    img: "/images/slider3.png", 
    size: "600px", 
    color: "#D2B48C", 
    background: "radial-gradient(circle at 70% 50%, #D2B48C, #2c1a0a)", 
    description: "This Pokémon flies at Mach 2 speed, seeking prey. Its large talons are feared as wicked weapons. Pidgeot creates windstorms with just a few flaps of its wings, capable of bending tall trees." 
  },
  { 
    name: "Mew", 
    type: "Psychic",
    img: "/images/slider4.png", 
    size: "630px", 
    color: "#FF69B4", 
    background: "radial-gradient(circle at 70% 50%, #FF69B4, #2c0a1a)", 
    description: "A Mythical Pokémon said to possess the genetic composition of all Pokémon. Because it can make itself invisible at will, very few people have knowingly seen it, leading many to believe it is a mirage." 
  },
  { 
    name: "Lucario", 
    type: "Fighting / Steel",
    img: "/images/slider5.png", 
    size: "520px", 
    color: "#4682B4", 
    background: "radial-gradient(circle at 70% 50%, #4682B4, #0a152c)", 
    description: "By catching the aura emanating from others, it can read their thoughts and movements. A well-trained Lucario can sense auras from more than half a mile away and understands human speech." 
  },
  { 
    name: "Bayleef", 
    type: "Grass",
    img: "/images/slider6.png", 
    size: "490px", 
    color: "#32CD32", 
    background: "radial-gradient(circle at 70% 50%, #32CD32, #0a2c0f)", 
    description: "A spicy aroma radiates from around its neck. The scent acts as a stimulant to restore health and makes people eager to fight. It uses the leaves on its neck to check the opponent's health." 
  },
  { 
    name: "Dragonite", 
    type: "Dragon / Flying",
    img: "/images/slider7.png", 
    size: "640px", 
    color: "#FFA500", 
    background: "radial-gradient(circle at 70% 50%, #FFA500, #2c1e0a)", 
    description: "Despite its bulky build, it is capable of flying faster than the speed of sound. It is a kindhearted Pokémon that leads lost and foundering ships in a storm to the safety of land." 
  },
  { 
    name: "Lapras", 
    type: "Water / Ice",
    img: "/images/slider8.png", 
    size: "630px", 
    color: "#00BFFF", 
    background: "radial-gradient(circle at 70% 50%, #00BFFF, #0a1f2c)", 
    description: "A gentle Pokémon that loves ferrying people across the sea on its back. It possesses high intelligence and can understand human speech. Due to overhunting, it was once on the verge of extinction." 
  },
  { 
    name: "Gyarados", 
    type: "Water / Flying",
    img: "/images/slider9.png", 
    size: "610px", 
    color: "#1E90FF", 
    background: "radial-gradient(circle at 70% 50%, #1E90FF, #05102a)", 
    description: "Rarely seen in the wild. Huge and vicious, it is capable of destroying entire cities in a rage. It is said to appear whenever there is a world conflict, burning down any place it travels through." 
  },
  { 
    name: "Gengar", 
    type: "Ghost / Poison",
    img: "/images/slider10.png", 
    size: "650px", 
    color: "#8A2BE2", 
    background: "radial-gradient(circle at 70% 50%, #8A2BE2, #1a0a2c)", 
    description: "Under a full moon, this Pokémon likes to mimic the shadows of people and laugh at their fright. It absorbs the life force of its victims, causing the temperature to drop by 10 degrees." 
  },
];

const Slider = () => {
  const [index, setIndex] = useState(0);

  const handleNext = () => setIndex((prev) => (prev + 1) % pokemons.length);
  const handlePrev = () => setIndex((prev) => (prev - 1 + pokemons.length) % pokemons.length);

  const getImgState = (i) => {
    const total = pokemons.length;
    const diff = (i - index + total) % total;
    if (diff === 0) return "active";
    if (diff === 1) return "next";
    if (diff === total - 1) return "prev";
    return "hidden";
  };

  const imageVariants = {
    active: { 
      x: "0%", y: "0%", scale: 1, opacity: 1, zIndex: 10, rotate: 0,
      filter: "blur(0px) brightness(1)",
    },
    prev: { 
      x: "80%", y: "-60%", scale: 0.6, opacity: 0.4, zIndex: 5, rotate: 15,
      filter: "blur(4px) brightness(0.6)",
    },
    next: { 
      x: "-80%", y: "60%", scale: 0.6, opacity: 0.4, zIndex: 5, rotate: -15,
      filter: "blur(4px) brightness(0.6)",
    },
    hidden: { scale: 0, opacity: 0, zIndex: 0 }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, y: -30, transition: { duration: 0.3 } }
  };

  return (
    <div 
      className="main-container"
      style={{ background: pokemons[index].background }}
    >
      <div className="content-wrapper">
        <div className="text-section">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                visible: { transition: { staggerChildren: 0.1 } }
              }}
              style={{ width: '100%' }}
            >
              <motion.h1 
                variants={textVariants} 
                className="pokemon-name" 
                style={{ color: pokemons[index].color }}
              >
                {pokemons[index].name}
              </motion.h1>

              {/* NEW: Highlighted Type Badge */}
              <motion.div 
                variants={textVariants} 
                className="type-badge"
                style={{ 
                  borderColor: pokemons[index].color,
                  boxShadow: `0 0 15px ${pokemons[index].color}40`
                }}
              >
                <span style={{ color: pokemons[index].color }}>
                  {pokemons[index].type}
                </span>
              </motion.div>

              <motion.p variants={textVariants} className="pokemon-desc">
                {pokemons[index].description}
              </motion.p>

              <motion.div variants={textVariants} className="controls">
                <button className="control-btn" onClick={handlePrev}>
                  <FaArrowLeft />
                </button>
                <button className="control-btn" onClick={handleNext}>
                  <FaArrowRight />
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="image-section">
          <AnimatePresence mode="popLayout">
            {pokemons.map((pokemon, i) => {
              const state = getImgState(i);
              if (state === "hidden") return null; 

              return (
                <motion.img
                  key={pokemon.name}
                  src={pokemon.img}
                  alt={pokemon.name}
                  className="pokemon-img"
                  style={{ width: pokemon.size }}
                  initial={false}
                  animate={state}
                  variants={imageVariants}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Slider;
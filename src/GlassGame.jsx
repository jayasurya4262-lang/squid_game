import React, { useState, useEffect } from "react";
import { PiFootprintsFill } from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from 'react-confetti';
import "./GlassGame.css";
import Image from "./assets/hi.png";

const GlassGame = () => {
  const [path, setPath] = useState([]);
  const [currentRow, setCurrentRow] = useState(0);
  const [gameStatus, setGameStatus] = useState("playing");
  const [clickedSide, setClickedSide] = useState({});
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    resetGame();
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const resetGame = () => {
    let a = [];
    for (let i = 0; i < 5; i++) {
      a.push(Math.random() < 0.5 ? "left" : "right");
    }
    setPath(a);
    setCurrentRow(0);
    setGameStatus("playing");
    setClickedSide({});
  };

  const handleClick = (row, side) => {
    if (row !== currentRow || gameStatus !== "playing") return;

    setClickedSide(prev => ({ ...prev, [row]: side }));

    if (path[row] === side) {
      if (row === 4) {
        setTimeout(() => setGameStatus("won"), 300);
      } else {
        setTimeout(() => setCurrentRow(row + 1), 300);
      }
    } else {
      setTimeout(() => setGameStatus("lost"), 300);
    }
  };

  const getGlassStatus = (row, side) => {
    if (clickedSide[row] === side) {
      return path[row] === side ? "safe" : "broken";
    }
    return "unknown";
  };

  return (
    <motion.div 
      className="game-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Left Side Image with Animation */}
      <motion.div 
        className="game-left-image"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.img 
          src={Image} 
          alt="Left Side"
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 2, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Center Game Container */}
      <motion.div 
        className="game-container"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <motion.div 
          className="game-header"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.p 
            className="text1"
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Row: {currentRow + 1} / 5
          </motion.p>
          <motion.p 
            className="status-text"
            animate={{ 
              color: gameStatus === "playing" ? "#00ff00" : gameStatus === "won" ? "#00ff00" : "#ff0000"
            }}
          >
            Status: <strong>{gameStatus.toUpperCase()}</strong>
          </motion.p>
        </motion.div>

        <div className="game-board">
          <AnimatePresence>
            {[...Array(5)].map((_, row) => (
              <motion.div 
                className="row" 
                key={row}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: row * 0.1 + 0.6 }}
              >
                <motion.button
                  className={`glass ${getGlassStatus(row, "left")} ${row === currentRow && !clickedSide[row] ? 'active' : ''}`}
                  onClick={() => handleClick(row, "left")}
                  disabled={row !== currentRow || clickedSide[row] || gameStatus !== "playing"}
                  whileHover={row === currentRow && !clickedSide[row] && gameStatus === "playing" ? {
                    scale: 1.1,
                    boxShadow: "0 0 30px rgba(0, 255, 0, 0.6)"
                  } : {}}
                  whileTap={row === currentRow && !clickedSide[row] && gameStatus === "playing" ? {
                    scale: 0.95
                  } : {}}
                  animate={row === currentRow && !clickedSide[row] && gameStatus === "playing" ? {
                    boxShadow: [
                      "0 0 20px rgba(0, 255, 0, 0.4)",
                      "0 0 30px rgba(0, 255, 0, 0.6)",
                      "0 0 20px rgba(0, 255, 0, 0.4)"
                    ]
                  } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <AnimatePresence>
                    {clickedSide[row] === "left" && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        transition={{ duration: 0.5 }}
                      >
                        <PiFootprintsFill 
                          style={{ 
                            color: path[row] === "left" ? "#00ff00" : "#ff0000",
                            fontSize: "2rem"
                          }} 
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>

                <motion.button
                  className={`glass ${getGlassStatus(row, "right")} ${row === currentRow && !clickedSide[row] ? 'active' : ''}`}
                  onClick={() => handleClick(row, "right")}
                  disabled={row !== currentRow || clickedSide[row] || gameStatus !== "playing"}
                  whileHover={row === currentRow && !clickedSide[row] && gameStatus === "playing" ? {
                    scale: 1.1,
                    boxShadow: "0 0 30px rgba(0, 255, 0, 0.6)"
                  } : {}}
                  whileTap={row === currentRow && !clickedSide[row] && gameStatus === "playing" ? {
                    scale: 0.95
                  } : {}}
                  animate={row === currentRow && !clickedSide[row] && gameStatus === "playing" ? {
                    boxShadow: [
                      "0 0 20px rgba(0, 255, 0, 0.4)",
                      "0 0 30px rgba(0, 255, 0, 0.6)",
                      "0 0 20px rgba(0, 255, 0, 0.4)"
                    ]
                  } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <AnimatePresence>
                    {clickedSide[row] === "right" && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        transition={{ duration: 0.5 }}
                      >
                        <PiFootprintsFill 
                          style={{ 
                            color: path[row] === "right" ? "#00ff00" : "#ff0000",
                            fontSize: "2rem"
                          }} 
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Game Status Overlays */}
        <AnimatePresence>
          {gameStatus === "won" && (
            <>
              <Confetti 
                width={windowSize.width}
                height={windowSize.height}
                recycle={false}
                numberOfPieces={500}
              />
              <motion.div
                className="result win"
                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0, rotate: 180, opacity: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
              >
                <motion.h2
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 1
                  }}
                >
                  🎉 You Win! 🎉
                </motion.h2>
                <motion.button 
                  onClick={resetGame} 
                  className="reset"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  Play Again
                </motion.button>
              </motion.div>
            </>
          )}

          {gameStatus === "lost" && (
            <motion.div
              className="result lost"
              initial={{ opacity: 0, y: -100, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.5 }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 10
              }}
            >
              <motion.h2
                animate={{ 
                  x: [0, -10, 10, -10, 10, 0]
                }}
                transition={{ 
                  duration: 0.5,
                  repeat: 2
                }}
              >
                💀 Game Over 💀
              </motion.h2>
              <motion.button 
                onClick={resetGame} 
                className="reset"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                Try Again
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Right Side Image with Animation */}
      <motion.div 
        className="game-right-image"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.img 
          src={Image} 
          alt="Right Side"
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, -2, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default GlassGame;

export default GlassGame;

"use client";

import { motion } from "framer-motion";

export default function AICore() {
  return (
    <div className="flex justify-center items-center h-[350px]">

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "linear"
        }}
        className="w-52 h-52 rounded-full border-4 border-cyan-400 flex items-center justify-center"
      >
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            repeat: Infinity,
            duration: 10,
            ease: "linear"
          }}
          className="w-36 h-36 rounded-full border-4 border-blue-500 flex items-center justify-center"
        >
          <div className="w-12 h-12 rounded-full bg-cyan-400 shadow-[0_0_50px_#00ffff]" />
        </motion.div>
      </motion.div>

    </div>
  );
}

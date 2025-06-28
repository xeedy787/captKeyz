import React from 'react'
import { motion, MotionConfig, useAnimationControls } from 'framer-motion'

const AnimationControls = () => {
    const controls = useAnimationControls();
}

const handleClick = () => {
   controls.start('flip')
};

const Framer = () => {
  return (
    <section className='min-h-screen p-[20rem]'>
       <motion.div 
         className='border-2 w-52 h-52 mb-36 bg-blue-800'
         initial={{
            rotate:'0deg',
            y: 0,
         }}
         animate={{
            rotate:'180deg',
            y: [0, 150, -150, -150, 0],
         
         }}
         exit={{
            rotate:'0deg',
            scale: 0,
            y:0,
         }}
         transition={{
            duration: 1,
            ease: 'backInOut',
            times: [0, 0.25, 0.5, 0.85, 1],
         }}
         
          > 
          


       </motion.div>

        <MotionConfig
          transition={{ duration: 0.125, ease: 'easeInOut'}}
>
        <motion.button 
            whileHover={{ scale:1.05 }}
            whileTap={{ scale: 0.95, rotate: '2.5deg'}}
            

            className='border-2 border-gray-300   px-10 py-2 rounded-xl text-white bg-red-500 hover:text-white hover:bg-red-600 active:text-black active:bg-gray-400'
            >
            
            
            Get Now</motion.button>
        </MotionConfig>

        

        <h2 className='text-4xl pt-10 pb-6'>Animation control</h2>
        <button onClick={handleClick} className='px-12 py-4 border bg-blue-600 rounded-xl mb-6'>Flip it</button>

        <motion.div
           className='h-40 w-40 bg-slate-gray'
           variants={{
            initial:{
                rotate: '0deg',
            },
            flip:{
                rotate:'360deg',
            },   
           }}

           animate={controls}
           
           >

        </motion.div>
        
    </section>
  )
}

export default Framer
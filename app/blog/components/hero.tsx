'use client'

import { motion } from 'framer-motion'

const Hero = () => {
    return (
        <div className="relative h-[60vh] min-h-[500px] max-h-[700px] overflow-hidden">
            {/* Background Image with Gradient Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(/images/blog/hero.png)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-950/90 via-neutral-950/70 to-primary/40" />

            {/* Content */}
            <div className="relative z-10 flex h-full items-center">
                <div className="mx-auto max-w-7xl px-6 lg:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="max-w-3xl"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="mb-6 text-5xl font-bold text-white md:text-6xl lg:text-7xl"
                        >
                            Aerosys <span className="text-primary">Blog</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl text-neutral-200 md:text-2xl"
                        >
                            Insights, innovations, and industry expertise from the world of UAV technology and
                            drone solutions
                        </motion.p>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>
    )
}

export default Hero

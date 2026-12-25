import { motion } from 'framer-motion'
import Button from '../ui/Button.jsx'
import heroPortrait from '../../assets/image/hero-portrait.webp'
import robotPortrait from '../../assets/image/hero-portrait-robot.webp'
import HeroBackground from './HeroBackground.jsx'
import HeroImage from './Heroimage.jsx'
import { usePageTransition } from '../../Context/PageTransitionContext.jsx'
import { useLoader } from '../../Context/LoaderContext.jsx'

const EASE = [0.22, 1, 0.36, 1]

const mountVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 * i, ease: EASE },
  }),
}

function Hero() {
  const { transitionTo } = usePageTransition()
  const { loaderDone } = useLoader()

  return (
    <section className="relative flex flex-col items-left justify-between px-5 pt-30 pb-15 gap-5 md:gap-10 md:flex-row md:px-13 md:pb-16 md:pt-25 md:gap-23 md:items-center ">
      <HeroBackground />

      {/* LEFT CONTENT */}
      <div className="relative z-[1] flex w-100% flex-col gap-3 md:gap-5">
        <motion.span
          variants={mountVariants}
          initial="hidden"
          animate={loaderDone ? 'visible' : 'hidden'}
          custom={0}
          className="text-[clamp(10px,1.4vw,14px)] font-light leading-[1] mb-2 uppercase tracking-[3.12px] text-[var(--color-muted)]"
        >
          Front-End Developer
        </motion.span>

        <motion.h1
          variants={mountVariants}
          initial="hidden"
          animate={loaderDone ? 'visible' : 'hidden'}
          custom={1}
          className="font-heading font-light tracking-[-1.56px] text-[var(--color-primary)] text-[clamp(42px,6.4vw,90px)] leading-[1.1]"
        >
          Najaf Ali.
          <br />

          <span className="block tracking-normal text-[clamp(28px,3.8vw,48px)] leading-[1.15] font-regular text-[#8B90A0]">
            Websites that look sharp and work beautifully on every device.
          </span>
        </motion.h1>

         <motion.p
          variants={mountVariants}
          initial="hidden"
          animate={loaderDone ? 'visible' : 'hidden'}
          custom={2}
          className="max-w-[580px] mt-2 text-base text-[var(--color-faint)] opacity-65 md:max-w-[480px] md:mt-2"
        >
          I help businesses and agencies launch clean, responsive websites
          with React, JavaScript, WordPress, and Webflow. Based in Karachi,
          Pakistan, working with clients remotely.
        </motion.p>

        <motion.div
          variants={mountVariants}
          initial="hidden"
          animate={loaderDone ? 'visible' : 'hidden'}
          custom={3}
          className="flex items-center mt-3 gap-3 md:mt-3"
        >
          <Button withArrow className='px-[22px] py-[10px] !bg-[var(--color-primary)] !text-[var(--color-page)] hover:!bg-[var(--color-primary)] hover:!text-[var(--color-page)] hover:!shadow-none !transition-transform [&>svg]:!translate-x-0 [&>svg]:!transition-none'
           onClick={() => transitionTo('/contact')}>
            Let&apos;s talk
          </Button>

          <Button href="#services" variant="outline" withArrow rotateArrow className='px-[22px] py-[10px]'>
            View services
          </Button>
        </motion.div>

        <motion.p
          variants={mountVariants}
          initial="hidden"
          animate={loaderDone ? 'visible' : 'hidden'}
          custom={4}
          className="mt-1 flex items-center gap-2 text-sm text-[var(--color-faint)] opacity-65"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          Available for freelance projects · Karachi, Pakistan · Working remotely
        </motion.p>
      </div>

      {/* PORTRAIT */}
      <motion.div
        variants={mountVariants}
        initial="hidden"
        animate={loaderDone ? 'visible' : 'hidden'}
        custom={4}
      >
        <HeroImage
          normalImage={heroPortrait}
          robotImage={robotPortrait}
        />
      </motion.div>
    </section>
  )
}

export default Hero

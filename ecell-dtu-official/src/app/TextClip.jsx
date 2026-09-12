'use client'
import { useRef, useEffect } from 'react';
import styles from './page.module.scss'
import dynamic from "next/dynamic";

const Home = () => {

  const container = useRef(null);
  const stickyMask = useRef(null);

  const initialMaskSize = .7;
  const targetMaskSize = 38;
  const easing = 0.15;
  let easedScrollProgress = 0;

  useEffect(() => {
    requestAnimationFrame(animate)
  }, [])

  const animate = () => {
    const maskSizeProgress = targetMaskSize * getScrollProgress();
    stickyMask.current.style.webkitMaskSize = (initialMaskSize + maskSizeProgress) * 120 + "%";
    requestAnimationFrame(animate)
  }

  const getScrollProgress = () => {
    const scrollProgress = stickyMask.current.offsetTop / (container.current.getBoundingClientRect().height - window.innerHeight)
    const delta = scrollProgress - easedScrollProgress;
    easedScrollProgress += delta * easing;
    return easedScrollProgress
  }

  return (
    <main className="-mt-12 md:mt-0">
      <div ref={container} className={styles.container}>
        <div ref={stickyMask} className={styles.stickyMask}>
          <video autoPlay muted loop>
            <source src="/medias/hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className='text-lg md:text-3xl text-center font-Montserrat uppercase text-white font-bold -mt-64 sm:-mt-48 xl:-mt-24'>Fostering The Spirit of Entrepreneurship</div>
      </div>
    </main>
  )
}

export default dynamic(() => Promise.resolve(Home), { ssr: false });
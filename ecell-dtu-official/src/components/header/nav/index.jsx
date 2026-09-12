'use client';
import styles from './style.module.scss';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { height } from '../anim';
import Body from './Body';

const links = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About",
    href: "/About",
  },
  {
    title: "Sponsors",
    href: "/Sponsors",
  },
  {
    title: "Contact",
    href: "/Contact",
  },
]

export default function Index() {

  const [selectedLink, setSelectedLink] = useState({ isActive: false, index: 0 });

  return (
    <div className='flex flex-col justify-center md:hidden'>
      <motion.div variants={height} initial="initial" animate="enter" exit="exit" className={styles.nav}>
        <div className={styles.wrapper}>
          <div className={styles.container}>
            <Body links={links} selectedLink={selectedLink} setSelectedLink={setSelectedLink} />
          </div>
        </div>
      </motion.div>
    </div>

  )
}
"use client"
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { opacity, background } from './anim';
import Nav from './nav';
import Image from 'next/image';
import Logo from '../../../public/images/logo.png';
import Magnetic from '../../common/Magnetic/Index';
import styles from './style.module.scss';
import Link from 'next/link';

export default function Index() {
    const [isActive, setIsActive] = useState(false);
    const [isSmall, setIsSmall] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsSmall(window.innerWidth <= 720);
        };

        // Check if window is defined before using it
        if (typeof window !== 'undefined') {
            setIsSmall(window.innerWidth <= 720);
            window.addEventListener('resize', handleResize);

            return () => {
                window.removeEventListener('resize', handleResize);
            };
        }
    }, []);

    return (
        <div className={styles.header}>
            <div className={styles.bar}>
                <Link href="/">
                    <Image src={Logo} height={25} width={75} alt={'logo'} className="mt-1" />
                </Link>
                <div
                    onClick={() => {
                        setIsActive(!isActive);
                    }}
                    className={`text-white text-xl ${isSmall ? 'block' : 'hidden'} ${styles.el}`}
                >
                    <div className={`${styles.burger} ${isActive ? styles.burgerActive : ''}`}></div>
                    <div className={styles.label}>
                        <motion.p variants={opacity} animate={!isActive ? 'open' : 'closed'}>Menu</motion.p>
                        <motion.p variants={opacity} animate={isActive ? 'open' : 'closed'}>Close</motion.p>
                    </div>
                </div>
                <div className={`${isSmall ? 'hidden' : 'block'}`}>
                    <div className={styles.nav}>
                        <Magnetic>
                            <div className={styles.el}>
                                <Link href="/About">About</Link>
                            </div>
                        </Magnetic>
                        <Magnetic>
                            <div className={styles.el}>
                                <Link href="Team">Team</Link>
                            </div>
                        </Magnetic>
                        <Magnetic>
                            <div className={styles.el}>
                                <Link href="Sponsors">Sponsors</Link>
                            </div>
                        </Magnetic>
                        <Magnetic>
                            <div className={`${styles.el} mr-4 ml-6`}>
                                <Link href="Contact">Contact</Link>
                            </div>
                        </Magnetic>
                    </div>
                </div>
            </div>
            <motion.div variants={background} initial="initial" animate={isActive ? 'open' : 'closed'} className={styles.background}></motion.div>
            <AnimatePresence mode="wait">{isActive && <Nav />}</AnimatePresence>
        </div>
    );
}

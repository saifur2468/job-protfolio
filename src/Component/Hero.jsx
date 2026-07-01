import React from 'react';
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import chobi from '../assets/pic.jpg';
import cvimg from '../assets/Resume.pdf';

import { IoMdCloudDownload } from "react-icons/io";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMail } from "react-icons/io5";

const HeroSection = () => {
    return (
        <section id='home' className="relative w-full min-h-screen flex items-center overflow-hidden bg-slate-50 px-6 py-16 md:px-12 lg:px-24">
            
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                {/* Left Content */}
                <motion.div
                    className="space-y-6 text-center lg:text-left order-2 lg:order-1"
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="space-y-3">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
                            <Typewriter
                                words={["Full Stack Developer"]}
                                loop={0}
                                cursor
                                cursorStyle='|'
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1500}
                            />
                        </h1>

                        {/* Dynamic Subtitle */}
                        <div className="text-xl md:text-2xl text-blue-600 font-semibold h-8 tracking-wide">
                            <Typewriter
                                words={["React & Next.js", "MongoDB & Node.js", "TypeScript & PostgreSQL"]}
                                loop={0}
                                cursor
                                cursorStyle='|'
                                typeSpeed={60}
                                deleteSpeed={40}
                                delaySpeed={1500}
                            />
                        </div>
                    </div>

                    <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                        I develop modern full stack web applications using React, Node.js, MongoDB, and scalable backend technologies to create seamless digital experiences.
                    </p>

                    {/* CTA Buttons & Social Links */}
                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-4">
                        <a
                            href={cvimg}
                            download="MD_Saifur_Rahman_Resume"
                            className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm active:scale-98"
                        >
                            <IoMdCloudDownload className="text-xl" />
                            View My Resume
                        </a>

                        {/* Social Media Links */}
                        <div className="flex items-center gap-3">
                            <motion.a
                                whileHover={{ y: -2 }}
                                href='https://github.com/saifur2468'
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-black hover:border-slate-400 transition-colors shadow-sm"
                            >
                                <FaGithub className="size-5" />
                            </motion.a>

                            <motion.a
                                whileHover={{ y: -2 }}
                                href='https://www.linkedin.com/in/md-saifur-rahman-62b710376/'
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-blue-600 hover:border-slate-400 transition-colors shadow-sm"
                            >
                                <FaLinkedin className="size-5" />
                            </motion.a>

                            <motion.a
                                whileHover={{ y: -2 }}
                                href="mailto:saifur.devweb@gmail.com"
                                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-orange-600 hover:border-slate-400 transition-colors shadow-sm"
                            >
                                <IoMail className="size-5" />
                            </motion.a>
                        </div>
                    </div>
                </motion.div>

                {/* Right Image Composition */}
                <motion.div
                    className="flex justify-center items-center order-1 lg:order-2"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="w-full max-w-[400px] md:max-w-[440px] p-2 bg-white border border-slate-200/80 rounded-[2.5rem] shadow-xl">
                        <img
                            src={chobi}
                            alt="MD Saifur Rahman"
                            className="rounded-[2rem] w-full h-[400px] md:h-[450px] object-cover "
                        />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default HeroSection;
"use client";

import Image from "next/image";
import { TypeAnimation } from 'react-type-animation';

const Introduction = () => {
    return (
        <div className="z-20 w-full bg-darkBg/60">
            <div className="z-20 grid items-center h-full p-6 py-20 md:py-0 md:grid-cols-2">

                {/* 1. Added a wrapper div here with 'flex justify-center' */}
                <div className="flex justify-center w-full">
                    <Image
                        src="/home-jp-3.png"
                        priority
                        width="450"
                        height="450"
                        alt="Juan Pablo Zuñiga - Data Scientist"
                    />
                </div>

                <div className="flex flex-col justify-center max-w-md">
                    <h1 className="mb-5 text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-10">
                        If you can think it, <br />
                        <TypeAnimation
                            sequence={[
                                'you can analyze it',
                                1000,
                                'you can predict it',
                                1000,
                                'you can map it',
                                1000,
                                'you can automate it',
                                1000
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            className="font-bold text-secondary"
                        />
                    </h1>

                    <p className="mx-auto mb-2 text-xl md:text-xl md:mx-0 md:mb-8 text-gray-300">
                        Geospatial Data Scientist & Topographic Engineer.
                        I specialize in transforming complex data into strategic solutions using Machine Learning,
                        spatial analysis (GIS), and process automation with Python.
                    </p>

                    <div className="flex items-center justify-center gap-3 md:justify-start md:gap-10">
                        <a href="/portfolio" className="px-3 py-2 my-2 transition-all border-2 cursor-pointer text-md w-fit rounded-xl hover:shadow-xl hover:shadow-white/50">
                            View Portfolio
                        </a>
                        <a href="mailto:jpzr.667@gmail.com"
                            className="px-3 py-2 my-5 transition-all border-2 cursor-pointer text-md w-fit text-secondary border-secondary rounded-xl hover:shadow-xl hover:shadow-secondary" >
                            Contact Me
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Introduction;
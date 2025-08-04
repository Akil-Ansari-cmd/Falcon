import React from 'react';
import HeroImage from '../assets/Hero.png';

const Hero = () => {
    return (
        <div className='lg:flex lg:justify-between grid lg:px-32 md:px-52 px-10' style={{ background: 'linear-gradient(to right, rgb(3,3,3), rgb(48,48,48))', }}>
            <div className='lg:h-[100vh] h-[55vh] flex items-center' >
                <img
                    className='lg:h-[60vh] h-[50vh] md:mx-0 mx-auto object-contain'
                    src={HeroImage}
                    alt='Hero'
                />
            </div>
            <div className='my-auto'>
                <div className='text-center flex flex-col'>
                    <div className='h-28' style={{ fontFamily: 'LavaProGrunge', fontSize: '100px', color: 'white' }}>FALCON</div>
                    <div  style={{ fontFamily: 'LavaProGrunge', fontSize: '60px', color: 'white' }}>FYEQEON</div></div>
                <div className='w-96 leading-relaxed tracking-wide uppercase text-xs ' style={{ fontFamily: '', color: 'white' }}>
                    STRENGTH IN EVERY SIP. INNOVATION IN EVERY LINE OF CODE. WHETHER YOU'RE BUILDING YOUR BODY OR BUILDING THE FUTURE, WE EMPOWER YOU TO PUSH LIMITS, BREAK BARRIERS, AND LEAD WITH PURPOSE - IN THE GYM, IN THE FIELD, OR IN THE DIGITAL WORLD.
                </div>
            </div>
        </div>
    );
};

export default Hero;


import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin, FaMicrosoft, FaTwitter, FaWhatsapp } from 'react-icons/fa'

const Company = () => {
  return (
    <div className='py-10 bg-white'>
        <div className='container mx-auto px-6'>
            <p className='text-xl md:text-2xl text-center mb-10'>Trusted by leading companies</p>

            <div className='flex flex-wrap items-center justify-center gap-12'>
                <div className='w-20 h-20 rounded-full border border-primary/60 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaMicrosoft className='w-10 h-10 text-primary'/>
                    </div>

                    <div className='w-20 h-20 rounded-full border border-primary/60 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaFacebook className='w-10 h-10 text-primary'/>
                    </div>

                    <div className='w-20 h-20 rounded-full border border-primary/60 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaTwitter className='w-10 h-10 text-primary'/>
                    </div>

                    <div className='w-20 h-20 rounded-full border border-primary/60 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaInstagram className='w-10 h-10 text-primary'/>
                    </div>

                    <div className='w-20 h-20 rounded-full border border-primary/60 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaWhatsapp className='w-10 h-10 text-primary'/>
                    </div>

                    <div className='w-20 h-20 rounded-full border border-primary/60 flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaLinkedin className='w-10 h-10 text-primary'/>
                    </div>

            </div>
        </div>
        
    </div>
  )
}

export default Company
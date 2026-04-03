import React from 'react'

const Hero = () => {
  return (
    <div className='w-full pt-40 pb-15'>
        <div className='container mx-auto px-6'>
            <div className='flex items-center mx-auto gap-4 border border-primary/60 rounded-full pl-2 py-2 w-full text-xs md:text-base md:w-[25%] mb-12'>
                <div className='flex items-center -space-x-3'>
                    <img className='w-8 h-8 rounded-full object-cover object-center' src="/src/assets/image1.jpg" alt="" />
                    <img className='w-8 h-8 rounded-full object-cover object-center' src="/src/assets/image2.jpg" alt="" />
                    <img className='w-8 h-8 rounded-full object-cover object-center' src="/src/assets/image3.jpg" alt="" />
                    <img className='w-8 h-8 rounded-full object-cover object-center' src="/src/assets/image4.jpg" alt="" />
                </div>
                <span>Trusted by 70k+ people</span>
            </div>
<h1 className='text-center text-dark text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6'>
    <span>Scale your brand with</span><br />
    <span className='text-primary'>Powerful</span>
    <span>Digital Solutions</span>
</h1>
<p className='max-w-xl mx-auto text-2xl font-thin text-dark/80 text-center mb-12'>At WebNexa, we deliver impactful digital solutions that blend creativity, strategy, and technology to help brands grow and stand out.</p>
       <div className='mb-6 flex items-center justify-center gap-6'>
        <button className='px-6 py-2.5 bg-primary rounded-full text-dark font-semibold cursor-pointer'>Contact Us</button>
        <button className='px-6 py-2.5 bg-dark rounded-full text-white font-semibold cursor-pointer'>Digital Market</button>
       </div>
       <div className='max-w-5xl mx-auto mt-16 rounded-2xl shadow overflow-hidden'>
        <img className='w-full h-full object-cover' src="/src/assets/hero.jpg" alt="" />
       </div>
        </div>
    </div>
  )
}
export default Hero
import React from 'react'

const works = [
  {
    title: "E-commerce Website",
    description: "A fully responsive online shopping platform with modern UI and smooth user experience.",
    image: "/src/assets/ecommerce.jpg"
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio showcasing projects, skills, and achievements in a clean layout.",
    image: "/src/assets/Portfolio.jpg"
  },
  {
    title: "Blog Platform",
    description: "A dynamic blog application where users can create, edit, and publish articles.",
    image: "/src/assets/blog.jpg"
  },
  {
    title: "Landing Page Design",
    description: "High-converting landing page designed for startups and product promotion.",
    image: "/src/assets/landing.jpg"
  },
  {
    title: "Dashboard UI",
    description: "Admin dashboard with analytics, charts, and user management features.",
    image: "/src/assets/dashboard.jpg"
  },
  {
    title: "Restaurant Website",
    description: "Modern restaurant website with menu display, reservation system, and contact info.",
    image: "/src/assets/resturant.jpg"
  }
]

const Work = () => {
  return (
    <div id='work' className='py-20'>
          <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-dark mb-6'>Our Latest Work</h1>
                <p className='text-dark/60 max-w-2xl mx-auto text-xl'>Whether you're launching a new business or looking or looking to elevate your existing brand</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
                {
                    works.map((work,index)=>(
                        <div key={index} className='rounded-xl overflow-hidden border border-primary/50 hover:scale-105 transition duration-300 cursor-pointer'>
                            <img src={work.image} alt="" />
                            <div className='mt-6 p-6'>
                                <h1 className='text-xl text-dark'>{work.title}</h1>
                                <p className='text-dark/60 mt-4'>{work.description}</p>
                            </div>
                        </div>
                    ))
                }

            </div>

          </div>
    </div>
  )
}

export default Work
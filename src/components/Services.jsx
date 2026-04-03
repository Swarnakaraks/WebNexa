import React from 'react'
import { 
  FaCode, 
  FaPaintBrush, 
  FaMobileAlt, 
  FaServer, 
  FaSearch, 
  FaShoppingCart, 
  FaTools, 
  FaCloud 
} from "react-icons/fa";
const services = [
  {
    title: "Web Development",
    description: "Build fast, responsive, and modern websites using latest technologies.",
    icon: FaCode
  },
  {
    title: "UI/UX Design",
    description: "Design clean, user-friendly interfaces that improve user experience.",
    icon: FaPaintBrush
  },
  {
    title: "Mobile App Development",
    description: "Create Android and iOS apps with smooth performance and great UI.",
    icon: FaMobileAlt
  },
  {
    title: "Backend Development",
    description: "Develop secure and scalable APIs using Node.js, Express, and databases.",
    icon: FaServer
  },
  {
    title: "SEO Optimization",
    description: "Improve your website ranking on Google and increase organic traffic.",
    icon: FaSearch
  },
  {
    title: "E-commerce Solutions",
    description: "Build online stores with payment integration and product management.",
    icon: FaShoppingCart
  },
  {
    title: "Website Maintenance",
    description: "Keep your website updated, secure, and running smoothly.",
    icon: FaTools
  },
  {
    title: "Cloud Deployment",
    description: "Deploy your applications on cloud platforms like AWS or Vercel.",
    icon: FaCloud
  }
];
const Services = () => {
  return (
    <div id='services' className='py-20'>
        <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-dark mb-6'>How can you help you?</h1>
                <p className='text-dark/60 text-xl max-w-2xl mx-auto'>
                    whether you're launching a new business or looking to elevate your existing brand.
                </p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                    {
                        services.map((Service,index)=> {
                        const Icon =Service.icon;
                         return(
                            <div key={index} className='rounded-xl p-12 border border-primary flex flex-col md:flex-row items-center gap-6 hover:scale-105 transition duration-300 cursor-pointer'>
                            <div className='flex-shrink-0 w-20 aspect-square border-4 border-primary/30 rounded-full flex items-center justify-center'>
                                <Icon className='w-10 h-10 text-primary'/>
                            </div>
                            <div className='text-center md:text-start'>
                                <h1 className='text-xl text-dark mb-3'>{Service.title}</h1>
                                <p className='text-dark/60'>{Service.description}</p>
                            </div>
                            </div>
                         );
                        }
                        )
                    }

                </div>
        </div>
    </div>
  )
}

export default Services
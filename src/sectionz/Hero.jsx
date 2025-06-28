import React from 'react'

const Hero = () => {
  return (
    <section className='min-h-screen flex gap-8 pt-20 pb-3'>
        <div>
            <h3 className='text-4xl text-start  font-cormorant font-semibold w-[50rem] pl-9'>Experience <span className='text-red-700'>Next-Level Health Monitoring with our</span> Intelligent Mask and Remote System</h3>
            <p className='pt-7 text-slate-gray text-start font-serif w-[40rem] pb-14 pl-9 tracking-wide'>We craft solutions for men, women, and non-binary individuals, ensuring that protection is never limited by identity or background. Our design team works with experts, environmental scientists, and fashion futurists to build products that serve and inspire.</p>
            <img src='./src/assets/images/glas2.png'
                alt='glasimg'
                className='rounded-[3rem]'
            />
        </div>

        <div>
            <img src='./src/assets/images/glas.png'
                 alt='glass'
                 className='rounded-[3rem]'
            />
            <h3 className='text-4xl text-start  font-cormorant font-bold w-[40rem] pl-9 pt-24'>Empowering Your Health Through Intelligent Wearables</h3>
            <p className='pt-5 text-slate-gray text-start font-serif w-[35.6rem] pb-14 pl-9 tracking-wide '>We craft solutions for men, women, and non-binary individuals, ensuring that protection is never limited by identity or background. Our design team works with experts, environmental scientists, and fashion futurists to build products that serve and inspire.</p>
            
        </div>

       
    </section>
  )
}

export default Hero
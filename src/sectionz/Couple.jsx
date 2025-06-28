import React from 'react'

const Couple = () => {
  return (
    <section className='pt-40 p-5'>
        <div>
            <h3 className='text-4xl font-bold font-mono pl-10 tracking-tighter'>Why Choose our Mask</h3>
            <h4 className='text-2xl font-mono font-bold pl-10 pt-3'>Smart meets Stylish</h4>
            <p className='text-slate-gray text-start pl-10 w-[30rem] tracking-wider pt-5'>Our Futuristic masks arent just protective, they are an extension of your personal style. Whether you're on the move or in the spotlight, stay safe without compromising aesthetics.</p>

        </div>

        <div className='flex pl-9 pt-20'>
            <div className='w-[56rem]' >
              <img src='./src/assets/images/couple.png'
                   className='rounded-[2rem]'
              />
            </div>
            
            <div className='pt-[17rem]'>
            <h3 className='text-3xl font-unbounded font-semibold pl-10 pt-3'>Built For Everyone</h3>
             <p className=' text-start text-[1rem] pl-10 w-[32rem] tracking-widest text-slate-gray pt-5'>Our futuristic masks arent just protective, they are an extension of your personal style, whether you're on the move or in the spotlight, stay safe without compromsing aesthetics. Whether you 're commuting, travelling, walking or going about your day, our adaptive features ensures that the mask is a natural extension of your body.</p>
            </div>
            
        </div>
    </section>
  )
}

export default Couple
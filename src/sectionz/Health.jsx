import React from 'react'

const Health = () => {
  return (
    <section className='min-h-screen pt-32 '>
     <div className='flex pb-24'>
       <div className='mr-auto'>
        <h2 className='text-2xl text-red-600 font-sora mb-5'>Health</h2>
        <h3 className='text-4xl font-bold w-[48rem] font-cormorant'>Experience Next-Gen Protection with Our Intelligent Mask</h3>
       </div>
       <div className='text-start w-[43rem]  text-slate-gray '>
          <p className='tracking-wider text-[1.2rem] w-[43rem] mt-3'>Our futuristic masks arent just protective, they are an extension of your personal style, whether you're on the move or in the spotlight, stay safe without compromsing aesthetics. Whether you 're commuting, travelling, walking or going about your day, our adaptive features ensures that the mask is a natural extension of your body.</p>
        </div>
     </div>

      <img src='./src/assets/images/H-pics.png'
            className='rounded-[3rem]'
      />
      
       
       
    </section>
  )
}

export default Health
import React, { useState } from 'react'

const Footer = () => {

   const[form, setForm] = useState({ Email:'' })
     
   function handleChange() {
    setForm(prevForm => {
          return{
            ...prevForm,
            [event.target.name]: event.target.value
          }
        }
    )
   }


   return (
    <section className='min-h-screen w-full bg-[url("/src/assets/images/footer.jpg")] relative bg-cover bg-center bg-no-repeat h-screen pl-12 pt-16  border w-full mt-14 rounded-[2rem] flex  '>
        <div className='absolute inset-0 bg-black/30 rounded-[2rem] '></div>
        
        <h2 className='text-4xl text-white font-unbounded font-bold w-[50rem] mr-auto z-10'>Stay in the Know With Our exclusive updates and offers.</h2>
        <div className='pr-10 relative z-10 '>
           <form className=''>
               <input type="text"
                      placeholder="Enter your email"
                      className="border outline-none w-[25rem] pl-3 py-3 rounded-[1.5rem]"
                      onChange={handleChange}
                      name="Email"
                      value={form.Email}
        />
           </form>
           <button className=' w-[25rem]  pl-3 py-3 rounded-[1.5rem] mt-5 bg-red-600 text-white'>Subscribe to Newsletter</button>

           <div className='pt-[18rem] w-[13rem] ml-[12rem] text-gray-400 relative z-10'>
            <p className='text-start '>We design masks that match your style and elevate your confidence - for everyone, everywhere.</p>


           </div>
        </div>
    </section>
  )
}

export default Footer
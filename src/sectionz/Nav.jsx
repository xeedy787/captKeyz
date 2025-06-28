import React from 'react'

const Nav = () => {
  return (
    <section className='   min-h-[35rem] rounded-t-[2rem] bg-gray-100 '>
        <div className='flex justify-between  p-5  '>
            <h3 className='text-2xl font-bold font-serif'>Se<span className='text-red-600 font-mono'>re</span>Na</h3>

            <ul className="flex gap-16 font-serif mt-1 text-[13px] text-slate-gray ">
               <li className="hover:text-red-300"><a href="#">HOME</a></li>
               <li className="hover:text-red-300"><a href="#">ABOUT</a></li>
               <li className="hover:text-red-300"><a href="#">PRICE</a></li> 
               <li className="hover:text-red-300"><a href="#">GALLERY</a></li> 
             </ul> 

            <button className='border-2 border-gray-300 h-11 px-10 py-2 rounded-xl text-slate-gray hover:text-white hover:bg-red-600 active:text-black active:bg-gray-400'>Get Now</button>
        </div>

       <div className='text-center pt-10'>
               <h4 className='text-[2rem] text-red-600 font-bold font-blush'>Next-Gen</h4>
              <h2 className='text-[6.5rem] font-bold font-unbounded  '>Redefining Protection</h2>
              <p className='font-palanquin text-[1rem] w-[43rem] mx-auto  '>Our masks are engineered with advanced filtration systems, smart fit technology, and sustainable materials, creating seamless blend of comfort, protection, and aestetic appeal.</p>
              <button className=' mt-10 px-12 py-3 rounded-xl text-white  bg-slate-950 hover:bg-transparent hover:text-black active:text-red-500 active:bg-transparent'>See Products</button>   
        </div>
        
         <img src='src/assets/images/navfor.png'
             alt='navimg'
             className=' pt-12 rounded-b-[2rem]'
        />
         
        
    </section>
    
    
  )
}

export default Nav
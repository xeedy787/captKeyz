import React from 'react'

const Product = () => {
  return (
    <section className='pt-24 pl-10 min-h-screen '>
        <h3 className='text-[2.5rem] pl-6 font-unbounded font-bold'>Some of Our Products</h3>
        <div className='flex'>
            <p className='text-slate-gray font-mono w-[58rem] pl-6 mr-auto pt-5'>From smart features like air sensors and self-cleaning surfaces to stylish collection of every season, we are constantly evolving to meet the needs of a raapidly changing world.</p>
            <li className="hover:text-red-300 list-none inline-block border-b border-black mb-1  font-bold pt-10 pr-5 "><a href="#">Visit Gallery</a></li> 
        </div>

        <div className='pt-10'>
            <img src='./src/assets/images/prod1.png'
                 alt='product'
                 className='mb-6 rounded-[2rem]'
            />
            <img src='./src/assets/images/prod2.png'
                 alt='product'
                 className='rounded-[2rem]'
            />
        </div>

        <div className='mt-14 border min-h-[25rem] text-center rounded-[2rem] bg-gray-200'>
            <h3 className='text-[2.5rem] font-bold font-unbounded pt-16'>Ready to Upgrade Your Everyday Protection</h3>
            <p className='text-gray-700 text-[1.2rem]  w-[42rem] mx-auto pt-7 tracking-wide'>Step into the future with personal wellness with masks designed to move with you - in style, in safety, in confidence.</p>
            <button className=' mt-10 px-12 py-3 rounded-[1rem] text-white bg-black hover:text-white hover:bg-red-600 active:text-black active:bg-gray-50'>See Product</button>
        </div>
    </section>
  )
}
export default Product
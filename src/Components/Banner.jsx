import React from 'react'
import Banner from '../assets/banner.png'

function Bannerpage () {
  return (
    <div className="h-screen bg-center text-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url(${Banner})`,
      }}>
        <div className='space-y-5 mt-5'>
             <h1 className='text-7xl font-semibold'>The thinkers and <br />
doers were ch<span className="bg-pink-200 rounded-full px-4 py-1 inline-block my-1">anging</span> <br />
the <span className="bg-green-200 rounded-full px-4 py-1 inline-block my-1">status</span>status Quo with</h1>
<p className='font-semibold'>We are a team of strategists, designers communicators, researchers. Togeather,
 <br /> we belive that progress only hghappens when you refuse to play things safe.</p>


        </div>
 




    </div>
  )
}

export default Bannerpage 


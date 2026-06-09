// import React from 'react'
// import Banner from '../assets/Reviewimg.png'


// function Reviewpage () {
//   return (
//     <div className="h-screen bg-center text-center space-y-10  bg-cover bg-no-repeat"
//           style={{
//             backgroundImage: `url(${Banner})`,
//           }}>
            
//  <h1 className='text-7xl font-semibold '>What our customer <br />
// says About Us</h1>

//             <div className='w-5/12 mx-auto bg-green-100 p-10 rounded-4xl'>
               
//                 <p className='font-semibold'>   Elementum  delivered the site with inthe timeline
// as they requested. Inthe end, the client found a 50% 
// increase in traffic with in days since its launch. They
// also had an impressive ability to use technologies that
// the company hasn`t used, which have also proved to
// be easy to use and reliable      </p>
//             </div>

         
        

//     </div>
//   )
// }

// export default Reviewpage 


import React from 'react';
import Banner from '../assets/Reviewimg.png';

function Reviewpage() {
  return (
    <div 
      className="h-screen bg-center bg-cover bg-no-repeat flex flex-col justify-center items-center px-4"
      style={{ backgroundImage: `url(${Banner})` }}
    >
      {/* Content Wrapper */}
      <div className="space-y-8 max-w-4xl text-center">
        
        {/* Heading */}
        <h1 className="text-4xl md:text-7xl font-semibold tracking-tight text-slate-900">
          <span className="bg-pink-200 rounded-full px-4 py-1 inline-block my-1">What</span> our customer <br /> says About Us
        </h1>

        {/* Testimonial Card */}
        <div className="w-full max-w-2xl mx-auto bg-green-100/90 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] shadow-sm">
          <p className="font-semibold text-base md:text-lg text-slate-800 leading-relaxed">
            Elementum delivered the site within the timeline as they requested. 
            In the end, the client found a 50% increase in traffic within days 
            since its launch. They also had an impressive ability to use 
            technologies that the company hasn't used, which have also 
            proved to be easy to use and reliable.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Reviewpage;
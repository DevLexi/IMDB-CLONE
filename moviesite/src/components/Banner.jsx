import React from 'react'

function Banner() {
  return (
    <div className=' w-full h-[80vh] bg-contain bg-no-repeat bg-center flex items-end justify-center' style={{backgroundImage:`url('https://media.formula1.com/image/upload/t_16by9Centre/c_lfill,w_3392/q_auto/v1740000000/fom-website/2025/F1%20movie/f1_movie_poster16x9%20(1).webp')`}}>
        <div className='text-white bg-gray-500/60 text-xl hover:text-black' >
            F1:The Movie
        </div>
    </div>
     
)
}

export default Banner
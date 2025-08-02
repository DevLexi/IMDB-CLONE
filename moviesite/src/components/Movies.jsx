import React from 'react'
import Moviecard from './Moviecard'
import { useEffect } from 'react'
import axios from 'axios'

function Movies() {
     
  return (
    <div>
        <div className='text-2xl text-center pt-4 underline decoration-solid hover:'>
            Trending Movies
        </div>
        <div className='flex flex-row justify-around'>
            <Moviecard />
            
        </div>
    </div>
  )
}

export default Movies
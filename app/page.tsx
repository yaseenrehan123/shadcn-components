import Heading from '@/components/ui/general/heading'
import Mainbar from '@/components/ui/navbar/mainbar'
import React from 'react'

const HomePage = () => {
  return (
    <div className='w-screen h-screen pt-6 bg-neutral-900 text-white'>
      <div className='flex items-center flex-col gap-3'>
        <Mainbar />
      </div>
    </div>
  )
}

export default HomePage
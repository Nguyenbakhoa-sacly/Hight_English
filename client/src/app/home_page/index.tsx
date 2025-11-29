import Game_Study from '@/components/game_study'
import Level_Study from '@/components/level_study'
import React from 'react'

const Home_Page = () => {
  return (
    <>
      <div className='w-full flex justify-center py-4'>
        <div className="max-w-6xl w-full">
          <Level_Study />
          <Game_Study />
        </div>
      </div >
    </>
  )
}

export default Home_Page
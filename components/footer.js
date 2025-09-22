import React from 'react'


const Footer =()=> {
  return (
    <footer className='flex justify-around py-4 bg-slate-800 items-center'>
    <div className='text-xs '>Copyright &copy; All right reserved </div>
    <ul className='flex gap-4'>
       <li>Home</li>
        <li>About</li>
        <li>Contact</li>
    </ul>
    </footer>
  )
}

export default Footer
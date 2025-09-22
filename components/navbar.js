
import React from 'react'
import Link from 'next/link'

const Navbar =() => {
  return (
    <nav className='py-5 px-4 flex justify-between items-center bg-slate-800 text-white '>
        
            <div></div>
            <ul className='flex gap-6'>
                <Link href='/profile'><li>Profile</li></Link>
                <Link href='/leaderboard'><li>learderboards</li></Link>
                
            </ul>
       
    </nav>
  )
}

export default Navbar




// import React, { useEffect, useState } from 'react';

// export default function Example() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     fetch('https://api.example.com/data') // Replace with your API
//       .then(res => res.json())
//       .then(setData);
//   }, []);

//   if (!data) return <div>Loading...</div>;

//   return (
//     <div>
//       <h1>API Data</h1>
//       <pre>{JSON.stringify(data, null, 2)}</pre>
//     </div>
//   );




  // Example: pages/example.js
// export async function getServerSideProps() {
//   const res = await fetch('https://api.example.com/data');
//   const data = await res.json();
//   return { props: { data } };
// }

// export default function Example({ data }) {
//   return (
//     <div>
//       <h1>API Data</h1>
//       <pre>{JSON.stringify(data, null, 2)}</pre>
//     </div>
//   );
// }
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
      <pre>
        <Link href="/"><span className="text-blue-500">Home</span></Link>  <Link href="/about">        <span className="text-blue-500">About</span></Link>                  <Link href="/contact"><span className="text-blue-500">Contact</span></Link>
      </pre>
    </div>
  )
}

export default Navbar

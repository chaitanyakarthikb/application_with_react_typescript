import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
        <Link to={"/"}>All</Link>
        <Link to={"/completed"}>Completed</Link>
        <Link to={"/pending"}>Pending</Link>
    </nav>
  )
}

export default Navbar

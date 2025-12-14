import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
    const currentLocation = useLocation();
  return (
    <nav className='navbar'>
        <Link className={currentLocation.pathname === '/' ? 'highlight' : undefined} to={"/"}>All</Link>
        <Link className={currentLocation.pathname === '/completed' ? 'highlight' : undefined} to={"/completed"}>Completed</Link>
        <Link className={currentLocation.pathname === '/pending' ? 'highlight' : undefined} to={"/pending"}>Pending</Link>
    </nav>
  )
}

export default Navbar

import './navbar.css'
const Navbar = () => {
  const navButtons:string[] = ['Home','Checkout']
  return (
    <nav>
        <ul>
          {navButtons.map((heading)=>{
            return(<li>{heading}</li>)
          })}
        </ul>
    </nav>
  )
}

export default Navbar
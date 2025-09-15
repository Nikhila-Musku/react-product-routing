import {NavLink} from 'react-router'

function Header() {
  return (
    <div>
        <ul className="nav justify-content-end bg-light py-2">
          <li className="nav-item">
            <NavLink className="nav-link" to="">Home</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="product">CreateProduct</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="products">Products</NavLink>
          </li>
        </ul>
    </div>
  )
}

export default Header
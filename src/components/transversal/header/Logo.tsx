import { Link } from 'react-router-dom'
import logo from '../../../assets/logo.png'

export const Logo = () => {
    return (
        <Link to="/">
            <img className="w-14 xl:w-16" src={logo} alt="logo" />
        </Link>
    )
}

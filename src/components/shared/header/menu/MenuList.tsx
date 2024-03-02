import { FC } from 'react'
import { Link } from 'react-router-dom'
import { createLink } from '../../../../helpers'
import { MenuListProps } from '../../../../types'

export const MenuList: FC<MenuListProps> = ({ name, category, classes }) => {
    return (
        <li className={classes.listItem}>
            <Link to={createLink(`/c/${category}/${name}`)} className={classes.link}>
                <span className={classes.linkText}>{name}</span>
            </Link>
        </li>
    )
}
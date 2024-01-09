import { FC } from 'react'
import { Link } from 'react-router-dom'
import { ListProps } from '../../../types'
import { createLink } from '../../../helpers'

export const MenuList: FC<ListProps> = ({name, classes}) => {
    return (
        <li className={classes.listItem}>
            <Link to={createLink(`/c/camisetas/${name}`)} className={classes.link}>
                <span className={classes.linkText}>{name}</span>
            </Link>
        </li>
    )
}
import { FC } from 'react'
import { ListProps } from '../types'
import { createLink } from '../helpers'

export const MenuList: FC<ListProps> = ({name, classes}) => {
    return (
        <li className={classes.listItem}>
            <a href={`/${createLink(name)}`} className={classes.link}>
                <span className={classes.linkText}>{name}</span>
            </a>
        </li>
    )
}
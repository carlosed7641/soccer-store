import { FC } from 'react'
import { createLink } from '../helpers'
import { ListProps } from '../types'

export const List: FC<ListProps> = ({name, classes}) => {
    return (
        <li className={classes.listItem}>
            <a href={`/${createLink(name)}`} className={classes.link}>
                <span className={classes.linkText}>{name}</span>
            </a>
        </li>
    )
}
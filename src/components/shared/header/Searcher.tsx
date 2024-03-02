import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoCloseOutline } from 'react-icons/io5'
import { BiSearch } from 'react-icons/bi'
import { useQuery, useResize } from '../../../hooks'
import { BREAKPOINTS } from '../../../utils'

export const Searcher = () => {

    const { width } = useResize()
    const query = useQuery()
    const search = query.get('q')

    const [inputValue, setInputValue] = useState(search || '')
    const navigate = useNavigate()

    const sizes = width >= BREAKPOINTS.lg ? 25 : 16

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!inputValue.trim().length) return
        navigate(`/${inputValue}?q=${inputValue}`)
    }

    useEffect(() => setInputValue(search || ''), [search])

    return (
        <form className="w-full" onSubmit={handleSubmit}>
            <label className="bg-[color:var(--bg-color-secondary)] p-2 text-xs rounded-3xl shadow-sm w-full flex items-center lg:text-lg lg:px-5">
                <input
                    className="w-full focus-visible:outline-none"
                    value={inputValue}
                    placeholder="¿Qué estás buscando?"
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <div className="cursor-pointer">
                    {
                        inputValue.trim().length > 0
                            ? <IoCloseOutline onClick={() => setInputValue('')} size={sizes} />
                            : <BiSearch size={sizes} />
                    }
                </div>
            </label>

        </form>
    )
}

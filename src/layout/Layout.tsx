import { Footer, Header } from '../components'

interface Props {
    children: React.ReactNode
}

export const Layout = ({children}: Props) => {
    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    )
}

import { useState } from 'react'
import { CartButton, HamburgerMenu, NavMobileMenu, BackToTopButton, Searcher, Logo, Menu, GeneralOptions } from './'

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-[color:var(--primary-color)] sticky w-full top-0 z-[999]">
      <div className="p-3 lg:p-4 max-w-7xl m-auto">
        <div className="flex justify-between items-center gap-3">
          <Logo />
          <Searcher />
          <div className="flex gap-3 items-center">
            <HamburgerMenu
              isMenuOpen={isMenuOpen}
              setIsMenuOpen={setIsMenuOpen}
            />
            <CartButton />
          </div>
        </div>
        <div className="hidden items-center justify-between xl:flex">
          <Menu />
          <GeneralOptions />
        </div>
      </div>
      <nav className={`bg-[color:var(--bg-color-secondary)] h-full fw-full flex flex-col justify-between ${isMenuOpen ? '' : 'hidden'}`.trim()}>
        <NavMobileMenu />
      </nav>
      <BackToTopButton />
    </header>
  )
}

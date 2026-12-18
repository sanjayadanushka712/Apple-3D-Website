import React from "react"
import { appleImg, bagImg, searchImg } from "../utils"
import Image from "next/image"
import { navLists } from "../constants"

const Navbar = () => {
  return (
    <header className="flex w-full items-center justify-between px-5 py-5 sm:px-10">
      <nav className="screen-max-width flex w-full items-center">
        <Image
          src={appleImg}
          alt="Apple"
          width={14}
          height={18}
          className="h-4.5 w-auto"
        />
        <div className="flex flex-1 justify-center max-sm:hidden">
          {navLists.map((nav) => (
            <div
              key={nav}
              className="cursor-pointer px-5 text-sm text-gray transition-all hover:text-white"
            >
              {nav}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-7 max-sm:flex-1 max-sm:justify-end">
          <Image
            src={searchImg}
            alt="search"
            width={18}
            height={18}
            className="h-4.5 w-auto"
          />
          <Image
            src={bagImg}
            alt="bag"
            width={14}
            height={18}
            className="h-4.5 w-auto"
          />
        </div>
      </nav>
    </header>
  )
}

export default Navbar

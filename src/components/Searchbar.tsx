import { SearchIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Searchbar = () => {
  return (
    <Link href={"/search"}>
          <SearchIcon className='w-7 h-7 hover:text-primary'/>
    </Link>
  )
}

export default Searchbar

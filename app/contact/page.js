import React from 'react'
import Link from 'next/link'

export const metadata = {
  title: "contact page",
  description: "this is the contact page of my next app"
}

function contact() {
  return (
    <div className="box-body">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            this is a contact page
        </h1>
        <Link href="/about">
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            go to the about page
        </button>
        </Link>
    </div>
  )
}

export default contact
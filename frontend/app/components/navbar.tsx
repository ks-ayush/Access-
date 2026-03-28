import React from 'react'

const navbar = () => {
    return (
        <main>
            <nav className="bg-gray-800 text-white p-4">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <div className="text-2xl font-bold">
                       <a href="/">AuthApp Home</a>
                        </div>
                    <div className="space-x-4">
                        <a href="/dashboard" className="hover:text-gray-300">Dashboard</a>
                        <a href="/admin" className="hover:text-gray-300">Admin</a>
                        <a href="/login" className="hover:text-gray-300">Login</a>
                        <a href="/register" className="hover:text-gray-300">Register</a>
                    </div>
                </div>
            </nav>

        </main>
    )
}

export default navbar

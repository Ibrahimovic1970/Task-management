// src/components/layout/Header.jsx
import { useState } from 'react';

export default function Header({ isSidebarOpen, onToggle }) {
    return (
        <header className="bg-white shadow-sm border-b z-10 sticky top-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo & Toggle Button */}
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={onToggle}
                            className="p-2 rounded-md text-gray-600 hover:bg-gray-100 transition"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <h1 className="text-xl font-bold text-primary">TaskFlow</h1>
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-gray-600 hover:text-gray-800 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h4l-4 4v-4zM10 17h4v-4H10v4zm-4 0h4v-4H6v4zm10-8h4v-4h-4v4zm-4 0h4v-4h-4v4zm-4 0h4v-4H6v4zm-2 0V9a2 2 0 012-2h4a2 2 0 012 2v4h-4V9h-4v4H6z" />
                            </svg>
                        </button>
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                            A
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
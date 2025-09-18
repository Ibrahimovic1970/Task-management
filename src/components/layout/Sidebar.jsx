// src/components/layout/Sidebar.jsx
import { useState } from 'react';

export default function Sidebar({ isOpen, onToggle }) {
    return (
        <aside
            className={`${isOpen ? 'w-64' : 'w-0'
                } bg-white border-r border-gray-200 h-screen fixed left-0 top-0 z-20 transition-all duration-300 ease-in-out overflow-hidden`}
        >
            <nav className="mt-10 px-4">
                <ul className="space-y-2">
                    <li>
                        <a href="#" className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition group">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-600 group-hover:text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Dashboard
                        </a>
                    </li>
                    <li>
                        <a href="#" className="flex items-center px-4 py-3 text-primary hover:bg-blue-50 rounded-lg transition group">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-primary group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            Tasks
                        </a>
                    </li>
                    <li>
                        <a href="#" className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition group">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-600 group-hover:text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                            Analytics
                        </a>
                    </li>
                </ul>
            </nav>
        </aside>
    );
}
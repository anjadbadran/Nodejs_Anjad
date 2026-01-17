import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Persons from './views/Persons.jsx';
import Cases from './views/Cases.jsx';
import Links from './views/Links.jsx';
import Home from './views/Home.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <header className="nav">
                <Link to="/">Home</Link>
                <Link to="/persons">Persons</Link>
                <Link to="/cases">Cases</Link>
                <Link to="/links">Links</Link>
            </header>
            <main className="container">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/persons" element={<Persons />} />
                    <Route path="/cases" element={<Cases />} />
                    <Route path="/links" element={<Links />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

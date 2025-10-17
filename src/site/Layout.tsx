import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { profile } from './data';

export default function Layout() {
  return (
    <div>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
        <div className="container h-14 flex items-center justify-between">
          <Link to="/" className="font-serif text-lg">{profile.name}</Link>
          <nav className="hidden md:flex gap-6 text-sm">
            <Link className="hover:underline" to="/research">Research</Link>
            <Link className="hover:underline" to="/work">Work</Link>
            <a className="hover:underline" href="/resume.pdf" target="_blank" rel="noreferrer">CV</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="py-16 text-sm text-neutral-500 container">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}

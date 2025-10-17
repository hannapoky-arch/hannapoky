import React from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data';

export default function Home(){
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl space-y-6">
        <p className="caption">{profile.location} · {profile.email}</p>
        <h1 className="h1">{profile.statement}</h1>
        <ul className="mt-10 space-y-3 font-serif">
          <li className="text-[22px] md:text-[26px]">
            <Link to="/research" className="link">Research</Link>
          </li>
          <li className="text-[22px] md:text-[26px]">
            <Link to="/work" className="link">Work</Link>
          </li>
          <li className="text-[22px] md:text-[26px]">
            <a className="link" href="/resume.pdf" target="_blank" rel="noreferrer">CV</a>
          </li>
        </ul>
      </div>
    </section>
  )
}

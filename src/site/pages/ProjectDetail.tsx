import React from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { projects } from '../data';
import { slugify } from '../slug';

export default function ProjectDetail(){
  const { slug } = useParams();
  const { pathname } = useLocation();
  const kind = pathname.startsWith('/work') ? 'work' : 'research';

  const list = projects.filter(p => p.kind === (kind as 'work'|'research'));
  const item = list.find(p => slugify(p.title) === slug);

  if(!item) return <section className="py-12"><p>Not found.</p></section>;

  return (
    <article className="py-12">
      <nav className="text-sm mb-4">
        <Link to={kind === 'work' ? '/work' : '/research'} className="link">← Back to {kind === 'work' ? 'Work' : 'Research'}</Link>
      </nav>

      <img src={item.images[0]} alt={item.title} className="w-full max-h-[60vh] object-cover rounded" />
      <h1 className="font-serif text-3xl md:text-4xl mt-6">{item.title}</h1>
      <p className="text-neutral-700 mt-2">{item.year}{item.role ? ` · ${item.role}` : ''}</p>
      <p className="prose mt-6">{item.summary}</p>

      {item.images.slice(1).length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 mt-10">
          {item.images.slice(1).map((src, i) => (
            <img key={i} src={src} alt={`${item.title}-${i+2}`} className="w-full object-cover rounded bg-neutral-100"/>
          ))}
        </div>
      )}
    </article>
  );
}

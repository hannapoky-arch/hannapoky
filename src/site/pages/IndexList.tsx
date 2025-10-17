import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data';
import { slugify } from '../slug';

type Kind = 'research' | 'work';

export default function IndexList({ kind }: { kind: Kind }){
  const items = projects.filter(p => p.kind === kind);
  const title = kind === 'research' ? 'Research' : 'Work';

  return (
    <section className="py-12">
      <h1 className="h2 mb-6">{title}</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {items.map(p => (
          <article key={p.title} className="space-y-3">
            <Link to={`/${kind}/${slugify(p.title)}`} className="block">
              <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
                <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-serif text-xl mt-2">{p.title} <span className="text-neutral-500">({p.year})</span></h3>
            </Link>
            <p className="text-neutral-700">{p.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

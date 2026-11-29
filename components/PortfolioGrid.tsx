"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, domainOf, featured, hasShot, projects, shotOf, type Category } from "@/lib/portfolio";

export default function PortfolioGrid({ onlyFeatured = false, showFilters = true }: { onlyFeatured?: boolean; showFilters?: boolean }) {
  const [active, setActive] = useState<Category | "all">("all");
  const list = onlyFeatured ? featured : active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      {showFilters && (
        <div className="filters" aria-label="Filter projects by platform">
          <button className={`filter-btn${active === "all" ? " active" : ""}`} onClick={() => setActive("all")}>
            All Projects ({projects.length})
          </button>
          {categories.map((c) => (
            <button key={c.key} className={`filter-btn${active === c.key ? " active" : ""}`} onClick={() => setActive(c.key)}>
              {c.label} ({projects.filter((p) => p.category === c.key).length})
            </button>
          ))}
        </div>
      )}
      <div className="portfolio-grid">
        {list.map((p, i) => {
          const cat = categories.find((c) => c.key === p.category)!;
          const domain = domainOf(p.url);
          return (
            <article className="project" key={`${active}-${p.url}`} style={{ animationDelay: `${(i % 6) * 70}ms` }}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name}`}>
                <div className="shot">
                  <span className="tag">{cat.label}</span>
                  {hasShot(p.url) ? (
                    <Image src={shotOf(p.url)} alt={`${p.name} website screenshot`} width={800} height={1333} loading={i < 6 ? "eager" : "lazy"} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px" />
                  ) : (
                    <div className={`shot-fallback ${cat.thumb}`}>
                      <strong>{p.name}</strong>
                      <span>{domain}</span>
                    </div>
                  )}
                  <span className="visit">Visit site ↗</span>
                </div>
              </a>
              <div className="project-body">
                <h3>
                  <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
                  <small>{domain}</small>
                </h3>
                <p>{p.summary}</p>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

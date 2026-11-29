"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, domainOf, projects, type Category } from "@/lib/portfolio";

export default function PortfolioGrid({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [active, setActive] = useState<Category | "all">("all");
  const list = (active === "all" ? projects : projects.filter((p) => p.category === active)).slice(0, limit);

  return (
    <>
      {showFilters && (
        <div className="filters" role="tablist" aria-label="Filter projects by platform">
          <button className={`filter-btn${active === "all" ? " active" : ""}`} onClick={() => setActive("all")}>
            All ({projects.length})
          </button>
          {categories.map((c) => (
            <button
              key={c.key}
              className={`filter-btn${active === c.key ? " active" : ""}`}
              onClick={() => setActive(c.key)}
            >
              {c.label} ({projects.filter((p) => p.category === c.key).length})
            </button>
          ))}
        </div>
      )}
      <div className="portfolio-grid">
        {list.map((p) => {
          const cat = categories.find((c) => c.key === p.category)!;
          const domain = domainOf(p.url);
          return (
            <article className="project" key={p.url}>
              <div className={`project-thumb ${cat.thumb}`}>
                <span className="tag">{cat.label}</span>
                <div>
                  <Image
                    className="favicon"
                    src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                    alt={`${p.name} logo`}
                    width={54}
                    height={54}
                  />
                  {p.name}
                </div>
              </div>
              <div className="project-body">
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  Visit {domain} ↗
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

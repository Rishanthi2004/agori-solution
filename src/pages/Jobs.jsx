import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { SlidersHorizontal, X, Search, Briefcase } from "lucide-react";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import SectionTitle from "../components/SectionTitle";
import { jobs } from "../data/jobs";
import "./Jobs.css";

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    title: searchParams.get("title") || "",
    country: searchParams.get("country") || "",
    category: searchParams.get("category") || "",
  });

  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = jobs.filter((job) => {
    const matchTitle = !filters.title || job.title.toLowerCase().includes(filters.title.toLowerCase()) || job.tags.some((t) => t.toLowerCase().includes(filters.title.toLowerCase()));
    const matchCountry = !filters.country || job.country === filters.country;
    const matchCategory = !filters.category || job.category === filters.category;
    return matchTitle && matchCountry && matchCategory;
  });

  const handleSearch = ({ title, country, category }) => {
    setFilters({ title, country, category });
    const params = {};
    if (title) params.title = title;
    if (country) params.country = country;
    if (category) params.category = category;
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({ title: "", country: "", category: "" });
    setSearchParams({});
  };

  const hasActiveFilters = filters.title || filters.country || filters.category;

  const uniqueCategories = [...new Set(jobs.map((j) => j.category))];
  const uniqueCountries = [...new Set(jobs.map((j) => j.country))];

  useEffect(() => {
    document.title = "Browse Jobs | AGori Solutions";
  }, []);

  return (
    <div className="jobs-page">
      {/* Page header */}
      <div className="jobs-page__header">
        <div className="container">
          <h1 className="jobs-page__title">Browse Job Opportunities</h1>
          <p className="jobs-page__subtitle">
            Explore {jobs.length}+ opportunities in Dubai, UAE and Singapore.
          </p>
        </div>
      </div>

      <div className="container jobs-page__body">
        {/* Sidebar */}
        <aside className="jobs-page__sidebar">
          <div className="jobs-sidebar">
            <div className="jobs-sidebar__header">
              <h3>Filter Jobs</h3>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="jobs-sidebar__clear">
                  <X size={13} />
                  Clear
                </button>
              )}
            </div>

            {/* Keyword */}
            <div className="jobs-sidebar__group">
              <label className="jobs-sidebar__label">Keyword</label>
              <div className="jobs-sidebar__input-wrap">
                <Search size={15} className="jobs-sidebar__input-icon" />
                <input
                  type="text"
                  className="jobs-sidebar__input"
                  placeholder="Job title, skill..."
                  value={filters.title}
                  onChange={(e) => {
                    const v = e.target.value;
                    setFilters((f) => ({ ...f, title: v }));
                    const p = { ...Object.fromEntries(searchParams) };
                    if (v) p.title = v; else delete p.title;
                    setSearchParams(p);
                  }}
                />
              </div>
            </div>

            {/* Country */}
            <div className="jobs-sidebar__group">
              <label className="jobs-sidebar__label">Country</label>
              <div className="jobs-sidebar__radio-group">
                <label className="jobs-sidebar__radio">
                  <input type="radio" name="country" value="" checked={!filters.country} onChange={() => { setFilters((f) => ({ ...f, country: "" })); const p = { ...Object.fromEntries(searchParams) }; delete p.country; setSearchParams(p); }} />
                  All Countries
                </label>
                {uniqueCountries.map((c) => (
                  <label key={c} className="jobs-sidebar__radio">
                    <input type="radio" name="country" value={c} checked={filters.country === c} onChange={() => { setFilters((f) => ({ ...f, country: c })); const p = { ...Object.fromEntries(searchParams) }; p.country = c; setSearchParams(p); }} />
                    {c === "UAE" ? "Dubai, UAE" : c}
                  </label>
                ))}
              </div>
            </div>

            {/* Category */}
            <div className="jobs-sidebar__group">
              <label className="jobs-sidebar__label">Category</label>
              <div className="jobs-sidebar__radio-group">
                <label className="jobs-sidebar__radio">
                  <input type="radio" name="category" value="" checked={!filters.category} onChange={() => { setFilters((f) => ({ ...f, category: "" })); const p = { ...Object.fromEntries(searchParams) }; delete p.category; setSearchParams(p); }} />
                  All Categories
                </label>
                {uniqueCategories.map((c) => (
                  <label key={c} className="jobs-sidebar__radio">
                    <input type="radio" name="category" value={c} checked={filters.category === c} onChange={() => { setFilters((f) => ({ ...f, category: c })); const p = { ...Object.fromEntries(searchParams) }; p.category = c; setSearchParams(p); }} />
                    {c}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="jobs-page__main">
          {/* Active filters */}
          {hasActiveFilters && (
            <div className="jobs-page__active-filters">
              {filters.title && (
                <span className="jobs-page__filter-chip">
                  Keyword: {filters.title}
                  <button onClick={() => { setFilters(f => ({ ...f, title: "" })); const p = { ...Object.fromEntries(searchParams) }; delete p.title; setSearchParams(p); }}><X size={12} /></button>
                </span>
              )}
              {filters.country && (
                <span className="jobs-page__filter-chip">
                  Country: {filters.country === "UAE" ? "Dubai, UAE" : filters.country}
                  <button onClick={() => { setFilters(f => ({ ...f, country: "" })); const p = { ...Object.fromEntries(searchParams) }; delete p.country; setSearchParams(p); }}><X size={12} /></button>
                </span>
              )}
              {filters.category && (
                <span className="jobs-page__filter-chip">
                  Category: {filters.category}
                  <button onClick={() => { setFilters(f => ({ ...f, category: "" })); const p = { ...Object.fromEntries(searchParams) }; delete p.category; setSearchParams(p); }}><X size={12} /></button>
                </span>
              )}
            </div>
          )}

          <div className="jobs-page__results-header">
            <p className="jobs-page__count">
              Showing <strong>{filteredJobs.length}</strong> {filteredJobs.length === 1 ? "job" : "jobs"}
            </p>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="jobs-page__empty">
              <Briefcase size={48} />
              <h3>No jobs found</h3>
              <p>Try adjusting your search filters to find more results.</p>
              <button className="btn-primary" onClick={clearFilters}>
                <X size={15} />
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="jobs-page__grid">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

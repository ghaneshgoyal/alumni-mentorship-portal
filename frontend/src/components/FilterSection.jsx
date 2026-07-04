import React from 'react';

export default function FilterSection({ setCompanyFilter, setDomainFilter, setSearchQuery }) {
  return (
    <div className="filter-container">
      <input 
        type="text" 
        placeholder="Search NSUT Alumni by name..." 
        className="search-input"
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <select onChange={(e) => setCompanyFilter(e.target.value)} className="filter-select">
        <option value="">All Companies</option>
        <option value="Google">Google</option>
        <option value="Microsoft">Microsoft</option>
        <option value="Amazon">Amazon</option>
        <option value="Deloitte">Deloitte</option>
      </select>

      <select onChange={(e) => setDomainFilter(e.target.value)} className="filter-select">
        <option value="">All Domains</option>
        <option value="Software Engineering">Software Engineering</option>
        <option value="Data Science">Data Science</option>
        <option value="Product Management">Product Management</option>
      </select>
    </div>
  );
}
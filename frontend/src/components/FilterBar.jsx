import { Search, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { useDebounce } from '../hooks/useUtils';
import { useEffect } from 'react';

const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Created Date' },
  { value: 'updatedAt', label: 'Updated Date' },
  { value: 'dueDate',   label: 'Due Date' },
  { value: 'priority',  label: 'Priority' },
  { value: 'title',     label: 'Title (A-Z)' },
];

const FilterBar = ({ filters, onFilterChange }) => {
  const [searchInput, setSearchInput] = useState(filters.search || '');
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    if (debouncedSearch !== filters.search) {
      onFilterChange({ search: debouncedSearch });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const handleSelect = (e) => {
    onFilterChange({ [e.target.name]: e.target.value });
  };

  const handleOrderToggle = () => {
    onFilterChange({ order: filters.order === 'desc' ? 'asc' : 'desc' });
  };

  return (
    <section className="filter-bar" aria-label="Filter and sort tasks">
      {/* Search */}
      <div className="filter-bar__search">
        <Search size={16} className="filter-bar__search-icon" aria-hidden="true" />
        <input
          id="task-search"
          type="search"
          className="input-search"
          placeholder="Search tasks..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          aria-label="Search tasks by title or description"
        />
      </div>

      <div className="filter-bar__selects">
        {/* Status filter */}
        <select
          id="filter-status"
          name="status"
          className="select-filter"
          value={filters.status}
          onChange={handleSelect}
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        {/* Priority filter */}
        <select
          id="filter-priority"
          name="priority"
          className="select-filter"
          value={filters.priority}
          onChange={handleSelect}
          aria-label="Filter by priority"
        >
          <option value="">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        {/* Sort */}
        <select
          id="filter-sort"
          name="sort"
          className="select-filter"
          value={filters.sort}
          onChange={handleSelect}
          aria-label="Sort tasks by"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Order toggle */}
        <button
          id="filter-order-btn"
          className="btn btn--secondary btn--icon"
          onClick={handleOrderToggle}
          title={`Order: ${filters.order === 'desc' ? 'Newest first' : 'Oldest first'}`}
          aria-label={`Sort order: ${filters.order === 'desc' ? 'Descending' : 'Ascending'}`}
        >
          {filters.order === 'desc' ? '↓' : '↑'}
        </button>
      </div>
    </section>
  );
};

export default FilterBar;

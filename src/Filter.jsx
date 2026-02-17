import React from 'react';

const Filter = ({ filter, onFilterChange, allCount, todayCount, completedCount, upcomingCount }) => {
  return (
    <div className="filter-tabs">
      <button
        className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
        onClick={() => onFilterChange('all')}
      >
        All ({allCount})
      </button>
      <button
        className={`filter-tab ${filter === 'today' ? 'active' : ''}`}
        onClick={() => onFilterChange('today')}
      >
        Today ({todayCount})
      </button>
      <button
        className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
        onClick={() => onFilterChange('completed')}
      >
        Completed ({completedCount})
      </button>
      <button
        className={`filter-tab ${filter === 'upcoming' ? 'active' : ''}`}
        onClick={() => onFilterChange('upcoming')}
      >
        Upcoming ({upcomingCount})
      </button>
    </div>
  );
};

export default Filter;

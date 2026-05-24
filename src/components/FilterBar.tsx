interface Props {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  sortOption: string;
  setSortOption: (value: string) => void;
}

const FilterBar = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  sortOption,
  setSortOption,
}: Props) => {
  return (
    <div className="filter-container">
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="all">All Categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
      </select>
    </div>
  );
};

export default FilterBar;
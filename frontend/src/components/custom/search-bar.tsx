

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Globe, Mic, ChevronDown, GitBranch } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  data?: any;
  className?: string;
  onSearch?: (query: string) => void;
  onClear?: (data?: any) => void;
  onSuggestionClick?: (suggestion: any) => void;
}

const SearchBarComponent: React.FC<SearchBarProps> = ({ 
  data, 
  className,
  onSearch
}) => {
  const searchData = data || {};
  
  const [query, setQuery] = useState('');

  const placeholder = data?.placeholderBasic || '';
  const buttonText = data?.buttonText || '';

  // Event handlers
  const handleSearch = () => {
    console.log('Search triggered:', query);
    if (query.trim()) {
      if (onSearch) {
        onSearch(query);
      }
      alert(`Searching for: "${query}"`);
    } else {
      alert('Please enter a search query');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    console.log('Search query updated:', e.target.value);
  };

  return (
    <div className={cn("w-full max-w-4xl mx-auto p-4", className)}>
      <div className="relative flex items-center bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="flex items-center pl-6 pr-4">
          <Search className="w-6 h-6 text-gray-400 dark:text-gray-500" />
        </div>

        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg h-16 px-0 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
        />

        <div className="pr-4 pl-2">
          <Button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-8 h-12 text-base font-medium rounded-xl"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchBarComponent;
    
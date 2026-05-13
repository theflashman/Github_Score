import { useState } from 'react';
import { Input, Button } from 'antd';
import type { TranslationKeys } from '@/types';

interface Props {
  t: TranslationKeys['search'];
  onSearch: (value: string) => void;
}

export function SearchBar({ t, onSearch }: Props) {
  const [inputValue, setInputValue] = useState('');

  const handleSearch = () => {
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <Input
          size="large"
          placeholder={t.placeholder}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onPressEnter={handleKeyPress}
          className="search-input"
        />
        <div className="search-button-wrapper">
          <Button type="primary" size="large" onClick={handleSearch}>
            {t.button}
          </Button>
        </div>
      </div>
    </div>
  );
}

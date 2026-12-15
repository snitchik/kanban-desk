import { TextField } from '@/components/ui/text-field';
import SearchIcon from '@icons/search.svg?react';
import cl from './search.module.css';
import { useQueryParam } from '@/utils/use-query-param';
import { useDebounceCallback } from '@/utils/debounce';

export function Search () {
  const [searchQuery, setSearchQuery] = useQueryParam('q');
  const debouncedSetSearchQuery = useDebounceCallback(setSearchQuery, 400);

  return (
    <TextField
      type='search'
      label='поиск...'
      placeholder='Разработать план по внедрению нового функционала'
      leftIcon={<SearchIcon />}
      className={cl.search}
      defaultValue={searchQuery}
      onChange={(evt) => { debouncedSetSearchQuery(evt.target.value); }}
    />
  );
}

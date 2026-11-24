import { TextField } from '@/components/ui/text-field';
import SearchIcon from '@icons/search.svg?react';
import cl from './search.module.css';

export function Search() {
  return (
    <TextField
      label='поиск...'
      placeholder='Разработать план по внедрению нового функционала'
      leftIcon={<SearchIcon />}
      className={cl.search}
    />
  );
}

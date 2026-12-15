import { Search } from '../search/search';
import cl from './header.module.css';

export function Header () {
  return (
    <header className={cl.header}>
      <h1 className={cl.title}>Your tasks</h1>
      <Search />
    </header>
  );
}

import { Button } from '@/components/ui/button';
import cl from './add-task.module.css';

export function AddTask () {
  return (<Button className={cl.addTask}>+ Добавить</Button>);
}

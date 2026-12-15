import cl from './board-page.module.css';
import { Header, Kanban } from '@/features/kanban';

import bgFallback from '@/assets/img/bg.jpg';

import bgWebp1280 from '@/assets/img/bg.jpg?as=webp-1280';
import bgWebp1920 from '@/assets/img/bg.jpg?as=webp-1920';
import bgWebpFull from '@/assets/img/bg.jpg?as=webp';

import bgAvif1280 from '@/assets/img/bg.jpg?as=avif-1280';
import bgAvif1920 from '@/assets/img/bg.jpg?as=avif-1920';
import bgAvifFull from '@/assets/img/bg.jpg?as=avif';
import { useTasks } from '@/features/kanban/api/get-tasks';
import { useQueryParam } from '@/utils/use-query-param';
import { type TasksFilters } from '@/features/kanban/types/task.types';
import { dateService } from '@/utils/date';

export function BoardPage () {
  const [searchQuery] = useQueryParam('q');

  const isDateFormat =
    /^\d{2}\.\d{2}\.\d{4}$/.test(searchQuery ?? '') &&
    dateService.isValid(searchQuery, 'date');

  const tasksQueryParams: TasksFilters = isDateFormat
    ? { allDates: dateService.format(dateService.parse(searchQuery.trim()), 'isoDay') }
    : { text: searchQuery };

  const { data: tasks } = useTasks(tasksQueryParams);

  return (
    <div className={cl.boardPage}>
      <picture className={cl.bgWrapper}>
        <source
          srcSet={`${bgAvif1280} 1280w, ${bgAvif1920} 1920w, ${bgAvifFull} 3840w`}
          sizes="100vw"
          type="image/avif"
        />
        <source
          srcSet={`${bgWebp1280} 1280w, ${bgWebp1920} 1920w, ${bgWebpFull} 3840w`}
          sizes="100vw"
          type="image/webp"
        />
        <img
          className={cl.bgImage}
          src={bgFallback}
          alt=""
          aria-hidden="true"
          fetchpriority="high"
        />
      </picture>

      <Header />
      <main>
        <Kanban className={cl.kanban} tasks={tasks ?? []} />
      </main>
    </div>
  );
}

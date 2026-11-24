import cl from './board-page.module.css';
import { Header, Kanban } from '@/features/kanban';

import bgFallback from '@/assets/img/bg.jpg';

import bgWebp1280 from '@/assets/img/bg.jpg?as=webp-1280';
import bgWebp1920 from '@/assets/img/bg.jpg?as=webp-1920';
import bgWebpFull from '@/assets/img/bg.jpg?as=webp';

import bgAvif1280 from '@/assets/img/bg.jpg?as=avif-1280';
import bgAvif1920 from '@/assets/img/bg.jpg?as=avif-1920';
import bgAvifFull from '@/assets/img/bg.jpg?as=avif';

const tasks = [
  {
    "id": 1,
    "type": "done",
    "startDay": 1700000000000,
    "endDay": 1703740800000,
    "text": "Завершить рефакторинг старого кода."
  },
  {
    "id": 2,
    "type": "todo",
    "startDay": 1767206400000,
    "endDay": 1767292800000,
    "text": "Разработать план по внедрению новой функциональности."
  },
  {
    "id": 3,
    "type": "in_progress",
    "startDay": 1767292800000,
    "endDay": 1767379200000,
    "text": "Написать документацию для команды разработчиков."
  },
  {
    "id": 4,
    "type": "review",
    "startDay": 1767379200000,
    "endDay": 1767465600000,
    "text": "Провести код-ревью нового модуля."
  }
];

export function BoardPage() {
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
          fetchPriority="high"
        />
      </picture>

      <Header />
      <main>
        <Kanban className={cl.kanban} tasks={tasks} />
      </main>
    </div>
  );
}

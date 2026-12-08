import { Task, UpdateTask } from '../../types/task.types';
import { ReactNode, useState } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { TaskCard } from '../task-card/task-card';

type KanbanDndProviderProps = {
  onTaskMove: (data: UpdateTask) => void;
  children: ReactNode;
}

export function KanbanDndProvider({ onTaskMove, children }: KanbanDndProviderProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
      }
    }),
  )

  function handleDragStart(event: DragStartEvent) {
    setActiveTask(event.active.data.current as Task);
  }

  function handleDragEnd(event: DragEndEvent) {
    if (event.over) {
      const graggbleTask = event.active.data.current as Task;
      const newStatus = event.over.id as Task['type'];

      if (graggbleTask.type !== newStatus) {
        onTaskMove({
          id: graggbleTask.id,
          type: newStatus,
        });
      }

      setActiveTask(null);
    }
  }

  return (
    <DndContext onDragEnd={handleDragEnd} onDragStart={handleDragStart} sensors={sensors}>
      {children}

      <DragOverlay dropAnimation={null}>
        {activeTask && <TaskCard data={activeTask} isOverlay />}
      </DragOverlay>
    </DndContext>
  );
}

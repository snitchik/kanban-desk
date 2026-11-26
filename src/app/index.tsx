import './styles/global.css';
import './styles/fonts.css';
import { BoardPage } from '@/pages/board/board-page';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BoardPage />
    </QueryClientProvider>
  );
};

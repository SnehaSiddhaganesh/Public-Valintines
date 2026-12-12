import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProposalPage from "./pages/ProposalPage";
import LoveMessagePage from "./pages/LoveMessagePage";
import LoveLetterPage from "./pages/LoveLetterPage";
import PromisesPage from "./pages/PromisesPage";
import MemoriesPage from "./pages/MemoriesPage";
import NotFound from "./pages/NotFound";
import MusicPlayer from "./components/MusicPlayer";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MusicPlayer />
        <Routes>
          <Route path="/" element={<ProposalPage />} />
          <Route path="/love-message" element={<LoveMessagePage />} />
          <Route path="/love-letter" element={<LoveLetterPage />} />
          <Route path="/promises" element={<PromisesPage />} />
          <Route path="/memories" element={<MemoriesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

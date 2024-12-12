import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./App.css";
import UserPages from "./Pages/User_Pages/UserPages";
import Admin_Pages from "./Pages/Admin_Pages/Admin_Pages";

const queryClient = new QueryClient();

function App() {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <Admin_Pages />
      </QueryClientProvider>
    </div>
  );
}

export default App;

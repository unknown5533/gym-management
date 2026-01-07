// src/App.jsx
import React, { Suspense } from "react";
import { BrowserRouter as Router, useRoutes } from "react-router-dom";
import routes from "../src/routes/router";

// Optional: a loading fallback while lazy components load
const Loading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <p className="text-lg font-semibold">Loading...</p>
  </div>
);

function AppRoutes() {
  const element = useRoutes(routes);
  return element;
}

function App() {
  return (
    <Router>
      <Suspense fallback={<Loading />}>
        <AppRoutes />
      </Suspense>
    </Router>
  );
}

export default App;

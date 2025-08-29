// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import LoginPage from "./pages/LoginPage";
// import HomePage from "./pages/HomePage";
// import BranchListPage from "./pages/Branch/BranchListPage";
// import NewBranchPage from "./pages/Branch/NewBranchPage";
// import AgentListPage from "./pages/Agent/AgentListPage";
// import NewAgentPage from "./pages/Agent/NewAgentPage";
// import ClientListPage from "./pages/Client/ClientListpage";
// import NewClientPage from "./pages/Client/NewClientPage";
// import LayoutWrapper from "./layouts/LayoutWrapper";
// import ViewBranchPage from "./pages/Branch/ViewBranchPage";
// import EditBranchPage from "./pages/Branch/EditBranchPage";
// import ViewAgentPage from "./pages/Agent/ViewAgentPage";
// import EditAgentPage from "./pages/Agent/EditAgentPage";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/login" element={<LoginPage />} />

//         {/* Protected routes inside LayoutWrapper */}
//         <Route path="/" element={<LayoutWrapper />}>
//           <Route path="home" element={<HomePage />} />
//           <Route path="branch" element={<BranchListPage />} />
//           <Route path="branch/new" element={<NewBranchPage />} />
//           <Route path="agent" element={<AgentListPage />} />
//           <Route path="agent/new" element={<NewAgentPage />} />
//           <Route path="client" element={<ClientListPage />} />
//           <Route path="client/new" element={<NewClientPage />} />
//           <Route path="/branch/view/:id" element={<ViewBranchPage />} />
//           <Route path="/branch/edit/:id" element={<EditBranchPage />} />
//           <Route path="/agent/view/:id" element={<ViewAgentPage />} />
//           <Route path="/agent/edit/:id" element={<EditAgentPage />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

// export default App;


import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import BranchListPage from "./pages/Branch/BranchListPage";
import NewBranchPage from "./pages/Branch/NewBranchPage";
import AgentListPage from "./pages/Agent/AgentListPage";
import NewAgentPage from "./pages/Agent/NewAgentPage";
import ClientListPage from "./pages/Client/ClientListpage";
import NewClientPage from "./pages/Client/NewClientPage";
import LayoutWrapper from "./layouts/LayoutWrapper";
import ViewBranchPage from "./pages/Branch/ViewBranchPage";
import EditBranchPage from "./pages/Branch/EditBranchPage";
import ViewAgentPage from "./pages/Agent/ViewAgentPage";
import EditAgentPage from "./pages/Agent/EditAgentPage";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected routes inside LayoutWrapper */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <LayoutWrapper />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="/home" />} />
          <Route path="home" element={<HomePage />} />
          <Route path="branch" element={<BranchListPage />} />
          <Route path="branch/new" element={<NewBranchPage />} />
          <Route path="agent" element={<AgentListPage />} />
          <Route path="agent/new" element={<NewAgentPage />} />
          <Route path="client" element={<ClientListPage />} />
          <Route path="client/new" element={<NewClientPage />} />
          <Route path="/branch/view/:id" element={<ViewBranchPage />} />
          <Route path="/branch/edit/:id" element={<EditBranchPage />} />
          <Route path="/agent/view/:id" element={<ViewAgentPage />} />
          <Route path="/agent/edit/:id" element={<EditAgentPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

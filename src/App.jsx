// import {
//   createBrowserRouter,
//   Navigate,
//   RouterProvider,
// } from "react-router-dom";

// // layouts
// import AdminLayout from "./layouts/AdminLayout";
// import PublicLayout from "./layouts/PublicLayout";
// import AuthLayout from "./layouts/AuthLayout";

// // public pages
// import Home from "./pages/public/Home";
// import PostDetail from "./pages/public/PostDetail";
// import Posts from "./pages/public/Posts";
// import PostCard2 from "./pages/public/PostCard2";

// // auth page
// import Login from "./pages/auth/Login";

// // admin pages
// import Dashboardd from "./pages/admin/Dashboardd";
// import CreatePostt from "./pages/admin/CreatePostt";

// // Protected Route
// function ProtectedRoute({ children }) {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     return <Navigate to="/auth" replace />;
//   }

//   return children;
// }

// const routes = createBrowserRouter([
//   // PUBLIC
//   {
//     path: "/",
//     element: <PublicLayout />,
//     children: [
//       {
//         index: true,
//         element: <Home />,
//       },
//       {
//         path: "posts",
//         element: <Posts />,
//       },
//       {
//         path: "postDetail",
//         element: <PostDetail />,
//       },
//       {
//         path: "explore-posts",
//         element: <PostCard2 />,
//       },
//     ],
//   },

//   // AUTH
//   {
//     path: "/auth",
//     element: <AuthLayout />,
//     children: [
//       {
//         index: true,
//         element: <Login />,
//       },
//     ],
//   },

//   // ADMIN
//   {
//     path: "/admin",
//     element: (
//       <ProtectedRoute>
//         <AdminLayout />
//       </ProtectedRoute>
//     ),
//     children: [
//       {
//         index: true,
//         element: <Dashboardd />,
//       },
//       {
//         path: "posts",
//         element: <Posts />,
//       },
//       {
//         path: "create",
//         element: <CreatePostt />,
//       },
//     ],
//   },
// ]);

// function App() {
//   return <RouterProvider router={routes} />;
// }

// export default App;
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

// layouts
import AdminLayout from "./layouts/AdminLayout";
import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";

// public pages
import Home from "./pages/public/Home";
import PostDetail from "./pages/public/PostDetail";
import Posts from "./pages/public/Posts";
import PostCard2 from "./pages/public/PostCard2";

// auth page
import Login from "./pages/auth/Login";

// admin pages
import Dashboardd from "./pages/admin/Dashboardd";
import CreatePostt from "./pages/admin/CreatePostt";

// Protected Route
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}

const routes = createBrowserRouter([
  // PUBLIC
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "posts",
        element: <Posts />,
      },
      {
        path: "postDetail",
        element: <PostDetail />,
      },
      {
        path: "explore-posts",
        element: <PostCard2 />,
      },
    ],
  },

  // AUTH
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },

  // ADMIN
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboardd />,
      },
      {
        path: "posts",
        element: <Posts />,
      },
      {
        path: "create",
        element: <CreatePostt />,
      },
    ],
  },

  // Noma'lum manzillar kelsa Home (/) ga qaytaradi
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;

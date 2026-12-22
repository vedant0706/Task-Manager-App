import React, { Suspense, lazy, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import PrivateRoute from './routes/PrivateRoute';
import UserProvider, { UserContext } from './context/UserContext';
import ThemeProvider from './context/ThemeContext';
import { Toaster } from 'react-hot-toast';

const Login = lazy(() => import('./pages/Auth/Login'));
const SignUp = lazy(() => import('./pages/Auth/SignUp'));
const Dashboard = lazy(() => import('./pages/Admin/Dashboard'));
const ManageTasks = lazy(() => import('./pages/Admin/ManageTasks'));
const CreateTask = lazy(() => import('./pages/Admin/CreateTask'));
const ManageUsers = lazy(() => import('./pages/Admin/ManageUsers'));
const UserDashboard = lazy(() => import('./pages/User/UserDashboard'));
const MyTasks = lazy(() => import('./pages/User/MyTasks'));
const ViewTaskDetails = lazy(() => import('./pages/User/ViewTaskDetails'));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg)' }}>
    <div className="spinner" style={{ width: '32px', height: '32px', borderWidth: '3px', color: 'var(--color-primary)' }} />
  </div>
);

const App = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="page-container">
          <Router>
            <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path='/login' element={<Login />} />
              <Route path='/signUp' element={<SignUp />} />

              {/* Admin Dashboard */}
              <Route element={<PrivateRoute allowedRoles={['admin']} />}>
                <Route path="/admin/dashboard" element={<Dashboard />} />
                <Route path="/admin/tasks" element={<ManageTasks />} />
                <Route path="/admin/create-task" element={<CreateTask />} />
                <Route path="/admin/users" element={<ManageUsers />} />
              </Route>


              {/* User Dashboard */}
              <Route element={<PrivateRoute allowedRoles={['admin']} />}>
                <Route path="/user/dashboard" element={<UserDashboard />} />
                <Route path="/user/tasks" element={<MyTasks />} />
                <Route path="/user/create-task" element={<CreateTask />} />
                <Route path="/user/task-details/:id" element={<ViewTaskDetails />} />
                <Route path="/user/edit-task" element={<CreateTask />} />
              </Route>

              {/* Details Route */}
              <Route path='/' element={<Root />} />
            </Routes>
            </Suspense>
          </Router>
        </div>

        <Toaster
          toastOptions={{
            className: "",
            style: {
              fontSize: '13px',
            },
          }}
        />
      </UserProvider>
    </ThemeProvider>
  )
}

export default App

const Root = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) return <Outlet />

  if (!user) {
    return <Navigate to='/login' />;
  }

  return user.role === 'admin' ? <Navigate to='/admin/dashboard' /> : <Navigate to='/user/dashboard' />;
};
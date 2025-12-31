import { BrowserRouter, Route, Routes } from 'react-router-dom'; // Import BrowserRouter directly
import { lazy, Suspense } from 'react';
import { Provider } from 'react-redux';
import store from './store/store';
import MainLayout from './components/layout/mainlayout';


const Dashboard = lazy(() => import("./pages/dashboard/dashboard"));

const Login = lazy(() => import("./pages/auth/login"));

function App() {
  return (
    <Provider store={store}>
      <div className="">
        <BrowserRouter> {/* Use BrowserRouter here instead of Router */}
          <Suspense fallback={<div className="">Loading...</div>}>
            <Routes>
              <Route path="Dashboard" element={<MainLayout><Dashboard/></MainLayout>} />
   
<Route path="/" element={<Login/>} />


            </Routes>
          </Suspense>
        </BrowserRouter>
      </div>
    </Provider>
  );
}

export default App;
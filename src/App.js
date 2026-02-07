import {BrowserRouter,	Routes,	Route} from 'react-router-dom';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Dashboard from "./components/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import OnboardForm from './components/OnboardForm';

function App() {
  return (  
    <BrowserRouter > 
      <Routes> 
        <Route path='/' element={<LoginForm />}> </Route>  
        <Route path='/login' element={<LoginForm />}> </Route>         
        <Route path='/registration' element={<RegisterForm />}></Route>        
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>}/>
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path='/onboard-form' element={<OnboardForm />}> </Route>  

      </Routes>
    </BrowserRouter>  
  );
}

export default App;

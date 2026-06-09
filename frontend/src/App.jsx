import axios from 'axios';
import { Outlet } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';


const publicAxiosInstance = axios.create({
  baseURL: 'http://localhost:8088/api/',
  withCredentials: true, 
});

function App() {
  return (
   
    <div>
      <Navbar />
      <main className='body'>
        <Outlet context={{
          publicAxiosInstance
        }} />
      </main>
      <Footer />
    </div>
  );
}

export default App;

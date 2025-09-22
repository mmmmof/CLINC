import React from 'react';
import './App.css';
import Home from './pages/home/home';
import{createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from "react-router-dom";
import Contact from './pages/contact us/contact';
import Layout from './pages/layout/layout';
import Blog from './pages/blogs/blog';
import Servises from './pages/Services/servies';



const routes = createBrowserRouter(createRoutesFromElements(
<Route  >
  
  <Route path='/' element={<Home />}  />
  <Route path='/contact'element= { <Contact />} />
  <Route path='/blogs' element= {<Blog />}/>
  <Route path='/Services' element={<Servises />} />
</Route>

))

function App() {
  return (
    
    <>
    
    <RouterProvider router={routes}/>
  
    </>
    
    
  );
}

export default App;

import './App.css'
import { Route, Routes } from 'react-router-dom';
import Page from './containers/Page/Page';
import Toolbar from "./components/Toolbar/Toolbar.tsx";
import Admin from "./containers/Admin/Admin.tsx";
import {ToastContainer} from "react-toastify";

const App = () => {

  return (
      <>
        <header>
          <Toolbar/>
        </header>

        <main>
          <Routes>
            <Route path="/" element={
              <div style={{textAlign: 'center', marginTop: '20px'}}>
                <h1>Welcome</h1>
                <p>Select a page from the menu</p>
              </div>
            }/>

            <Route path="/pages/:pageName" element={<Page/>}/>
            <Route path="/pages/admin" element={<Admin />}/>
            <Route path="*" element={<h1>Not Found!</h1>}/>
          </Routes>
        </main>

          <ToastContainer/>
      </>
  )
};

export default App

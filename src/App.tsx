import './App.css'
import { Route, Routes } from 'react-router-dom';
import Page from './containers/Page/Page';
import Toolbar from "./components/Toolbar/Toolbar.tsx";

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
            <Route path="/pages/admin" element={<h1>Admin Page</h1>}/>
            <Route path="*" element={<h1>Not Found!</h1>}/>
          </Routes>
        </main>

      </>
  )
};

export default App

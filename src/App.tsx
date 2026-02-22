import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button } from './components/ui/button'
import Navbar from './components/shared/Navbar'
import Blogs from './pages/Blogs'

function App() {
  const [count, setCount] = useState(0)
  const [auth, setAuth] = useState();

  return (
    <>
    <Navbar auth={auth}/>
    <div className='p-10'>
      <Blogs/>
    </div>
    {/* <div>
        <Button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </Button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
        <div>
          <a href="https://vitejs.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
    </div> */}
    </>
  )
}

export default App

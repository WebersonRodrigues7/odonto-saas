import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login/login'
import Dashboard from './pages/Dashboard/Dashboard'

function App() {


  return (

    <Routes>
      <Route path='/' element={<Login />}></Route>
      <Route path='/dashboard' element={<Dashboard />}></Route>
    </Routes>

  )
}

export default App

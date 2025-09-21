// import Profile from './components/Profile'
// import ListUser from './components/ListUser'
// import Counter from './components/Counter'
// import RandomNumber from './components/RandomNumber'
// import ChangeState from './components/ChangeState'
// import ChangeTheme from './components/ChangeTheme'
import Register from './components/Register'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from './redux/store/index'
import './App.css'

function App() {
  const user = useSelector((state: RootState) => state.auth.user);

  console.log("Thông tin đăng nhập:", user);
  return (
    <>
      {/* <Profile/> */}
      {/* <ListUser/> */}
      {/* <Counter/> */}
      {/* <RandomNumber/> */}
      {/* <ChangeState/> */}
      {/* <ChangeTheme/> */}
      <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
    </>
  )
}

export default App

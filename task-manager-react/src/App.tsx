// import { useState } from 'react'
import './App.css'
import NavBar from './components/navBar'
import Dashboard from './components/dashboard';
import TaskForm from './components/taskForm';
import TaskList from './components/viewTask';
import Auth from './components/Auth'
import { BrowserRouter,Routes,Route } from "react-router-dom";
import { ThemeProvider, createTheme } from '@mui/material/styles';import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});


function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <ThemeProvider theme={darkTheme}>
      <QueryClientProvider client={queryClient}>
      
     
     <BrowserRouter>
              <NavBar/>
          <Routes>
              <Route path="/" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard/>}></Route>
              <Route path='/taskform' element={<TaskForm/>}></Route>
              <Route path='/tasklist' element={<TaskList/>}></Route>
          </Routes>
          </BrowserRouter>
    </QueryClientProvider>
    </ThemeProvider>
    </>
  )
}

export default App


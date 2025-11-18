import { useState } from 'react';
import {
  TextField,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const navigate=useNavigate()
  // Common fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Register-only fields
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [phone, setPhone] = useState('');
  const [adress, setAdress] = useState('');
  const [role, setRole] = useState('user');

  const handleRegister = async () => {
    try {
      const res = await axios.post('http://localhost:3001/auth/register', {
        name,
        age,
        email,
        phone,
        adress,
        password,
        role,
      });
      alert(res.data.message);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleLogin = async () => {debugger
    try {
      const res = await axios.post('http://localhost:3001/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      alert('Login successful!');
      navigate('/dashboard')
    } catch (err: any) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Auth Page</h2>

      <ToggleButtonGroup
        value={mode}
        exclusive
        onChange={(e, newMode) => newMode && setMode(newMode)}
        sx={{ marginBottom: 2 }}
      >
        <ToggleButton value="login">Login</ToggleButton>
        <ToggleButton value="register">Register</ToggleButton>
      </ToggleButtonGroup>

      {mode === 'register' && (
        <>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Address"
            value={adress}
            onChange={(e) => setAdress(e.target.value)}
            fullWidth
            margin="normal"
          />

          <FormControl fullWidth margin="normal">
            <InputLabel id="role-label">Role</InputLabel>
            <Select
              labelId="role-label"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </Select>
          </FormControl>
        </>
      )}

      <TextField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        margin="normal"
      />

      {mode === 'register' ? (
        <Button variant="contained" color="primary" onClick={handleRegister}>
          Register
        </Button>
      ) : (
        <Button variant="contained" color="primary" onClick={handleLogin}>
          Login
        </Button>
      )}
    </div>
  );
}

export default AuthPage;




// import { useState } from 'react';
// import { TextField, Button } from '@mui/material';
// import axios from 'axios';

// function AuthPage() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const handleRegister = async () => {
//     try {
//       const res = await axios.post('http://localhost:3001/register', { username, password });
//       alert(res.data.message);
//     } catch (err) {
//       alert(err.response?.data?.message || 'Registration failed');
//     }
//   };

//   const handleLogin = async () => {
//     try {
//       const res = await axios.post('http://localhost:3001/login', { username, password });
//       localStorage.setItem('token', res.data.token);
//       alert('Login successful!');
//     } catch (err) {
//       alert(err.response?.data?.message || 'Login failed');
//     }
//   };

//   return (
//     <div>
//       <h2>Auth Page</h2>
//       <TextField
//         label="Username"
//         value={username}
//         onChange={(e) => setUsername(e.target.value)}
//       />
//       <br />
//       <TextField
//         label="Password"
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <br />
//       <Button onClick={handleRegister}>Register</Button>
//       <Button onClick={handleLogin}>Login</Button>
//     </div>
//   );
// }

// export default AuthPage;

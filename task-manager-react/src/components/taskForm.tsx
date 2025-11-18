import { useState } from 'react';
import { Button, TextField } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

function TaskForm() {
  const [taskName, setTaskName] = useState('');

  // API call
  const addTaskApi = async (taskName: string) => {
    const res = await axios.post('http://localhost:3001/tasks/addTask', {
      taskname: taskName,
      taskstatus:"pending",
    });
    return res.data;
  };

  const mutation = useMutation({
    mutationFn: addTaskApi,
    onSuccess: (data) => {
      console.log('Task added successfully:', data);
      setTaskName(''); 
    },
    onError: (error) => {
      console.error('Error adding task:', error);
    },
  });

  const handleAdd = () => {
    if (taskName.trim()) {
      mutation.mutate(taskName);
    }
  };

  return (
    <>
      <h3>The TaskForm</h3>
      <TextField
        id="my-input"
        label="Task Name"
        variant="outlined"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <Button onClick={handleAdd} disabled={mutation.isLoading}>
        {mutation.isLoading ? 'Adding...' : 'ADD'}
      </Button>
    </>
  );
}

export default TaskForm;


// import { useState } from 'react';
// import { Button, TextField } from '@mui/material';
// import { useMutation } from '@tanstack/react-query';
// import axios from 'axios';



// function TaskForm() {
//   const [taskName, setTaskName] = useState('');

//   const addTaskApi = async (taskName) => {
//   const res = await axios.post('http://localhost:3000/', {
//   });
// };

//   const mutation = useMutation({
//     mutationFn: addTaskApi,
//     onSuccess: (data) => {
//       console.log('Task added successfully:', data);
//       setTaskName(''); 
//     },
//     onError: (error) => {
//       console.error('Error adding task:', error);
//     },
//   });

//   const handleAdd = () => {
//     if (taskName.trim()) {
//       mutation.mutate(taskName);
//     }
//   };

//   return (
//     <>
//       <h3>The TaskForm</h3>
//       <TextField
//         id="my-input"
//         label="Task Name"
//         variant="outlined"
//         value={taskName}
//         onChange={(e) => setTaskName(e.target.value)}
//       />
//       <Button onClick={handleAdd}>
//         {mutation.isLoading ? 'Adding...' : 'ADD'}
//       </Button>
//     </>
//   );
// }

// export default TaskForm;


// import { FormControl,InputLabel,Input,FormHelperText } from '@mui/material';

// function TaskForm() {
//   // const [count, setCount] = useState(0)

//   return (
//     <>
    
//     <h3>The TaskForm</h3>
//     <FormControl>
//   <InputLabel htmlFor="my-input">Email address</InputLabel>
//   <Input id="my-input" aria-describedby="my-helper-text" />
//   <FormHelperText id="my-helper-text">We'll never share your email.</FormHelperText>
// </FormControl>
//     </>
//   )
// }

// export default TaskForm

// import { Button, TextField } from '@mui/material';

// function TaskForm() {
//     const []
//     const handleAdd=()=>{
//         console.log("Button CLicked")
//     }
//   return (
//     <>
//       <h3>The TaskForm</h3>
//       <TextField
//         id="my-input"
//         label="Task Name"
//         variant="outlined"
//         // helperText="We'll never share your email."
//         // fullWidth
//       />
//       <Button onClick={handleAdd}> ADD</Button>
//     </>
//   );
// }

// export default TaskForm

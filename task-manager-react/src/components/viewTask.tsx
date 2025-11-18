
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from '@mui/material';



function TaskList() {

  // const fetchTasks = async () => {
  //   const res = await axios.get('http://localhost:3001/tasks/getTasks');
  //   return res.data; 
  // };
  const fetchTasks = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get("http://localhost:3001/tasks/getTasks", {
    headers: { Authorization: `Bearer ${token}` },
    // params: { status: "done" } 
  });
  return res.data;
};
  const { data, isLoading, isError } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  if (isLoading) return <CircularProgress />;
  if (isError) return <p>Error loading tasks</p>;

  return (
    <>
      <h3>Task List</h3>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {/* <TableCell>ID</TableCell> */}
              <TableCell>Task Name</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((task) => (
              <TableRow key={task.id}>
                {/* <TableCell>{task.id}</TableCell> */}
                <TableCell>{task.taskname}</TableCell>
                <TableCell>{task.status? task.status:null}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

export default TaskList;

import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import axios from "axios";
import { useEffect, useState } from 'react';
const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'date',
    headerName: 'date',
    width: 150,
    editable: true,
  },
  {
    field: 'reqNo',
    headerName: 'reqNo',
    width: 150,
    editable: true,
  },
  {
    field: 'country',
    headerName: 'country',
    width: 150,
    editable: true,
  },
   {
    field: 'buyerreamark',
    headerName: 'buyerreamark',
    width: 150,
    editable: true,
  },
  
  {
    field: 'department',
    headerName: 'department',
    type: 'number',
    width: 110,
    editable: true,
  },
  {
    field: 'VesselName',
    headerName: 'VesselName',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
   
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 14 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 31 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 31 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 11 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];


export default function Myrequest () {
  const[orders,setorders]=useState([]);

// it is used to view the order
  function getMyorder(){
  axios.get("http://localhost:7000/my-request")
  .then((res)=>{
console.log(res.data);
setorders(res.data);
  })
  .catch()
}

// it is used for whene the load the page and diffrent action
  useEffect(()=>{
    getMyorder();
  },[])

  return (
    <Box sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={orders.map((ele,i)=>({
          ...ele,id:i+1
        }))}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }} 
        pageSizeOptions={[5]}
        checkboxSelection
        disableRowSelectionOnClick
      />
    </Box>
  );
}

// import React, { useState } from 'react'
// import{Table,Button,Form}from "react-bootstrap"
// import { useLocation } from 'react-router-dom';

// function View3() {
//       const location=useLocation();
//       const[users,setUsers]=useState(location.state.users);
//       const[selectedId,setSelectedId]=useState(-1);
//       const[selectedUser,setSelectedUser]=useState({
//       studentName:"",
//       studentAge:"",
//       studentPlace:""
//     });

    
    

//   return (
//     <div className='text-center'>
//        <h1>View Users</h1>
//        <Table striped bordered hover className='text-center'>
//          <thead>
//                 <tr>
//                     <th>Id</th>
//                     <th>Student Name</th>
//                     <th>Student Age</th>
//                     <th>Student Place</th>
//                     <th colSpan={2}>Actions</th>
//                 </tr>
//                 </thead> 
//                 <tbody>
//                   {users.map((user,index)=>{
//                     return(
//                       <tr key={index}>
//                         <td>{index+1}</td>
//                         <td>{
//                           selectedId===index?
//                           <Form.Control 
//                           type="text" 
//                           onChange={handleChange}
//                           name='studentName'
//                           value={selectedUser.studentName || ""}
//                           placeholder="Enter Your Name" />
//                           :
//                           user.studentName
//                           }</td>
//                         <td>{
//                           selectedId===index?
//                           <Form.Control 
//                           type="number" 
//                           onChange={handleChange}
//                           name='studentAge'
//                           value={selectedUser.studentAge || ""}
//                           placeholder="Enter Your Age" /> 
//                           :
//                           user.studentAge
//                           }</td>
//                         <td>{
//                           selectedId===index?
//                           <Form.Control 
//                           type="text"
//                           onChange={handleChange} 
//                           name='studentPlace'
//                           value={selectedUser.studentPlace || ""}
//                           placeholder="Enter Your Place" />
//                           :
//                           user.studentPlace
                      
//                       }</td>
//                         <td>
//                           {
//                             selectedId===index?
//                             <Button variant='success' onClick={handleSave}>Save</Button>
//                             :
//                             <Button onClick={()=>handleSelect(index)}>Update</Button>
//                           }
//                         </td>
//                         <td>
//                         {
//                             selectedId===index?
//                             <Button variant='warning' onClick={handleCancel}>Cancel</Button>
//                             :<Button variant='danger' onClick={()=>handleDelete(index)}>Delete</Button>
//                           }
//                         </td>
//                       </tr>
//                     )
//                   })}                    
//                 </tbody>
                
//        </Table>
//     </div>
//   )
// }
// export default View3
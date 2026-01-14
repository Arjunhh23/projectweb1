import Register from "./Component/Register";
import View from "./Component/View";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import View2 from "./Component/View2"
// import View2 from "./Component/view2";
// import View3 from "./Component/View3";
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <>
    {/* <Register/> */}
    {/* <View/> */}
    {/* <View2/> */}
  
  <BrowserRouter>
      <Routes>
        {/* Defining the routes for your components */}
        <Route path="/register" element={<Register />} />
        <Route path="/view" element={<View/>}/>
       
        {/* Optional: Add a default route or home route */}
        <Route path="/" element={<Register />} /> 
      </Routes>
    </BrowserRouter>
    
    </>
  )

}

export default App;
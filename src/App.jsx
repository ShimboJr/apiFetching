import React from 'react';
import {Route, Routes} from "react-router-dom";
import Fetch from "./pages/Fetch.jsx";
import Form from "./pages/Form.jsx";

const App = () => {

  return (
      <>

          <Routes>
              <Route index element={<Fetch />} />
              <Route path="/form" element={<Form />} />
          </Routes>

      </>
  )
}

export default App
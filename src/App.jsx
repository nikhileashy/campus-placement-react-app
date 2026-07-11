import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ViewStudents from "./components/ViewStudents";
import AddRegistration from "./components/AddStudent";
import DeleteReg from "./components/DeleteReg";
import SearchReg from "./components/SearchReg";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<ViewStudents />} />
          <Route path="add" element={<AddRegistration />} />
          <Route path="search" element={<SearchReg />} />
          <Route path="delete" element={<DeleteReg />} />
          <Route path="view" element={<ViewStudents />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

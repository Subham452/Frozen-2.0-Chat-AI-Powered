// import React, { useContext } from 'react'
// import Speech from './Speech'
// import myContext from './context/myState';

// const App = () => {
//   const context = useContext(myContext);

//   const {
//     val,
//     setVal
//   } = context;
//   return (
//     <div>
//       {val}
//       {/* <Speech /> */}
//     </div>
//   )
// }

// export default App


import React, { useContext } from 'react'
import Speech from './components/Speech';
// import API from "../src/config/api";
import {Routes, Route} from 'react-router-dom';
import Chat from './components/Chat';
import Home from './components/Home';

const App = () => {
  return (
    <div>
      <Routes>
        {/* <Route path='/' element={<Home />} /> */}
        <Route path='/ask' element={<Speech />} />
        <Route path='/' element={<Chat />} />
      </Routes>
      {/* <API /> */}
    </div>
  )
}

export default App


import { createContext } from 'react';
import React, { useState } from 'react';
import { nanoid } from 'nanoid';

export const contextApi = createContext(null);

const Wrapper = (props) => {

    const [todo, setTodo] = useState([{
    title: "Kya hal chal",
    id: nanoid(),
    iscompleted: true,
    }]);

  return <contextApi.Provider value={[todo, setTodo]}>
    {props.children}
  </contextApi.Provider>
};

export default Wrapper

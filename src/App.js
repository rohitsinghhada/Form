import { useState } from 'react';
import axios from 'axios';
import Button from 'react-bootstrap/Button';

function App() {
   const[ Inputvalue ,setInputvalue]= useState("");
   const[ response ,setResponse]= useState({});

  function handleChange(event){
    console.log(event,"<<<<<<<<<<======");
    
    setInputvalue(event.target.value)
  }

   function handleClick() {
     axios.get(`https://api.github.com/users/${Inputvalue}`).then((response) => {
        console.log(response ,"<<>>>>>>>>>>>>>>>====");
      
      setResponse(()=>response.data);
    });
  }
  return (
    <>
    <p>{Inputvalue}</p>
    
    <div>
      <input type='text' value={Inputvalue} onChange={handleChange} placeholder='Enter Your Username'/> <br/><br/>

      <Button variant="success" onClick={handleClick}>Search</Button>
<br/><br/>
      {response.avatar_url && (
        <img src={response.avatar_url} />)}

    </div>

    </>
  );
}

export default App;

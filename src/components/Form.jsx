import { useState } from "react"; 
import "./form.css"

const Form = () => {

  const [age, setAge] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sub, setSub] = useState(false);

  return (
    <div>

      <div>
        <h2>USER FORM</h2>
        
        <form>

          <label>Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
          />

          <br/>

          <label>Email</label>
          <input
            type="email"
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
          />

          <br/>

          <label>Age</label>
          <input 
            type="number"
            value={age} 
            onChange={(e) => setAge(e.target.value)}
          />

          <br/>

          <label>Subscribed?</label><br/>

          {/* YES */}
          <input 
            type="radio" 
            name="sub"
            checked={sub === true}
            onChange={() => setSub(true)}
          />
          <label>Yes</label>

          {/* NO */}
          <input 
            type="radio" 
            name="sub"
            checked={sub === false}
            onChange={() => setSub(false)}
          />
          <label>No</label>

        </form>
      </div>

      <div>
        <p>Name: {name}</p>
        <p>Email: {email}</p>
        <p>Age: {age}</p>
        <p>Sub: {sub ? "YES" : "NO"}</p>
      </div>
    </div>
  )
}

export default Form;
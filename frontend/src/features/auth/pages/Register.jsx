import axios from "axios";
import { useState } from "react";
import { Link } from "react-router";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    try {
      e.preventDefault();

      const { data } = await axios.post(
        `http://localhost:3000/api/auth/register`,
        { fullName, email, password },
      );
    } catch (error) {}
  };

  return (
    <>
      <div>
        <h2>Sign Up</h2>
        <form onSubmit={submitHandler}>
          <div>
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className=""
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div>
            <button type="submit">Sign Up</button>
          </div>
        </form>
        <div>
          <p>
            Already have an account ? <Link to={"/"}>Login</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;

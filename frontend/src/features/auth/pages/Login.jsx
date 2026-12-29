import axios from "axios";
import { useState } from "react";
import { Link } from "react-router";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    try {
      e.preventDefault();

      const { data } = await axios.post(
        `http://localhost:3000/api/auth/login`,
        { email, password },
      );

      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div>
        <h2>Login</h2>
        <form onSubmit={submitHandler}>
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
            <button type="submit">Login</button>
          </div>
        </form>

        <div>
          <p>
            Don't have an account ? <Link to={"/register"}>Register</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;

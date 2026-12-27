import axios from "axios";
import { useState } from "react";
import toast from "react-toastify";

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
    } catch (error) {
        
    }
  };
  return <div></div>;
};

export default Register;

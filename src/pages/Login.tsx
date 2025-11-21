import type { RootState } from "../redux/store";
import { useSelector, useDispatch } from "react-redux";
import { setNameState, setCargoState } from "../redux/slices/authSlices";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [inputValue, setInputValue] = useState("");
  const [inputCargo, setInputCargo] = useState("")
  const name = useSelector((state: RootState) => state.auth.name);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleName = () => {
    dispatch(setNameState(inputValue));
    dispatch(setCargoState(inputCargo));
    navigate("/store");

  };

  return (
    <>
     <h2>Bienvenido a tu login {name}</h2>
      <input
        type="text"
        value={inputValue}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setInputValue(e.target.value)
        }
      />
      <input 
        type="text" 
        placeholder="Ingrese su cargo"
        value={inputCargo}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setInputCargo(e.target.value)
        }
        />
        <button onClick={handleName}>Guardar</button>

    </>
  );
};

export default Login;

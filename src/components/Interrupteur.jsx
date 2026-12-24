import { useDispatch, useSelector } from "react-redux";
import { toggle } from "../store/switchSlice";
import ampouleOff from "../assets/ampoule-off.png";
import ampouleOn from "../assets/ampoule-on.png";

export function Interrupteur() {
  const isOn = useSelector((state) => state.switch.isOn);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>État : {isOn ? "ON" : "OFF"}</h2>
      <img
        src={isOn ? ampouleOn : ampouleOff}
        alt={isOn ? "Ampoule allumée" : "Ampoule éteinte"}
        width="150"
      />
      <br />
      <button onClick={() => dispatch(toggle())}>Changer l'état</button>
    </div>
  );
}

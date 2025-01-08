import { useNavigate } from "react-router-dom";

const useHandleBack = () => {
  const navigate = useNavigate();

  return () => {
    navigate("/Studiengangsverwaltung");
  };
};

export default useHandleBack;

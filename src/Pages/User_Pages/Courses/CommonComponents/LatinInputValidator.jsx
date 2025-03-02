import { useEffect } from "react";
import { applyGlobalLatinValidation } from "../../../../Utility/LatinInputValidator";

const LatinInputValidator = () => {
  useEffect(() => {
    // Apply the global validation when the component mounts
    applyGlobalLatinValidation();
  }, []);

  // This component doesn't render anything
  return null;
};

export default LatinInputValidator;

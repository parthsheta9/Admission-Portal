import { useEffect, useState } from "react";
import { disableAllInputs } from "../../../../Utility/GlobalInputDisabler";

const InputDisabler = ({ isDisabled = true }) => {
  const [controller, setController] = useState(null);

  useEffect(() => {
    // Only apply the disabler if isDisabled is true
    if (isDisabled) {
      const disablerController = disableAllInputs();
      setController(disablerController);

      // Clean up function
      return () => {
        if (disablerController && disablerController.enableAllInputs) {
          disablerController.enableAllInputs();
        }
      };
    }
  }, [isDisabled]);

  // This component doesn't render anything
  return null;
};

export default InputDisabler;

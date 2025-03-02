export const disableAllInputs = () => {
  // Function to disable an input element
  const disableElement = (element) => {
    // Set disabled attribute
    element.disabled = true;

    // Add styling to indicate disabled state
    element.style.backgroundColor = "#f0f0f0";
    element.style.cursor = "not-allowed";

    // For textareas and contenteditable elements
    element.setAttribute("readonly", "true");
  };

  // Immediately disable all existing input elements
  const disableAllExistingInputs = () => {
    // Target all input types, textareas, and contenteditable elements
    const inputs = document.querySelectorAll(
      'input:not([type="hidden"]), textarea, [contenteditable="true"]'
    );

    inputs.forEach((input) => {
      disableElement(input);
    });

    // Also disable select elements
    const selects = document.querySelectorAll("select");
    selects.forEach((select) => {
      disableElement(select);
    });
  };

  // Disable elements as soon as function is called
  disableAllExistingInputs();

  // Set up a MutationObserver to catch dynamically added input elements
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      // Check if nodes were added
      if (mutation.addedNodes.length) {
        mutation.addedNodes.forEach((node) => {
          // Check if the node is an element
          if (node.nodeType === Node.ELEMENT_NODE) {
            // If it's an input, textarea, or select, disable it
            if (
              node.tagName === "INPUT" ||
              node.tagName === "TEXTAREA" ||
              node.tagName === "SELECT" ||
              node.getAttribute("contenteditable") === "true"
            ) {
              disableElement(node);
            }

            // Also check for inputs within this newly added node
            const childInputs = node.querySelectorAll(
              'input:not([type="hidden"]), textarea, select, [contenteditable="true"]'
            );
            childInputs.forEach((input) => {
              disableElement(input);
            });
          }
        });
      }
    });
  });

  // Start observing the document with the configured parameters
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  // Return a function to re-enable inputs if needed later
  return {
    enableAllInputs: () => {
      // Disconnect the observer
      observer.disconnect();

      // Re-enable all inputs
      const disabledElements = document.querySelectorAll(
        "input:disabled, textarea:disabled, select:disabled, [contenteditable][readonly]"
      );
      disabledElements.forEach((element) => {
        element.disabled = false;
        element.style.backgroundColor = "";
        element.style.cursor = "";
        element.removeAttribute("readonly");
      });
    },
  };
};

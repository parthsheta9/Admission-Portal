export const disableAllInputs = () => {
  // Function to disable an input element
  const disableElement = (element) => {
    // Falls das Element ein "disabled"-Property unterstützt, nutze es
    if ("disabled" in element) {
      element.disabled = true;
    } else {
      // Fallback für nicht-disablebare Elemente (z. B. <a>)
      element.setAttribute("aria-disabled", "true");
      element.style.pointerEvents = "none";
    }

    // Visuelles Feedback
    element.style.backgroundColor = "#f0f0f0";
    element.style.cursor = "not-allowed";

    // Nur für Textareas & contenteditable
    if (
      element.tagName === "TEXTAREA" ||
      element.getAttribute("contenteditable") === "true"
    ) {
      element.setAttribute("readonly", "true");
    }
  };

  // Alle relevanten Eingabefelder deaktivieren
  const disableAllExistingInputs = () => {
    const inputs = document.querySelectorAll(
      'input:not([type="hidden"]), textarea, [contenteditable="true"], select, .input-group'
    );
    inputs.forEach(disableElement);

    // NEU: Buttons mit den gewünschten Klassen deaktivieren
    const buttons = document.querySelectorAll(".continue-btn, .delete-btn");
    buttons.forEach(disableElement);
  };

  // Sofort loslegen
  disableAllExistingInputs();

  // Set up a MutationObserver to catch dynamically added input elements
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      // Check if nodes were added
      if (mutation.addedNodes.length) {
        mutation.addedNodes.forEach((node) => {
          // Check if the node is an element
          if (node.nodeType === Node.ELEMENT_NODE) {
            // Direkt das Node prüfen
            if (
              node.tagName === "INPUT" ||
              node.tagName === "TEXTAREA" ||
              node.tagName === "SELECT" ||
              node.getAttribute("contenteditable") === "true" ||
              node.classList?.contains("continue-btn") ||
              node.classList?.contains("delete-btn") ||
              node.classList?.contains("input-group")
            ) {
              disableElement(node);
            }

            // Und ggf. alle passenden Kindelemente
            const childMatches = node.querySelectorAll(
              'input:not([type="hidden"]), textarea, select, [contenteditable="true"], .continue-btn, .delete-btn, .input-group'
            );
            childMatches.forEach(disableElement);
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
        'input:disabled, textarea:disabled, select:disabled, button:disabled, [contenteditable][readonly], .continue-btn[aria-disabled="true"], .delete-btn[aria-disabled="true"], .input-group[aria-disabled="true"]'
      );
       disabledElements.forEach((element) => {
        // disabled/aria-disabled zurücksetzen
        if ("disabled" in element) {
          element.disabled = false;
        } else {
          element.removeAttribute("aria-disabled");
          element.style.pointerEvents = "";
        }

        // Styles zurücksetzen
        element.style.backgroundColor = "";
        element.style.cursor = "";

        // readonly-Markierung entfernen
        element.removeAttribute("readonly");
      });
    },
  };
};

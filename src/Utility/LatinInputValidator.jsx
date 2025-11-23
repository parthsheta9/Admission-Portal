export const applyGlobalLatinValidation = () => {
  // Function to validate if a character is Latin
  const isLatinChar = (char) => {
    // This regex allows Latin alphabets (a-z, A-Z), spaces, numbers, and common punctuation
    const latinRegex = /^[\p{Script=Latin}äöüß0-9 .,'\-()@_+]*$/u;

    return latinRegex.test(char);
  };

  // Function to prevent non-Latin input
  const preventNonLatinInput = (event) => {
    // Skip for special keys (backspace, delete, arrows, etc.)
    if (
      event.key === "Backspace" ||
      event.key === "Delete" ||
      event.key === "ArrowLeft" ||
      event.key === "ArrowRight" ||
      event.key === "Tab" ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey
    ) {
      return true;
    }

    // Prevent default for non-Latin characters
    if (!isLatinChar(event.key)) {
      event.preventDefault();
      return false;
    }

    return true;
  };

  // Add global event listener for keydown on all inputs
  document.addEventListener("keydown", (event) => {
    // Only apply to text inputs and textareas
    if (
      (event.target.tagName === "INPUT" &&
        (event.target.type === "text" ||
          event.target.type === "search" ||
          event.target.type === "email" ||
          event.target.type === "")) ||
      event.target.tagName === "TEXTAREA"
    ) {
      // Skip for number inputs
      if (event.target.type === "number") {
        return;
      }

      // Apply validation
      preventNonLatinInput(event);
    }
  });

  // For paste events
  document.addEventListener("paste", (event) => {
    if (
      (event.target.tagName === "INPUT" &&
        (event.target.type === "text" ||
          event.target.type === "search" ||
          event.target.type === "email" ||
          event.target.type === "")) ||
      event.target.tagName === "TEXTAREA"
    ) {
      // Skip for number inputs
      if (event.target.type === "number") {
        return;
      }

      // Get pasted content
      const clipboardData = event.clipboardData || window.clipboardData;
      const pastedText = clipboardData.getData("text");

      // Check if all characters are Latin
      const isValid = [...pastedText].every(isLatinChar);

      if (!isValid) {
        event.preventDefault();
      }
    }
  });
};

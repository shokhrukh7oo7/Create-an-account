const usePasswordStrength = (password) => {
  const checks = {
    hasMinLength: password.length >= 12,
    hasUppercase: /A-Z/.test(password),
    hasLowercase: /a-z/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialChar: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  let strength = "empty";

  if (password.length > 0) {
    if (score <= 2) {
      strength = "weak";
    } else if (score <= 3) {
      strength = "strong";
    }
  }

  return {
    checks,
    score,
    strength,
    percentage: (score / 3) * 100,
  };
};

export default usePasswordStrength;

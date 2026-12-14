export const passwordPattern = {
    hasUppercase: {
      test: /[A-Z]/,
      message: "Password must contain at least one uppercase letter",
    },
    hasLowercase: {
      test: /[a-z]/,
      message: "Password must contain at least one lowercase letter",
    },
    hasNumber: {
      test: /[0-9]/,
      message: "Password must contain at least one number",
    },
    hasSpecialChar: {
      test: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.\/?]/,
      message: "Password must contain at least one special character",
    },
  };
  
  export const usernamePattern = {
    minLength: {
      test: /^.{3,20}$/,
      message: "Username must be between 3 and 20 characters long",
    },
  };
  
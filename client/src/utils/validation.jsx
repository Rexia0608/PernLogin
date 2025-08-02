const validation = async (isValid) => {
  let notValid = {};

  if (Object.keys(isValid).length === 3) {
    if (!isValid.name.trim()) {
      notValid.name = "Name is required";
    } else if (/[!@#$%^&*(),.?":{}|<>]/.test(isValid.name)) {
      notValid.name = "Name must not contain special characters";
    } else if (/\d/.test(isValid.name)) {
      notValid.name = "Name must not contain numbers";
    } else if (isValid.name.length < 2) {
      notValid.name = "Name must contain at least 2 characters";
    }
  }

  if (!isValid.email.trim()) {
    notValid.email = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(isValid.email)) {
    notValid.email = "Email is not valid";
  }

  if (!isValid.password.trim()) {
    notValid.password = "Password is required";
  } else if (isValid.password.length < 8) {
    notValid.password = "Password must be at least 8 characters long";
  } else if (
    !/[!@#$%^&*(),.?":{}|<>]/.test(isValid.password) ||
    !/\d/.test(isValid.password)
  ) {
    notValid.password = "Password must contain special symbols and numbers";
  }

  return { notValid };
};

export default validation;

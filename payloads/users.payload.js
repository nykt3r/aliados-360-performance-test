export const loginUserPayload = {
  validCredentials: {
    email: "admin@example.com",
    password: "securepassword",
  },
};

export const getUserByEmailPayload = {
  existingUser: {
    email: "admin@example.com",
  },
  nonExistingUser: {
    email: "doesnt@exists.com",
  },
};

export function buildRegisterUserPayload() {
  const timestamp = Date.now();

  return {
    name: "Testing Manager",
    email: `manager${Math.floor(Math.random() * 99)}-${timestamp}@mail.com`,
    password: "Testingpassword0",
    role: "MANAGER",
  };
}

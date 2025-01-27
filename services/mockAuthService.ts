// Mock user database
const mockUsers = [
  {
    id: '1',
    email: 'john@example.com',
    password: 'password123',
    name: 'John Doe',
    phone: '+1234567890',
  },
  {
    id: '2',
    email: 'jane@example.com',
    password: 'password123',
    name: 'Jane Smith',
    phone: '+1987654321',
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockLogin = async (email: string, password: string) => {
  // Simulate API delay
  await delay(1000);

  // Find user
  const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user || user.password !== password) {
    throw new Error('Invalid email or password');
  }

  // Create response without password
  const { password: _, ...userWithoutPassword } = user;
  
  return {
    user: userWithoutPassword,
    token: `mock-token-${user.id}-${Date.now()}`,
  };
};

export const mockRegister = async (userData: {
  email: string;
  password: string;
  name: string;
  phone: string;
}) => {
  // Simulate API delay
  await delay(1500);

  // Check if email already exists
  if (mockUsers.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
    throw new Error('Email already registered');
  }

  // Create new user
  const newUser = {
    id: `${mockUsers.length + 1}`,
    ...userData,
  };

  // Add to mock database
  mockUsers.push(newUser);

  // Create response without password
  const { password: _, ...userWithoutPassword } = newUser;
  
  return {
    user: userWithoutPassword,
    token: `mock-token-${newUser.id}-${Date.now()}`,
  };
};

// Simulate token validation
export const mockValidateToken = async (token: string) => {
  await delay(500);
  
  // Extract user ID from token
  const userId = token.split('-')[1];
  const user = mockUsers.find(u => u.id === userId);

  if (!user) {
    throw new Error('Invalid token');
  }

  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};


// This file simulates an authentication service.
// In a real application, this would be replaced with actual database calls
// to your user management system (like Firebase Authentication).

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'business' | 'principal' | 'processor';
  avatar: string;
};

const MOCK_USERS: Record<User['role'], User> = {
  admin: {
    id: 'admin_001',
    name: 'Stacia Admin',
    email: 'manager@stacia.com',
    role: 'admin',
    avatar: 'https://i.pinimg.com/474x/4b/f3/77/4bf3774828d50f588941f0217a14e564.jpg',
  },
  business: {
    id: 'biz_001',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'business',
    avatar: 'https://placehold.co/100x100.png',
  },
  principal: {
    id: 'prin_001',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'principal',
    avatar: 'https://i.pinimg.com/474x/d8/02/96/d8029624302c3a497047e0a9f1a14b00.jpg',
  },
  processor: {
    id: 'proc_001',
    name: 'Robert Brown',
    email: 'robert.brown@example.com',
    role: 'processor',
    avatar: 'https://i.pinimg.com/474x/6c/58/bc/6c58bc33379659a868516515867a5f6e.jpg',
  },
};

export function getUserForRole(role: User['role']): User {
  return MOCK_USERS[role];
}

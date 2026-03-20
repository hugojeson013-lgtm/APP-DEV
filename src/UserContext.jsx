import { createContext, useState, useContext } from 'react';

const UserContext = createContext();

// Initial mock data to make the admin panel feel populated
const initialUsers = [
    { id: 'USR-001', fullName: 'John Doe', email: 'john.d@email.com', role: 'Client', mobile: '09111111111', address: 'Carmen' },
    { id: 'USR-002', fullName: 'Jane Smith', email: 'jane.s@email.com', role: 'Client', mobile: '09222222222', address: 'Macasandig' },
    { id: 'USR-003', fullName: 'Alex Green', email: 'alex.g@email.com', role: 'Technician', mobile: '09333333333', address: 'Lumbia', specialty: 'Apple Devices' },
];

export const UserProvider = ({ children }) => {
    const [users, setUsers] = useState(initialUsers);

    const addUser = (user) => {
        setUsers(prevUsers => {
            // Avoid adding duplicate users based on email
            if (prevUsers.some(u => u.email === user.email)) {
                return prevUsers;
            }
            const newUser = {
                ...user,
                id: `USR-${String(prevUsers.length + 1).padStart(3, '0')}`,
                role: user.role || 'Client' // Default role to Client
            };
            return [...prevUsers, newUser];
        });
    };

    const updateUser = (userId, updatedData) => {
        setUsers(prevUsers =>
            prevUsers.map(user =>
                user.id === userId ? { ...user, ...updatedData } : user
            )
        );
    };

    const deleteUser = (userId) => {
        setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    };

    return (
        <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUsers = () => useContext(UserContext);
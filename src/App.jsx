import React, { useState, useEffect, useCallback, useMemo } from 'react';

// --- INITIAL MOCK DATA ---
const INITIAL_USERS = [
    { uid: 'm1', email: 'manager@demo.com', password: 'password', role: 'Manager' },
    { uid: 'u1', email: 'user@demo.com', password: 'password', role: 'User' },
    { uid: 'u2', email: 'alice@demo.com', password: 'password', role: 'User' }
];

const INITIAL_TASKS = [
    { id: 't1', title: "Design System Draft", description: "Create initial color palette and typography.", status: "To Do", assignedTo: "manager@demo.com", creatorEmail: "manager@demo.com", createdAt: Date.now() },
    { id: 't2', title: "API Documentation", description: "Document the auth endpoints.", status: "To Do", assignedTo: "manager@demo.com", creatorEmail: "manager@demo.com", createdAt: Date.now() - 1000 },
    { id: 't3', title: "User Interview Script", description: "Prepare questions for user research.", status: "To Do", assignedTo: "manager@demo.com", creatorEmail: "manager@demo.com", createdAt: Date.now() - 2000 },
    { id: 't4', title: "Dashboard Layout", description: "Implement the grid layout for widgets.", status: "In Progress", assignedTo: "manager@demo.com", creatorEmail: "manager@demo.com", createdAt: Date.now() - 3000 },
    { id: 't5', title: "Project Kickoff", description: "Initial team meeting and setup.", status: "Completed", assignedTo: "manager@demo.com", creatorEmail: "manager@demo.com", createdAt: Date.now() - 4000 },
    { id: 't6', title: "Repo Initialization", description: "Set up Git repository and branches.", status: "Completed", assignedTo: "manager@demo.com", creatorEmail: "manager@demo.com", createdAt: Date.now() - 5000 },
    { id: 't7', title: "Frontend Setup", description: "Install React and Tailwind.", status: "In Progress", assignedTo: "user@demo.com", creatorEmail: "manager@demo.com", createdAt: Date.now() - 6000 },
];

// --- UTILITY FUNCTIONS ---
const useDarkMode = () => {
    const [isDarkMode, setDarkMode] = useState(() => {
        const savedMode = localStorage.getItem('darkMode');
        return savedMode === 'true' || (savedMode === null && window.matchMedia('(prefers-color-scheme: dark)').matches);
    });

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('darkMode', 'true');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('darkMode', 'false');
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => setDarkMode(prev => !prev);
    return [isDarkMode, toggleDarkMode];
};

// --- AUTH COMPONENT ---
const AuthManager = ({ users, setUsers, onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState('User');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (isLogin) {
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                onLogin(user);
            } else {
                setError('Invalid email or password. Try manager@demo.com / password');
            }
        } else {
            if (users.find(u => u.email === email)) {
                setError('User already exists.');
                return;
            }
            const newUser = {
                uid: 'u' + (users.length + 1) + Date.now(),
                email,
                password,
                role
            };
            setUsers([...users, newUser]);
            onLogin(newUser);
        }
    };

    const handleDemoLogin = (demoRole) => {
        const demoEmail = demoRole === 'Manager' ? 'manager@demo.com' : 'user@demo.com';
        const user = users.find(u => u.email === demoEmail);
        if (user) onLogin(user);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-2xl dark:bg-gray-800">
                <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-2">
                    {isLogin ? 'Login' : 'Sign Up'}
                </h2>
                <p className="text-sm text-center text-gray-500 mb-6">Local In-Memory Authentication</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        type="email" 
                        placeholder="Email" 
                        value={email} 
                        onChange={e => setEmail(e.target.value)} 
                        className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600" 
                        required 
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600" 
                        required 
                    />
                    
                    {!isLogin && (
                        <select 
                            value={role} 
                            onChange={e => setRole(e.target.value)} 
                            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600"
                        >
                            <option value="User">User</option>
                            <option value="Manager">Manager</option>
                        </select>
                    )}

                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    
                    <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        {isLogin ? 'Login' : 'Sign Up'}
                    </button>
                </form>

                <div className="mt-4 text-center text-sm">
                    <button onClick={() => setIsLogin(!isLogin)} className="text-blue-500 hover:underline">
                        {isLogin ? "Create an account" : "Back to Login"}
                    </button>
                </div>

                <div className="mt-6 border-t pt-4">
                    <p className="text-xs text-center text-gray-400 mb-2">Quick Demo Access</p>
                    <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => handleDemoLogin('Manager')} className="py-2 bg-purple-600 text-white text-xs rounded hover:bg-purple-700">
                            Manager Demo
                        </button>
                        <button onClick={() => handleDemoLogin('User')} className="py-2 bg-teal-600 text-white text-xs rounded hover:bg-teal-700">
                            User Demo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- MAIN APP ---
const App = () => {
    // Local State Storage (No external DB)
    const [users, setUsers] = useState(INITIAL_USERS);
    const [tasks, setTasks] = useState(INITIAL_TASKS);
    const [currentUser, setCurrentUser] = useState(null);
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [isDarkMode, toggleDarkMode] = useDarkMode();

    // Derived State
    const isManager = currentUser?.role === 'Manager';

    const myAssignedTasks = useMemo(() => {
        if (!currentUser) return [];
        return tasks.filter(t => t.assignedTo === currentUser.email);
    }, [tasks, currentUser]);

    const myCreatedTasks = useMemo(() => {
        if (!currentUser || !isManager) return [];
        return tasks.filter(t => t.creatorEmail === currentUser.email);
    }, [tasks, currentUser, isManager]);

    // --- ACTIONS ---
    const handleLogin = (user) => {
        setCurrentUser(user);
        setCurrentPage('dashboard');
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setCurrentPage('dashboard');
    };

    const addTask = (newTask) => {
        const task = {
            id: 't' + Date.now(),
            ...newTask,
            creatorEmail: currentUser.email,
            createdAt: Date.now()
        };
        setTasks([task, ...tasks]);
    };

    const updateTask = (id, updates) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    // --- DASHBOARD PAGE ---
    const Dashboard = () => {
        const todo = myAssignedTasks.filter(t => t.status === 'To Do').length;
        const progress = myAssignedTasks.filter(t => t.status === 'In Progress').length;
        const completed = myAssignedTasks.filter(t => t.status === 'Completed').length;

        return (
            <div className="space-y-6 p-4 max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Hello, {currentUser.email} <span className="text-sm font-normal bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded ml-2">{currentUser.role}</span>
                </h1>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-blue-500">
                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Assigned To Me</h3>
                        <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{myAssignedTasks.length}</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-red-400">
                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">To Do</h3>
                        <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{todo}</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-yellow-400">
                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">In Progress</h3>
                        <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{progress}</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-green-500">
                        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">Completed</h3>
                        <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{completed}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* List 1: Assigned to Login User */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                        <div className="p-4 bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-600">
                            <h2 className="text-lg font-bold text-gray-700 dark:text-white">My Assigned Tasks</h2>
                        </div>
                        <div className="p-4 max-h-96 overflow-y-auto space-y-3">
                            {myAssignedTasks.length === 0 && <p className="text-gray-500 text-center py-4">No tasks assigned.</p>}
                            {myAssignedTasks.map(task => (
                                <div key={task.id} className="p-3 border rounded-lg dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-semibold dark:text-white">{task.title}</h4>
                                        <span className={`text-xs px-2 py-1 rounded-full ${
                                            task.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                                            task.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 
                                            'bg-red-100 text-red-800'
                                        }`}>{task.status}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{task.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* List 2: Created by User (Manager Only) */}
                    {isManager && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-gray-600">
                                <h2 className="text-lg font-bold text-purple-700 dark:text-purple-300">Tasks I Created (Manager View)</h2>
                            </div>
                            <div className="p-4 max-h-96 overflow-y-auto space-y-3">
                                {myCreatedTasks.length === 0 && <p className="text-gray-500 text-center py-4">No tasks created.</p>}
                                {myCreatedTasks.map(task => (
                                    <div key={task.id} className="p-3 border rounded-lg dark:border-gray-600">
                                        <div className="flex justify-between">
                                            <h4 className="font-semibold dark:text-white">{task.title}</h4>
                                            <span className="text-xs text-gray-500">Assigned to: {task.assignedTo}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    // --- TASK MANAGEMENT PAGE ---
    const TaskManagement = () => {
        const [editingId, setEditingId] = useState(null);
        const [isCreating, setIsCreating] = useState(false);
        
        // Form States
        const [formData, setFormData] = useState({ title: '', description: '', assignedTo: '', status: 'To Do' });

        const resetForm = () => {
            setFormData({ title: '', description: '', assignedTo: '', status: 'To Do' });
            setEditingId(null);
            setIsCreating(false);
        };

        const handleEditClick = (task) => {
            setEditingId(task.id);
            setFormData({ ...task });
            setIsCreating(true);
        };

        const handleSave = (e) => {
            e.preventDefault();
            if (editingId) {
                // Update
                // RBAC Logic: If User, prevent changing details other than status
                if (!isManager && (formData.title !== tasks.find(t=>t.id===editingId).title)) {
                    alert("Users can only update status.");
                    return; 
                }
                updateTask(editingId, formData);
            } else {
                // Create
                addTask(formData);
            }
            resetForm();
        };

        // Filter tasks visible in the list
        // Manager sees ALL tasks. User sees ONLY assigned tasks.
        const visibleTasks = isManager ? tasks : tasks.filter(t => t.assignedTo === currentUser.email);

        return (
            <div className="p-4 max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold dark:text-white">Task Management</h1>
                    {isManager && !isCreating && (
                        <button onClick={() => setIsCreating(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-md">
                            + Create New Task
                        </button>
                    )}
                </div>

                {/* TASK FORM (Create / Edit) */}
                {isCreating && (
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg mb-8 border dark:border-gray-700">
                        <h2 className="text-xl font-semibold mb-4 dark:text-white">{editingId ? 'Edit Task' : 'Create New Task'}</h2>
                        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
                                <input 
                                    type="text" 
                                    value={formData.title} 
                                    onChange={e => setFormData({...formData, title: e.target.value})}
                                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white dark:border-gray-600 disabled:opacity-50"
                                    required
                                    disabled={!isManager && editingId} // Users cannot edit title
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                                <textarea 
                                    value={formData.description} 
                                    onChange={e => setFormData({...formData, description: e.target.value})}
                                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white dark:border-gray-600 disabled:opacity-50"
                                    rows="3"
                                    disabled={!isManager && editingId} // Users cannot edit description
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Assigned To</label>
                                <select 
                                    value={formData.assignedTo} 
                                    onChange={e => setFormData({...formData, assignedTo: e.target.value})}
                                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white dark:border-gray-600 disabled:opacity-50"
                                    required
                                    disabled={!isManager && editingId} // Users cannot reassign
                                >
                                    <option value="">Select User</option>
                                    {users.map(u => (
                                        <option key={u.uid} value={u.email}>{u.email} ({u.role})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                                <select 
                                    value={formData.status} 
                                    onChange={e => setFormData({...formData, status: e.target.value})}
                                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                >
                                    <option value="To Do">To Do</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>

                            <div className="md:col-span-2 flex justify-end space-x-3 mt-4">
                                <button type="button" onClick={resetForm} className="px-4 py-2 text-gray-600 bg-gray-100 rounded hover:bg-gray-200 dark:bg-gray-700 dark:text-white">Cancel</button>
                                <button type="submit" className="px-4 py-2 text-white bg-green-600 rounded hover:bg-green-700">Save</button>
                            </div>
                        </form>
                    </div>
                )}

                {/* TASK LIST */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {visibleTasks.map(task => (
                        <div key={task.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow border dark:border-gray-700 flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-gray-800 dark:text-white">{task.title}</h3>
                                    <span className={`text-xs px-2 py-1 rounded ${
                                        task.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                    }`}>{task.status}</span>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{task.description}</p>
                                <div className="text-xs text-gray-400 space-y-1">
                                    <p>Assigned: {task.assignedTo}</p>
                                    <p>Creator: {task.creatorEmail}</p>
                                </div>
                            </div>
                            <div className="mt-4 pt-3 border-t dark:border-gray-700 flex justify-end space-x-2">
                                <button 
                                    onClick={() => handleEditClick(task)} 
                                    className="text-sm px-3 py-1 bg-indigo-50 text-indigo-600 rounded hover:bg-indigo-100"
                                >
                                    {isManager ? 'Edit' : 'Update Status'}
                                </button>
                                {isManager && (
                                    <button 
                                        onClick={() => { if(window.confirm('Delete?')) deleteTask(task.id); }} 
                                        className="text-sm px-3 py-1 bg-red-50 text-red-600 rounded hover:bg-red-100"
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                    {visibleTasks.length === 0 && <p className="col-span-full text-center text-gray-500 mt-8">No tasks found.</p>}
                </div>
            </div>
        );
    };

    if (!currentUser) return <AuthManager users={users} setUsers={setUsers} onLogin={handleLogin} />;

    return (
        <div className={`min-h-screen font-sans transition-colors duration-200 ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-100'}`}>
            {/* Navbar */}
            <nav className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                    <div className="font-extrabold text-xl text-blue-600 dark:text-blue-400">TaskFlow <span className="text-xs font-normal text-gray-400">Local</span></div>
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setCurrentPage('dashboard')} className={`text-sm font-medium ${currentPage === 'dashboard' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-300'}`}>Dashboard</button>
                        <button onClick={() => setCurrentPage('tasks')} className={`text-sm font-medium ${currentPage === 'tasks' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-300'}`}>Tasks</button>
                        <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
                            {isDarkMode ? '☀️' : '🌙'}
                        </button>
                        <button onClick={handleLogout} className="text-sm bg-red-500 text-white px-3 py-1.5 rounded hover:bg-red-600">Logout</button>
                    </div>
                </div>
            </nav>

            <main className="py-8">
                {currentPage === 'dashboard' ? <Dashboard /> : <TaskManagement />}
            </main>
        </div>
    );
};

export default App;






// LifeTracker - All-in-one Personal Tracking App (Web Version)
// Filename: App.jsx
// Last Updated: August 5, 2025

import React, { useState, useEffect, createContext, useContext, useReducer } from 'react';

// --- ICONS (as inline SVG components) ---
const IconCreditCard = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>);
const IconDumbbell = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m6 2 4 4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/><rect width="8" height="8" x="14" y="2" rx="2"/><rect width="8" height="8" x="2" y="14" rx="2"/></svg>);
const IconSalad = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21h10"/><path d="M12 21V7L4 4"/><path d="M20 4l-8 3"/><path d="M14.5 11a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/><path d="M17 14l-3-3"/><path d="M12.5 12.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/><path d="m11 17-3-3"/><path d="M9.5 15.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/><path d="M15 18l-3-3"/></svg>);
const IconBookOpen = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>);
const IconScale = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m16 16 3-8 3 8c-2 1-4 1-6 0"/><path d="M2 16l3-8 3 8c-2 1-4 1-6 0"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>);
const IconPlus = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="M12 5v14"/></svg>);
const IconTrash2 = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>);
const IconEdit = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>);
const IconCheckCircle = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>);
const IconCircle = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/></svg>);
const IconZap = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>);
const IconTrendingUp = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>);
const IconTrendingDown = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>);
const IconCheck = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 6 9 17l-5-5"/></svg>);
const IconList = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>);
const IconCalendar = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>);
const IconPieChart = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>);
const IconBarChart = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>);


// --- DATE UTILS ---
const getNextDueDate = (currentDateStr, frequency) => {
    const [year, month, day] = currentDateStr.split('-').map(Number);
    // Create a UTC date to prevent local timezone from affecting the calculation
    const date = new Date(Date.UTC(year, month - 1, day));

    switch (frequency) {
        case 'Weekly':
            date.setUTCDate(date.getUTCDate() + 7);
            break;
        case 'Monthly':
            date.setUTCMonth(date.getUTCMonth() + 1);
            break;
        case 'Quarterly':
            date.setUTCMonth(date.getUTCMonth() + 3);
            break;
        case 'Yearly':
            date.setUTCFullYear(date.getUTCFullYear() + 1);
            break;
        default:
            return null;
    }
    
    // toISOString() returns a string in YYYY-MM-DDTHH:mm:ss.sssZ format.
    // .split('T')[0] correctly extracts the YYYY-MM-DD part.
    return date.toISOString().split('T')[0];
};

// --- GLOBAL STATE (CONTEXT & REDUCER) ---
const initialState = {
  payments: [],
  gymPlan: {
    Mon: { name: 'Upper Body', exercises: [{ id: 1, name: 'Bench Press', sets: 3, reps: 10 }, { id: 2, name: 'Overhead Press', sets: 3, reps: 10 }] },
    Tue: { name: 'Lower Body', exercises: [{ id: 3, name: 'Squats', sets: 3, reps: 10 }, { id: 4, name: 'Deadlifts', sets: 3, reps: 5 }] },
    Wed: { name: 'Core', exercises: [{ id: 5, name: 'Plank', sets: 3, reps: 60 }, { id: 6, name: 'Crunches', sets: 3, reps: 20 }] },
    Thu: { name: 'Upper Body', exercises: [{ id: 7, name: 'Pull Ups', sets: 3, reps: 8 }, { id: 8, name: 'Rows', sets: 3, reps: 10 }] },
    Fri: { name: 'Lower Body', exercises: [{ id: 9, name: 'Leg Press', sets: 3, reps: 12 }, { id: 10, name: 'Calf Raises', sets: 3, reps: 15 }] },
    Sat: { name: 'Rest', exercises: [] },
    Sun: { name: 'Rest', exercises: [] },
  },
  gymLog: {}, // { 'YYYY-MM-DD': { exerciseId: { desired: {sets,reps}, actual: [10,8,8] } } }
  diet: { goals: {}, meals: [] }, // goals: { 'YYYY-MM': 2000 }, meals: {id, name, calories, protein, carbs, fats, fiber, type, date}
  readingTasks: [], // {id, name, repetition: { type, days?, date? }, completedDates: ['YYYY-MM-DD']}
  weightLog: [],
  userProfile: { height: 175 }, // height in cm
};

const AppContext = createContext({ state: initialState, dispatch: () => null });

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_STATE': return action.payload;
    // Payments
    case 'ADD_PAYMENT': return { ...state, payments: [...state.payments, action.payload] };
    case 'UPDATE_PAYMENT': return { ...state, payments: state.payments.map((p) => (p.id === action.payload.id ? action.payload : p)) };
    case 'DELETE_PAYMENT': return { ...state, payments: state.payments.filter((p) => p.id !== action.payload) };
    // Gym
    case 'LOG_WORKOUT':
        return { ...state, gymLog: { ...state.gymLog, [action.payload.date]: { ...state.gymLog[action.payload.date], [action.payload.exerciseId]: action.payload.log } } };
    case 'UPDATE_GYM_DAY_PLAN':
        return { ...state, gymPlan: { ...state.gymPlan, [action.payload.day]: action.payload.plan } };
    // Diet
    case 'SET_MONTHLY_CALORIE_GOAL':
        return { ...state, diet: { ...state.diet, goals: { ...state.diet.goals, [action.payload.month]: action.payload.goal } } };
    case 'ADD_MEAL': return { ...state, diet: { ...state.diet, meals: [...state.diet.meals, action.payload] } };
    case 'UPDATE_MEAL':
        return { ...state, diet: { ...state.diet, meals: state.diet.meals.map(m => m.id === action.payload.id ? action.payload : m) } };
    // Reading
    case 'ADD_READING_TASK': return { ...state, readingTasks: [...state.readingTasks, action.payload] };
    case 'UPDATE_READING_TASK':
        return { ...state, readingTasks: state.readingTasks.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'TOGGLE_READING_TASK':
        const { taskId, date } = action.payload;
        return { ...state, readingTasks: state.readingTasks.map(task => {
                if (task.id === taskId) {
                    const completed = task.completedDates.includes(date);
                    const newCompletedDates = completed ? task.completedDates.filter(d => d !== date) : [...task.completedDates, date];
                    return { ...task, completedDates: newCompletedDates };
                }
                return task;
            })
        };
    // Weight
    case 'ADD_WEIGHT': return { ...state, weightLog: [...state.weightLog, action.payload] };
    case 'UPDATE_WEIGHT':
        return { ...state, weightLog: state.weightLog.map(w => w.id === action.payload.id ? action.payload : w) };
    case 'SET_USER_HEIGHT': return { ...state, userProfile: { ...state.userProfile, height: action.payload } };
    default: return state;
  }
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  useEffect(() => {
    try {
      const savedState = localStorage.getItem('lifeTrackerState');
      if (savedState) dispatch({ type: 'SET_STATE', payload: JSON.parse(savedState) });
    } catch (e) { console.error('Failed to load state.', e); }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem('lifeTrackerState', JSON.stringify(state));
    } catch (e) { console.error('Failed to save state.', e); }
  }, [state]);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
};

// --- UI & HELPER COMPONENTS ---
const ScreenContainer = ({ children }) => <div className="flex-1 p-4 md:p-6 bg-gray-50 dark:bg-gray-900 h-screen overflow-y-auto">{children}</div>;
const Card = ({ children, className = '' }) => <div className={`p-4 rounded-xl shadow-sm mb-4 bg-white dark:bg-gray-800 ${className}`}>{children}</div>;
const StyledButton = ({ onClick, title, icon: Icon, color = 'primary' }) => {
  const colorClasses = { 
      primary: 'bg-indigo-600 hover:bg-indigo-700', 
      green: 'bg-emerald-500 hover:bg-emerald-600', 
      red: 'bg-red-500 hover:bg-red-600',
      secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
  };
  const textColor = color === 'secondary' ? '' : 'text-white';
  return (<button onClick={onClick} className={`flex flex-row items-center justify-center p-3 rounded-lg shadow-sm font-bold text-base w-full transition-colors ${colorClasses[color]} ${textColor}`}> {Icon && <Icon className="mr-2" size={18} />} {title} </button>);
};
const StyledInput = ({ placeholder, value, onChange, type = 'text' }) => <input placeholder={placeholder} value={value} onChange={onChange} type={type} className="p-3 rounded-lg mb-4 w-full bg-gray-100 dark:bg-gray-700 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none" />;
const Header = ({ title, subtext }) => (
    <div>
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">{title}</h1>
        {subtext && <p className="text-lg text-gray-500 dark:text-gray-400 mt-1 mb-8">{subtext}</p>}
        {!subtext && <div className="mb-8"></div>}
    </div>
);
const EmptyState = ({ message, icon: Icon }) => (<div className="flex-1 flex flex-col justify-center items-center p-8 text-center"><Icon size={48} className="text-gray-300 dark:text-gray-600" /><p className="text-lg text-gray-500 mt-4">{message}</p></div>);

const ConfirmationModal = ({ visible, onConfirm, onCancel, title, message }) => {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-sm mx-4">
        <h3 className="text-xl font-bold text-black dark:text-white mb-4">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{message}</p>
        <div className="flex justify-end space-x-4">
          <StyledButton onClick={onCancel} title="Cancel" color="secondary" />
          <StyledButton onClick={onConfirm} title="Confirm" color="red" />
        </div>
      </div>
    </div>
  );
};


// --- PAYMENTS MODULE ---
const CalendarView = ({ payments, onDateSelect, selectedDate, currentDate, setCurrentDate }) => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const paymentsByDate = payments.reduce((acc, p) => { (acc[p.date] = acc[p.date] || []).push(p); return acc; }, {});

    const renderCalendarGrid = () => {
        const grid = [];
        for (let i = 0; i < firstDayOfMonth; i++) { grid.push(<div key={`blank-${i}`} className="p-2 text-center"></div>); }
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const paymentsOnDate = paymentsByDate[dateStr] || [];
            const hasUnpaid = paymentsOnDate.some(p => !p.paid);
            const hasPaid = paymentsOnDate.some(p => p.paid);
            const isSelected = selectedDate === dateStr;
            const isToday = new Date().toISOString().split('T')[0] === dateStr;
            grid.push(
                <button key={day} onClick={() => onDateSelect(dateStr)} className={`p-2 text-center rounded-lg relative transition-colors ${isSelected ? 'bg-indigo-600 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
                    <span className={`w-8 h-8 flex items-center justify-center rounded-full ${isToday && !isSelected ? 'bg-indigo-200 dark:bg-indigo-800' : ''}`}>{day}</span>
                    {hasUnpaid && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-red-500 rounded-full"></span>}
                    {hasPaid && !hasUnpaid && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-emerald-500 rounded-full"></span>}
                </button>
            );
        }
        return grid;
    };

    return ( <Card>
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="font-bold text-lg p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">{"<"}</button>
                <h3 className="text-xl font-bold text-black dark:text-white">{monthNames[month]} {year}</h3>
                <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="font-bold text-lg p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">{">"}</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-black dark:text-white">
                {daysOfWeek.map(day => <div key={day} className="font-bold text-center text-sm text-gray-500">{day}</div>)}
                {renderCalendarGrid()}
            </div>
        </Card>
    );
};

const PieChart = ({ data }) => {
    const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];
    const total = Object.values(data).reduce((sum, value) => sum + value, 0);
    if (total === 0) return null;

    let cumulativePercent = 0;
    const slices = Object.entries(data).map(([category, value], index) => {
        const percent = value / total;
        const startAngle = cumulativePercent * 2 * Math.PI;
        cumulativePercent += percent;
        const endAngle = cumulativePercent * 2 * Math.PI;

        const x1 = Math.cos(startAngle) * 50 + 50;
        const y1 = Math.sin(startAngle) * 50 + 50;
        const x2 = Math.cos(endAngle) * 50 + 50;
        const y2 = Math.sin(endAngle) * 50 + 50;
        const largeArcFlag = percent > 0.5 ? 1 : 0;

        return <path key={category} d={`M 50,50 L ${x1},${y1} A 50,50 0 ${largeArcFlag},1 ${x2},${y2} Z`} fill={colors[index % colors.length]} />;
    });

    return (
        <div className="flex flex-col md:flex-row items-center">
            <svg viewBox="0 0 100 100" className="w-48 h-48">{slices}</svg>
            <div className="ml-0 md:ml-6 mt-4 md:mt-0">
                {Object.entries(data).map(([category, value], index) => (
                    <div key={category} className="flex items-center mb-2">
                        <span className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: colors[index % colors.length] }}></span>
                        <span className="text-white">{category}: <span className="font-bold">${value.toFixed(2)}</span></span>
                    </div>
                ))}
            </div>
        </div>
    );
};


const AnalyticsView = ({ payments, date, setDate }) => {
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const month = date.getMonth();
    const year = date.getFullYear();
    const paidInMonth = payments.filter(p => { const paymentDate = new Date(p.date + 'T00:00:00'); return p.paid && paymentDate.getMonth() === month && paymentDate.getFullYear() === year; });
    const spendingByCategory = paidInMonth.reduce((acc, p) => { acc[p.category] = (acc[p.category] || 0) + p.amount; return acc; }, {});
    const totalSpent = paidInMonth.reduce((sum, p) => sum + p.amount, 0);
    
    return ( <Card>
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => setDate(new Date(year, month - 1, 1))} className="font-bold text-lg p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">{"<"}</button>
                <h3 className="text-xl font-bold text-black dark:text-white">Spending for {monthNames[month]} {year}</h3>
                <button onClick={() => setDate(new Date(year, month + 1, 1))} className="font-bold text-lg p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">{">"}</button>
            </div>
            {totalSpent > 0 ? (
                <div>
                    <PieChart data={spendingByCategory} />
                    <div className="text-right font-bold text-lg text-black dark:text-white mt-4 border-t pt-2"> Total: ${totalSpent.toFixed(2)} </div>
                </div>
            ) : <p className="text-gray-500">No payments paid in {monthNames[month]} {year}.</p>}
        </Card>
    );
};

const PaymentItem = ({ item, onDeleteRequest }) => {
  const { dispatch } = useContext(AppContext);
  const handleMarkAsPaid = () => {
    dispatch({ type: 'UPDATE_PAYMENT', payload: { ...item, paid: true } });
    if (item.type === 'Recurring') {
      const nextDueDate = getNextDueDate(item.date, item.frequency);
      if (nextDueDate) { dispatch({ type: 'ADD_PAYMENT', payload: { ...item, id: Math.random().toString(), date: nextDueDate, paid: false } }); }
    }
  };

  return ( <Card className={`flex justify-between items-center ${item.paid ? 'opacity-50' : ''}`}>
      <div>
        <p className="text-lg font-bold text-black dark:text-white">{item.name} <span className="text-sm font-normal text-gray-500">({item.category})</span></p>
        <p className={`text-xl font-semibold ${item.paid ? 'text-emerald-500' : 'text-red-500'}`}>${item.amount.toFixed(2)}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">Due: {item.date}</p>
      </div>
      {!item.paid && (
        <div className="flex items-center space-x-2">
            <StyledButton onClick={handleMarkAsPaid} title="Paid" icon={IconCheck} color="green" />
            <button onClick={() => onDeleteRequest(item)} className="p-2 text-gray-500 hover:text-red-500"><IconTrash2 size={24} /></button>
        </div>
      )}
    </Card>
  );
};

const PaymentsScreen = ({ showAddForm, setShowAddForm }) => {
  const { state, dispatch } = useContext(AppContext);
  const [view, setView] = useState('list');
  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [analyticsDate, setAnalyticsDate] = useState(new Date());
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [paymentToDelete, setPaymentToDelete] = useState(null);
  
  const today = new Date().toISOString().split('T')[0];
  const unpaidPayments = state.payments.filter(p => !p.paid);
  const todaysUnpaid = unpaidPayments.filter(p => p.date === today).sort((a, b) => a.amount - b.amount);
  const overdue = unpaidPayments.filter(p => p.date < today).sort((a, b) => new Date(a.date) - new Date(b.date));

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(today);
  const [type, setType] = useState('One-time');
  const [frequency, setFrequency] = useState('Monthly');
  const [category, setCategory] = useState('Utilities');
  const paymentCategories = ['Utilities', 'Rent', 'Subscription', 'Groceries', 'Loan', 'Other'];

  const handleDeleteRequest = (payment) => { setPaymentToDelete(payment); setShowDeleteConfirm(true); };
  const handleConfirmDelete = () => { if (paymentToDelete) { dispatch({ type: 'DELETE_PAYMENT', payload: paymentToDelete.id }); } setShowDeleteConfirm(false); setPaymentToDelete(null); };
  const handleCancelDelete = () => { setShowDeleteConfirm(false); setPaymentToDelete(null); };
  const handleSave = (e) => {
    e.preventDefault();
    if (!name || !amount || !date) { alert('Please fill out all fields.'); return; }
    dispatch({ type: 'ADD_PAYMENT', payload: { id: Math.random().toString(), name, amount: parseFloat(amount), date, type, frequency, category, paid: false } });
    setShowAddForm(false);
    setName(''); setAmount(''); setDate(today); setType('One-time'); setCategory('Utilities');
  };
  
  const renderView = () => {
    switch(view) {
        case 'calendar':
            const paymentsForSelectedDate = state.payments.filter(p => p.date === selectedDate);
            return ( <div>
                    <CalendarView payments={state.payments} onDateSelect={setSelectedDate} selectedDate={selectedDate} currentDate={currentCalendarDate} setCurrentDate={setCurrentCalendarDate} />
                    <h3 className="text-xl font-bold text-black dark:text-white mt-6 mb-2">Payments for {selectedDate}</h3>
                    {paymentsForSelectedDate.length > 0 ? paymentsForSelectedDate.map(p => <PaymentItem key={p.id} item={p} onDeleteRequest={handleDeleteRequest} />) : <p className="text-gray-500">No payments on this day.</p>}
                </div>
            );
        case 'analytics': return <AnalyticsView payments={state.payments} date={analyticsDate} setDate={setAnalyticsDate} />;
        case 'list': default: return ( <div>
                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-red-600 dark:text-red-500 mb-2">Overdue Payments</h2>
                        {overdue.length > 0 ? overdue.map(item => <PaymentItem key={item.id} item={item} onDeleteRequest={handleDeleteRequest} />) : <p className="text-gray-500">Nothing overdue. Great job!</p>}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-indigo-600 dark:text-indigo-500 mb-2">Due Today</h2>
                        {todaysUnpaid.length > 0 ? todaysUnpaid.map(item => <PaymentItem key={item.id} item={item} onDeleteRequest={handleDeleteRequest} />) : <p className="text-gray-500">No payments due today.</p>}
                    </div>
                </div>
            );
    }
  };

  if (showAddForm) {
    return (<ScreenContainer><Header title="Add Payment" /><form onSubmit={handleSave}>
        <StyledInput placeholder="Payment Name" value={name} onChange={(e) => setName(e.target.value)} />
        <StyledInput placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} type="number" />
        <StyledInput placeholder="Due Date" value={date} onChange={(e) => setDate(e.target.value)} type="date" />
        <div className="mb-4"><label className="text-black dark:text-white mr-4">Category:</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="p-2 rounded bg-gray-200 dark:bg-gray-700 text-black dark:text-white">
                {paymentCategories.map(cat => <option key={cat}>{cat}</option>)}</select></div>
        <div className="mb-4"><label className="text-black dark:text-white mr-4">Type:</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className="p-2 rounded bg-gray-200 dark:bg-gray-700 text-black dark:text-white">
                <option>One-time</option><option>Recurring</option></select></div>
        {type === 'Recurring' && <div className="mb-4"><label className="text-black dark:text-white mr-4">Frequency:</label>
            <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="p-2 rounded bg-gray-200 dark:bg-gray-700 text-black dark:text-white">
                <option>Weekly</option><option>Monthly</option><option>Quarterly</option><option>Yearly</option>
            </select></div>}
        <StyledButton onClick={handleSave} title="Save Payment" icon={IconCheck} />
        <button onClick={() => setShowAddForm(false)} className="w-full text-center mt-4 text-gray-500">Cancel</button>
    </form></ScreenContainer>);
  }

  return (<ScreenContainer>
    <ConfirmationModal visible={showDeleteConfirm} onConfirm={handleConfirmDelete} onCancel={handleCancelDelete} title="Confirm Deletion" message={`Are you sure you want to delete the payment "${paymentToDelete?.name}"? This action cannot be undone.`} />
    <Header title="Payments" subtext="Track your upcoming and overdue bills." />
    <div className="flex space-x-2 mb-4 bg-gray-200 dark:bg-gray-700 p-1 rounded-lg">
        <button onClick={() => setView('list')} className={`w-full p-2 rounded-md font-semibold flex items-center justify-center transition-colors ${view === 'list' ? 'bg-white dark:bg-gray-800 text-indigo-600' : 'text-gray-600 dark:text-gray-300'}`}><IconList className="mr-2" size={16}/>List</button>
        <button onClick={() => setView('calendar')} className={`w-full p-2 rounded-md font-semibold flex items-center justify-center transition-colors ${view === 'calendar' ? 'bg-white dark:bg-gray-800 text-indigo-600' : 'text-gray-600 dark:text-gray-300'}`}><IconCalendar className="mr-2" size={16}/>Calendar</button>
        <button onClick={() => setView('analytics')} className={`w-full p-2 rounded-md font-semibold flex items-center justify-center transition-colors ${view === 'analytics' ? 'bg-white dark:bg-gray-800 text-indigo-600' : 'text-gray-600 dark:text-gray-300'}`}><IconPieChart className="mr-2" size={16}/>Analytics</button>
    </div>
    {renderView()}
    </ScreenContainer>);
};

// --- GYM MODULE ---
const ExerciseFormModal = ({ visible, onSave, onCancel, exercise }) => {
    const [name, setName] = useState('');
    const [sets, setSets] = useState('');
    const [reps, setReps] = useState('');

    useEffect(() => {
        if (exercise) {
            setName(exercise.name);
            setSets(exercise.sets);
            setReps(exercise.reps);
        } else {
            setName(''); setSets(''); setReps('');
        }
    }, [exercise, visible]);

    if (!visible) return null;

    const handleSave = () => {
        if (!name || !sets || !reps) { alert("Please fill all fields"); return; }
        onSave({ ...exercise, name, sets: parseInt(sets), reps: parseInt(reps) });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-sm mx-4">
                <h3 className="text-xl font-bold text-black dark:text-white mb-4">{exercise ? 'Edit Exercise' : 'Add Exercise'}</h3>
                <StyledInput placeholder="Exercise Name" value={name} onChange={(e) => setName(e.target.value)} />
                <StyledInput placeholder="Sets" value={sets} onChange={(e) => setSets(e.target.value)} type="number" />
                <StyledInput placeholder="Reps" value={reps} onChange={(e) => setReps(e.target.value)} type="number" />
                <div className="flex justify-end space-x-4">
                    <StyledButton onClick={onCancel} title="Cancel" color="secondary" />
                    <StyledButton onClick={handleSave} title="Save" color="primary" />
                </div>
            </div>
        </div>
    );
};

const EditDayWorkoutScreen = ({ day, onBack }) => {
    const { state, dispatch } = useContext(AppContext);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingExercise, setEditingExercise] = useState(null);
    const dayPlan = state.gymPlan[day];

    const handleSaveExercise = (exerciseToSave) => {
        let newExercises;
        if (exerciseToSave.id) { // Editing existing
            newExercises = dayPlan.exercises.map(ex => ex.id === exerciseToSave.id ? exerciseToSave : ex);
        } else { // Adding new
            newExercises = [...dayPlan.exercises, { ...exerciseToSave, id: Math.random() }];
        }
        dispatch({ type: 'UPDATE_GYM_DAY_PLAN', payload: { day, plan: { ...dayPlan, exercises: newExercises } } });
        setIsFormVisible(false);
        setEditingExercise(null);
    };

    const handleDeleteExercise = (exerciseId) => {
        const newExercises = dayPlan.exercises.filter(ex => ex.id !== exerciseId);
        dispatch({ type: 'UPDATE_GYM_DAY_PLAN', payload: { day, plan: { ...dayPlan, exercises: newExercises } } });
    };

    return (
        <ScreenContainer>
            <ExerciseFormModal visible={isFormVisible} onSave={handleSaveExercise} onCancel={() => { setIsFormVisible(false); setEditingExercise(null); }} exercise={editingExercise} />
            <button onClick={onBack} className="mb-4 font-semibold text-indigo-600 dark:text-indigo-400">{"<"} Back to Plan</button>
            <Header title={`Edit ${day}'s Plan`} subtext={dayPlan.name} />
            <StyledButton onClick={() => { setEditingExercise(null); setIsFormVisible(true); }} title="Add New Exercise" icon={IconPlus} />
            <div className="mt-6 space-y-2">
                {dayPlan.exercises.map(ex => (
                    <Card key={ex.id} className="flex justify-between items-center">
                        <div>
                            <p className="font-bold text-black dark:text-white">{ex.name}</p>
                            <p className="text-sm text-gray-500">{ex.sets} sets x {ex.reps} reps</p>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button onClick={() => { setEditingExercise(ex); setIsFormVisible(true); }} className="p-2 text-gray-500 hover:text-indigo-500"><IconEdit size={20} /></button>
                            <button onClick={() => handleDeleteExercise(ex.id)} className="p-2 text-gray-500 hover:text-red-500"><IconTrash2 size={20} /></button>
                        </div>
                    </Card>
                ))}
            </div>
        </ScreenContainer>
    );
};


const DailyWorkoutScreen = ({ day, workout, onBack }) => {
    const { state, dispatch } = useContext(AppContext);
    const today = new Date().toISOString().split('T')[0];
    const todaysLog = state.gymLog[today] || {};

    const handleLogSet = (exerciseId, setIndex, actualReps) => {
        const desired = workout.exercises.find(e=>e.id === exerciseId);
        const currentLog = todaysLog[exerciseId] || { desired, actual: [] };
        const newActual = [...currentLog.actual];
        newActual[setIndex] = parseInt(actualReps) || 0;
        dispatch({ type: 'LOG_WORKOUT', payload: { date: today, exerciseId, log: { ...currentLog, actual: newActual } } });
    };

    return (<ScreenContainer>
        <button onClick={onBack} className="mb-4 font-semibold text-indigo-600 dark:text-indigo-400">{"<"} Back to Weekly Plan</button>
        <Header title={`${day} - ${workout.name}`} subtext={`Log your performance for today.`} />
        {workout.exercises.map(ex => {
            const exerciseLog = todaysLog[ex.id] || { actual: [] };
            return (<Card key={ex.id}>
                <h3 className="text-lg font-bold text-black dark:text-white">{ex.name}</h3>
                <p className="text-sm text-gray-500 mb-2">Goal: {ex.sets} sets of {ex.reps} reps</p>
                <div className="space-y-2">
                    {[...Array(ex.sets)].map((_, i) => {
                        const actual = exerciseLog.actual[i];
                        const percentage = actual !== undefined ? (actual / ex.reps) * 100 : -1;
                        let color = 'bg-gray-200 dark:bg-gray-600';
                        if (percentage >= 100) color = 'bg-emerald-500';
                        else if (percentage >= 80) color = 'bg-yellow-500';
                        else if (percentage >= 0) color = 'bg-red-500';
                        return (<div key={i} className="flex items-center justify-between p-2 rounded-lg bg-gray-100 dark:bg-gray-700">
                            <span className="font-semibold text-black dark:text-white">Set {i + 1}</span>
                            <div className="flex items-center space-x-2">
                                <input type="number" placeholder={ex.reps} value={actual || ''} onChange={(e) => handleLogSet(ex.id, i, e.target.value)} className="w-16 p-1 text-center rounded bg-white dark:bg-gray-800 text-black dark:text-white" />
                                <span className={`w-6 h-6 rounded-full ${color}`}></span>
                            </div>
                        </div>);
                    })}
                </div>
            </Card>);
        })}
    </ScreenContainer>);
};

const GymScreen = () => {
  const { state } = useContext(AppContext);
  const [view, setView] = useState('plan'); // plan, log, edit
  const [selectedDay, setSelectedDay] = useState(null);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const calculateStreak = () => {
      let streak = 0;
      let currentDate = new Date();
      const loggedDates = new Set(Object.keys(state.gymLog));
      
      while (true) {
          const dateStr = currentDate.toISOString().split('T')[0];
          const dayOfWeek = days[currentDate.getDay() === 0 ? 6 : currentDate.getDay() - 1];
          const isRestDay = state.gymPlan[dayOfWeek].name === 'Rest';

          if (loggedDates.has(dateStr)) {
              streak++;
          } else if (!isRestDay) {
              // If it's not a rest day and not logged, break streak
              // But check if today is the day we are checking, if so, streak is 0
              if (dateStr === new Date().toISOString().split('T')[0]) {
                  // it's today and not logged, streak is not broken yet
              } else {
                  break;
              }
          }
          currentDate.setDate(currentDate.getDate() - 1);
      }
      return streak;
  };

  if (view === 'edit') {
      return <EditDayWorkoutScreen day={selectedDay} onBack={() => { setView('plan'); setSelectedDay(null); }} />;
  }
  
  if (view === 'log') {
      return <DailyWorkoutScreen day={selectedDay} workout={state.gymPlan[selectedDay]} onBack={() => { setView('plan'); setSelectedDay(null); }} />;
  }

  return (
    <ScreenContainer>
      <Header title="Gym Plan" subtext="Your weekly workout schedule." />
      <Card>
          <div className="text-center">
              <p className="text-lg font-bold text-white">Current Streak</p>
              <div className="flex items-center justify-center mt-2">
                <IconZap size={32} className="text-yellow-400" />
                <p className="text-5xl font-bold ml-2 text-yellow-400">{calculateStreak()} Days</p>
              </div>
          </div>
      </Card>
      <div className="space-y-2">
        {days.map(day => {
            const workout = state.gymPlan[day];
            return (
                <Card key={day} className={`flex justify-between items-center ${workout.name === 'Rest' ? 'opacity-60' : ''}`}>
                    <div className="flex-1 cursor-pointer" onClick={() => workout.name !== 'Rest' && (setView('log'), setSelectedDay(day))}>
                        <span className="text-lg font-bold text-black dark:text-white">{day}</span>
                        <p className="text-md text-indigo-600 dark:text-indigo-400 font-semibold">{workout.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {workout.exercises.length > 0 ? `${workout.exercises.length} exercises` : ''}
                        </p>
                    </div>
                    <button
                        onClick={() => { setView('edit'); setSelectedDay(day); }}
                        className="p-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
                        aria-label={`Edit ${day}'s plan`}
                    >
                        <IconEdit size={20} className="text-gray-500" />
                    </button>
                </Card>
            );
        })}
      </div>
    </ScreenContainer>
  );
};

// --- DIET MODULE ---
const MealForm = ({ mode, onClose, onTipGenerated }) => {
    const { state, dispatch } = useContext(AppContext);
    const [name, setName] = useState('');
    const [calories, setCalories] = useState('');
    const [protein, setProtein] = useState('');
    const [carbs, setCarbs] = useState('');
    const [fats, setFats] = useState('');
    const [fiber, setFiber] = useState('');
    const [type, setType] = useState('Breakfast');
    const isEditing = typeof mode === 'object';

    useEffect(() => {
        if (isEditing) {
            setName(mode.name);
            setCalories(mode.calories || '');
            setProtein(mode.protein || '');
            setCarbs(mode.carbs || '');
            setFats(mode.fats || '');
            setFiber(mode.fiber || '');
            setType(mode.type);
        } else {
             setName(''); setCalories(''); setProtein(''); setCarbs(''); setFats(''); setFiber(''); setType('Breakfast');
        }
    }, [mode, isEditing]);
    
    const generateMealTip = (meal) => {
        if (meal.protein < 10 && meal.calories > 400) return "For your next meal, try adding a lean protein source like chicken or beans to stay full longer.";
        if (meal.fiber < 3 && meal.calories > 300) return "Consider adding some vegetables or whole grains to your next meal for a fiber boost.";
        if (meal.protein < 5 && meal.carbs > 50) return "This meal was high in carbs. Balance your next one with some protein and healthy fats!";
        return "Great job logging your meal! Consistency is key.";
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (!name || !calories) { alert('Please enter at least a meal name and calories.'); return; }
        
        const mealData = {
            id: isEditing ? mode.id : Math.random().toString(),
            name, type,
            calories: parseInt(calories) || 0,
            protein: parseInt(protein) || 0,
            carbs: parseInt(carbs) || 0,
            fats: parseInt(fats) || 0,
            fiber: parseInt(fiber) || 0,
            date: isEditing ? mode.date : new Date().toISOString().split('T')[0]
        };

        if (isEditing) {
            dispatch({ type: 'UPDATE_MEAL', payload: mealData });
        } else {
            dispatch({ type: 'ADD_MEAL', payload: mealData });
        }
        onTipGenerated(generateMealTip(mealData));
        onClose();
    };

    return (
        <ScreenContainer>
            <Header title={isEditing ? 'Edit Meal' : 'Log Meal'} />
            <form onSubmit={handleSave}>
                <StyledInput placeholder="Meal Name" value={name} onChange={(e) => setName(e.target.value)} />
                <div className="grid grid-cols-2 gap-4">
                    <StyledInput placeholder="Calories" value={calories} onChange={(e) => setCalories(e.target.value)} type="number" />
                    <StyledInput placeholder="Protein (g)" value={protein} onChange={(e) => setProtein(e.target.value)} type="number" />
                    <StyledInput placeholder="Carbs (g)" value={carbs} onChange={(e) => setCarbs(e.target.value)} type="number" />
                    <StyledInput placeholder="Fats (g)" value={fats} onChange={(e) => setFats(e.target.value)} type="number" />
                </div>
                <StyledInput placeholder="Fiber (g)" value={fiber} onChange={(e) => setFiber(e.target.value)} type="number" />
                <div className="flex justify-around mb-4">{['Breakfast', 'Lunch', 'Dinner', 'Snacks'].map(mealType => (
                    <button key={mealType} type="button" onClick={() => setType(mealType)} className={`p-3 rounded-lg text-white font-bold ${type === mealType ? 'bg-indigo-600' : 'bg-gray-500'}`}>{mealType}</button>
                ))}</div>
                <StyledButton onClick={handleSave} title="Save Meal" icon={IconCheck} />
                <button onClick={onClose} className="w-full text-center mt-4 text-gray-500">Cancel</button>
            </form>
        </ScreenContainer>
    );
};

const DietAnalysisView = ({ todaysMeals }) => {
    const totals = todaysMeals.reduce((acc, meal) => {
        acc.calories += meal.calories || 0;
        acc.protein += meal.protein || 0;
        acc.carbs += meal.carbs || 0;
        acc.fats += meal.fats || 0;
        return acc;
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 });

    const proteinCalories = totals.protein * 4;
    const carbsCalories = totals.carbs * 4;
    const fatsCalories = totals.fats * 9;
    const totalMacroCalories = proteinCalories + carbsCalories + fatsCalories;

    const percentages = {
        protein: totalMacroCalories > 0 ? (proteinCalories / totalMacroCalories) * 100 : 0,
        carbs: totalMacroCalories > 0 ? (carbsCalories / totalMacroCalories) * 100 : 0,
        fats: totalMacroCalories > 0 ? (fatsCalories / totalMacroCalories) * 100 : 0,
    };

    const macroGoals = {
        carbs: { min: 45, max: 65, color: 'bg-teal-500' },
        protein: { min: 10, max: 35, color: 'bg-indigo-500' },
        fats: { min: 20, max: 35, color: 'bg-amber-500' },
    };

    return (
        <Card>
            <h3 className="text-xl font-bold text-white mb-4">Daily Macronutrient Analysis</h3>
            <div className="space-y-4">
                {Object.entries(percentages).map(([macro, percent]) => {
                    const { min, max, color } = macroGoals[macro];
                    let statusColor = 'bg-emerald-500';
                    if (percent < min) statusColor = 'bg-blue-500';
                    if (percent > max) statusColor = 'bg-red-500';

                    return (
                        <div key={macro}>
                            <div className="flex justify-between font-semibold text-white">
                                <span>{macro.charAt(0).toUpperCase() + macro.slice(1)}</span>
                                <span>{percent.toFixed(1)}%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-6 mt-1 relative">
                                <div className={`${color} h-6 rounded-full`} style={{ width: `${Math.min(percent, 100)}%` }}></div>
                                <div className="absolute h-full border-l-2 border-gray-500" style={{ left: `${min}%` }}></div>
                                <div className="absolute h-full border-l-2 border-gray-500" style={{ left: `${max}%` }}></div>
                            </div>
                            <p className="text-xs text-gray-400 text-right mt-1">Goal: {min}-{max}%</p>
                        </div>
                    )
                })}
            </div>
        </Card>
    )
};

const DietScreen = ({ formMode, setFormMode }) => {
    const { state, dispatch } = useContext(AppContext);
    const [lastMealTip, setLastMealTip] = useState('');
    const [view, setView] = useState('summary');
    const today = new Date();
    const currentMonthKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    const calorieGoal = state.diet.goals[currentMonthKey] || 0;
    const [goalInput, setGoalInput] = useState(calorieGoal || 2000);

    const todaysMeals = state.diet.meals.filter(m => m.date === today.toISOString().split('T')[0]);
    const totals = todaysMeals.reduce((acc, meal) => {
        acc.calories += meal.calories || 0;
        acc.protein += meal.protein || 0;
        acc.carbs += meal.carbs || 0;
        acc.fats += meal.fats || 0;
        acc.fiber += meal.fiber || 0;
        return acc;
    }, { calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0 });

    const caloriesRemaining = calorieGoal - totals.calories;
    const progress = calorieGoal > 0 ? Math.min((totals.calories / calorieGoal) * 100, 100) : 0;

    const handleSetGoal = () => {
        const goalValue = parseInt(goalInput);
        if(goalValue > 0) {
            dispatch({ type: 'SET_MONTHLY_CALORIE_GOAL', payload: { month: currentMonthKey, goal: goalValue } });
        }
    };

    if (calorieGoal === 0) {
        return (<ScreenContainer>
            <Header title="Set Your Goal" subtext={`What's your daily calorie target for this month?`} />
            <Card>
                <StyledInput placeholder="e.g., 2000" value={goalInput} onChange={(e) => setGoalInput(e.target.value)} type="number" />
                <StyledButton onClick={handleSetGoal} title="Set Goal" icon={IconCheck} />
            </Card>
        </ScreenContainer>);
    }

    if (formMode) {
        return <MealForm mode={formMode} onClose={() => setFormMode(false)} onTipGenerated={setLastMealTip} />;
    }

    return (<ScreenContainer>
        <Header title="Diet Tracker" subtext="Stay on top of your nutrition goals." />
        <div className="flex space-x-2 mb-4 bg-gray-700 p-1 rounded-lg">
            <button onClick={() => setView('summary')} className={`w-full p-2 rounded-md font-semibold flex items-center justify-center transition-colors ${view === 'summary' ? 'bg-gray-800 text-indigo-400' : 'text-gray-300'}`}><IconList className="mr-2" size={16}/>Summary</button>
            <button onClick={() => setView('analysis')} className={`w-full p-2 rounded-md font-semibold flex items-center justify-center transition-colors ${view === 'analysis' ? 'bg-gray-800 text-indigo-400' : 'text-gray-300'}`}><IconPieChart className="mr-2" size={16}/>Analysis</button>
        </div>
        
        {view === 'summary' && (
            <>
                <Card>
                    <div className="text-center">
                        <p className="text-lg font-bold text-white">Calories Remaining</p>
                        <p className={`text-5xl font-bold my-2 ${caloriesRemaining < 0 ? 'text-red-500' : 'text-emerald-500'}`}>{caloriesRemaining}</p>
                        <div className="w-full bg-gray-700 rounded-full h-4"><div className="bg-teal-500 h-4 rounded-full" style={{ width: `${progress}%` }}></div></div>
                        <p className="text-sm text-gray-400 mt-1">{totals.calories} / {calorieGoal} kcal</p>
                    </div>
                    <div className="grid grid-cols-4 gap-4 mt-4 text-center border-t border-gray-700 pt-4">
                        <div><p className="font-bold text-lg text-white">{totals.protein}g</p><p className="text-sm text-gray-400">Protein</p></div>
                        <div><p className="font-bold text-lg text-white">{totals.carbs}g</p><p className="text-sm text-gray-400">Carbs</p></div>
                        <div><p className="font-bold text-lg text-white">{totals.fats}g</p><p className="text-sm text-gray-400">Fats</p></div>
                        <div><p className="font-bold text-lg text-white">{totals.fiber}g</p><p className="text-sm text-gray-400">Fiber</p></div>
                    </div>
                </Card>
                {lastMealTip && <Card className="bg-indigo-900 border border-indigo-700"><p className="text-indigo-200 text-center font-semibold">{lastMealTip}</p></Card>}
                <div className="mt-6">
                    <h2 className="text-xl font-bold mb-2 text-white">Today's Meals</h2>
                    {todaysMeals.length > 0 ? todaysMeals.map(meal => (
                        <Card key={meal.id} className="flex justify-between items-center">
                            <div>
                                <p className="font-bold text-white">{meal.name} ({meal.type})</p>
                                <p className="text-sm text-gray-400">{meal.calories} kcal</p>
                            </div>
                            <button onClick={() => setFormMode(meal)} className="p-2 text-gray-500 hover:text-indigo-400"><IconEdit size={20} /></button>
                        </Card>
                    )) : <p className="text-gray-400">No meals logged yet.</p>}
                </div>
            </>
        )}
        {view === 'analysis' && <DietAnalysisView todaysMeals={todaysMeals} />}
    </ScreenContainer>);
};

// --- READING MODULE ---
const ReadingTaskForm = ({ mode, onClose }) => {
    const { dispatch } = useContext(AppContext);
    const [name, setName] = useState('');
    const [repetition, setRepetition] = useState({ type: 'Daily', days: [], date: 1 });
    const isEditing = typeof mode === 'object';
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    useEffect(() => {
        if (isEditing) {
            setName(mode.name);
            setRepetition(mode.repetition);
        } else {
            setName('');
            setRepetition({ type: 'Daily', days: [], date: 1 });
        }
    }, [mode, isEditing]);

    const handleWeeklyDayToggle = (dayIndex) => {
        const days = repetition.days.includes(dayIndex)
            ? repetition.days.filter(d => d !== dayIndex)
            : [...repetition.days, dayIndex];
        setRepetition({ ...repetition, days });
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (!name) { alert("Please enter a task name."); return; }
        const taskData = {
            id: isEditing ? mode.id : Math.random().toString(),
            name,
            repetition,
            completedDates: isEditing ? mode.completedDates : []
        };
        dispatch({ type: isEditing ? 'UPDATE_READING_TASK' : 'ADD_READING_TASK', payload: taskData });
        onClose();
    };

    return (
        <ScreenContainer>
            <Header title={isEditing ? 'Edit Task' : 'Add Task'} />
            <form onSubmit={handleSave}>
                <StyledInput placeholder="Task Name (e.g., Read for 30 mins)" value={name} onChange={(e) => setName(e.target.value)} />
                <div className="mb-4">
                    <label className="text-black dark:text-white mr-4">Repeats:</label>
                    <select value={repetition.type} onChange={(e) => setRepetition({ ...repetition, type: e.target.value })} className="p-3 rounded-lg w-full bg-gray-100 dark:bg-gray-700 text-black dark:text-white">
                        <option>Daily</option><option>Weekly</option><option>Monthly</option><option>One-time</option>
                    </select>
                </div>
                {repetition.type === 'Weekly' && (
                    <div className="mb-4 p-2 rounded-lg bg-gray-100 dark:bg-gray-700">
                        <p className="font-semibold text-black dark:text-white mb-2">On which days?</p>
                        <div className="flex justify-around">
                            {weekDays.map((day, index) => (
                                <button key={day} type="button" onClick={() => handleWeeklyDayToggle(index)} className={`w-10 h-10 rounded-full font-bold ${repetition.days.includes(index) ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-600 text-black dark:text-white'}`}>{day.charAt(0)}</button>
                            ))}
                        </div>
                    </div>
                )}
                {repetition.type === 'Monthly' && (
                    <div className="mb-4">
                        <StyledInput placeholder="Day of month (1-31)" value={repetition.date} onChange={(e) => setRepetition({ ...repetition, date: parseInt(e.target.value) || 1 })} type="number" />
                    </div>
                )}
                <StyledButton onClick={handleSave} title="Save Task" icon={IconCheck} />
                <button onClick={onClose} className="w-full text-center mt-4 text-gray-500">Cancel</button>
            </form>
        </ScreenContainer>
    );
};


const ReadingScreen = ({ formMode, setFormMode }) => {
    const { state, dispatch } = useContext(AppContext);
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    const todayDay = today.getDay(); // 0 for Sunday, 1 for Monday...
    const todayDate = today.getDate();

    const todaysTasks = state.readingTasks.filter(task => {
        const { type, days, date } = task.repetition;
        if (type === 'Daily') return true;
        if (type === 'Weekly') return days.includes(todayDay);
        if (type === 'Monthly') return date === todayDate;
        if (type === 'One-time' && !task.completedDates.includes(todayStr)) return true; // Show one-time tasks only if not completed today
        return false;
    });

    if (formMode) {
        return <ReadingTaskForm mode={formMode} onClose={() => setFormMode(false)} />;
    }

    return (<ScreenContainer>
        <Header title="Reading Tasks" subtext="Check off your daily reading goals." />
        <div className="space-y-2">
            {todaysTasks.length > 0 ? todaysTasks.map(task => {
                const isCompleted = task.completedDates.includes(todayStr);
                return (<Card key={task.id} className="flex items-center justify-between">
                    <span className="font-semibold text-black dark:text-white">{task.name}</span>
                    <div className="flex items-center space-x-2">
                        <button onClick={() => setFormMode(task)} className="p-2 text-gray-500 hover:text-indigo-500"><IconEdit size={20} /></button>
                        <button onClick={() => dispatch({ type: 'TOGGLE_READING_TASK', payload: { taskId: task.id, date: todayStr } })}>
                            {isCompleted ? <IconCheckCircle size={28} className="text-emerald-500"/> : <IconCircle size={28} className="text-gray-400"/>}
                        </button>
                    </div>
                </Card>);
            }) : <EmptyState message="No reading tasks for today. Add one to get started!" icon={IconBookOpen} />}
        </div>
    </ScreenContainer>);
};

// --- WEIGHT MODULE ---
const WeightForm = ({ mode, onClose }) => {
    const { state, dispatch } = useContext(AppContext);
    const { userProfile } = state;
    const [weight, setWeight] = useState('');
    const isEditing = typeof mode === 'object';

    useEffect(() => {
        if (isEditing) {
            setWeight(mode.weight || '');
        } else {
            setWeight('');
        }
    }, [mode, isEditing]);

    const handleSave = (e) => {
        e.preventDefault();
        if (!weight) { alert("Please enter your weight."); return; }
        const weightValue = parseFloat(weight);
        const heightInMeters = userProfile.height / 100;
        const calculatedBmi = heightInMeters > 0 ? (weightValue / (heightInMeters * heightInMeters)).toFixed(1) : null;
        
        const weightData = {
            id: isEditing ? mode.id : Math.random().toString(),
            date: isEditing ? mode.date : new Date().toISOString().split('T')[0],
            weight: weightValue,
            bmi: calculatedBmi
        };

        dispatch({ type: isEditing ? 'UPDATE_WEIGHT' : 'ADD_WEIGHT', payload: weightData });
        onClose();
    };

    return (
        <ScreenContainer>
            <Header title={isEditing ? 'Edit Weight' : 'Log Weight'} />
            <form onSubmit={handleSave}>
                <StyledInput placeholder={`Weight (in kg)`} value={weight} onChange={(e) => setWeight(e.target.value)} type="number" />
                <p className="text-sm text-gray-500 mb-4">BMI will be calculated based on your height of {userProfile.height} cm.</p>
                <StyledButton onClick={handleSave} title="Save Weight" icon={IconCheck} />
                <button onClick={onClose} className="w-full text-center mt-4 text-gray-500">Cancel</button>
            </form>
        </ScreenContainer>
    );
};

const WeightScreen = () => {
    const { state, dispatch } = useContext(AppContext);
    const { weightLog, userProfile } = state;
    const [formMode, setFormMode] = useState(false); // false, 'add', or entry object
    const [heightInput, setHeightInput] = useState(userProfile.height);
    const [isEditingHeight, setIsEditingHeight] = useState(false);

    const todayStr = new Date().toISOString().split('T')[0];
    const todaysEntry = weightLog.find(w => w.date === todayStr);

    const handleSaveHeight = () => {
        const newHeight = parseInt(heightInput);
        if (newHeight > 0) {
            dispatch({ type: 'SET_USER_HEIGHT', payload: newHeight });
        }
        setIsEditingHeight(false);
    };
    
    const getWeeklyAverages = () => {
        const weeks = {};
        weightLog.forEach(entry => {
            const d = new Date(entry.date);
            const firstDayOfYear = new Date(d.getFullYear(), 0, 1);
            const pastDaysOfYear = (d - firstDayOfYear) / 86400000;
            const weekNumber = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
            const weekKey = `${d.getFullYear()}-W${weekNumber}`;
            if (!weeks[weekKey]) weeks[weekKey] = [];
            weeks[weekKey].push(entry.weight);
        });
        return Object.entries(weeks).map(([weekKey, weights]) => {
            const avg = weights.reduce((a, b) => a + b, 0) / weights.length;
            return { week: weekKey, avgWeight: avg };
        }).slice(-8);
    };
    const weeklyAverages = getWeeklyAverages();

    const getBmiCategory = (bmi) => {
        if (!bmi) return { category: '', color: 'text-gray-400' };
        if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-400' };
        if (bmi >= 18.5 && bmi <= 24.9) return { category: 'Normal Weight', color: 'text-emerald-400' };
        if (bmi >= 25 && bmi <= 29.9) return { category: 'Overweight', color: 'text-yellow-400' };
        if (bmi >= 30) return { category: 'Obesity', color: 'text-red-400' };
        return { category: '', color: 'text-gray-400' };
    };

    if (formMode) {
        return <WeightForm mode={formMode === 'add' ? 'add' : todaysEntry} onClose={() => setFormMode(false)} />;
    }
    
    const latestEntry = weightLog.length > 0 ? weightLog[weightLog.length - 1] : null;
    const bmiInfo = getBmiCategory(latestEntry?.bmi);

    return (<ScreenContainer>
        <Header title="Weight Tracker" subtext="Monitor your progress with weekly averages." />
        <div className="mb-4">
            {todaysEntry ? (
                 <StyledButton onClick={() => setFormMode(todaysEntry)} title={`Edit Today's Weight (${todaysEntry.weight} kg)`} icon={IconEdit} color="secondary" />
            ) : (
                 <StyledButton onClick={() => setFormMode('add')} title="Log Today's Weight" icon={IconPlus} />
            )}
        </div>
        
        {latestEntry && <Card>
            <p className="text-center text-lg font-bold text-black dark:text-white">Latest Entry</p>
            <p className="text-center text-5xl font-bold my-2 text-indigo-600 dark:text-indigo-400">{latestEntry.weight.toFixed(1)} kg</p>
            {latestEntry.bmi && <p className={`text-center text-lg font-semibold ${bmiInfo.color}`}>BMI: {latestEntry.bmi} ({bmiInfo.category})</p>}
        </Card>}
        <Card>
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">Weekly Average Trend (kg)</h3>
            {weeklyAverages.length > 1 ? (
                <div className="flex justify-around items-end h-40 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    {weeklyAverages.map((data, index) => {
                        const prevAvg = index > 0 ? weeklyAverages[index - 1].avgWeight : null;
                        const TrendIcon = prevAvg ? (data.avgWeight < prevAvg ? IconTrendingDown : IconTrendingUp) : null;
                        const iconColor = prevAvg ? (data.avgWeight < prevAvg ? 'text-emerald-500' : 'text-red-500') : 'text-gray-400';
                        return (<div key={data.week} className="flex flex-col items-center">
                            <p className="font-bold text-black dark:text-white">{data.avgWeight.toFixed(1)}</p>
                            {TrendIcon && <TrendIcon size={20} className={iconColor} />}
                            <p className="text-xs text-gray-500">{data.week}</p>
                        </div>);
                    })}
                </div>
            ) : <p className="text-gray-500">Log weight for at least two different weeks to see a trend.</p>}
        </Card>
        <Card>
            <h3 className="text-lg font-bold text-black dark:text-white mb-2">Profile</h3>
            <div className="flex items-center justify-between">
                <span className="text-gray-400">Height (cm)</span>
                {isEditingHeight ? (
                    <div className="flex items-center space-x-2">
                        <input type="number" value={heightInput} onChange={(e) => setHeightInput(e.target.value)} className="w-24 p-2 text-center rounded bg-gray-700 text-white" />
                        <button onClick={handleSaveHeight} className="p-2 text-emerald-500"><IconCheck size={20} /></button>
                    </div>
                ) : (
                    <div className="flex items-center space-x-2">
                        <span className="font-bold text-white">{userProfile.height} cm</span>
                        <button onClick={() => setIsEditingHeight(true)} className="p-2 text-gray-500 hover:text-indigo-400"><IconEdit size={20} /></button>
                    </div>
                )}
            </div>
        </Card>
    </ScreenContainer>);
};


// --- MAIN APP & NAVIGATION ---
const App = () => {
  const [activeTab, setActiveTab] = useState('Payments');
  const [showAddForm, setShowAddForm] = useState(false);
  const [dietFormMode, setDietFormMode] = useState(false); // false, 'new', or meal object
  const [readingFormMode, setReadingFormMode] = useState(false); // false, 'new', or task object


  const tabs = [
    { name: 'Payments', icon: IconCreditCard }, { name: 'Gym', icon: IconDumbbell },
    { name: 'Diet', icon: IconSalad }, { name: 'Reading', icon: IconBookOpen }, { name: 'Weight', icon: IconScale },
  ];
  
  const handleFabClick = () => {
      switch(activeTab) {
          case 'Payments':
            setShowAddForm(true);
            break;
          case 'Diet':
            setDietFormMode('new');
            break;
          case 'Reading':
            setReadingFormMode('new');
            break;
          default:
            break;
      }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Payments': return <PaymentsScreen showAddForm={showAddForm} setShowAddForm={setShowAddForm} />;
      case 'Gym': return <GymScreen />;
      case 'Diet': return <DietScreen formMode={dietFormMode} setFormMode={setDietFormMode} />;
      case 'Reading': return <ReadingScreen formMode={readingFormMode} setFormMode={setReadingFormMode} />;
      case 'Weight': return <WeightScreen />;
      default: return <PaymentsScreen showAddForm={showAddForm} setShowAddForm={setShowAddForm} />;
    }
  };
  
  const fabVisible = ['Payments', 'Diet', 'Reading'].includes(activeTab);
  const isFormActive = showAddForm || dietFormMode || readingFormMode;

  return (<AppProvider><div className="dark flex flex-col h-screen bg-gray-50 dark:bg-gray-900 font-sans">
    <main className="flex-1 overflow-y-auto pb-20">{renderContent()}</main>
    {fabVisible && !isFormActive && (
        <button onClick={handleFabClick} className="fixed bottom-24 right-5 bg-indigo-600 hover:bg-indigo-700 w-16 h-16 rounded-full flex justify-center items-center shadow-lg z-10 transition-transform hover:scale-110">
            <IconPlus size={32} color="white" />
        </button>
    )}
    <footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="flex justify-around items-center h-16">{tabs.map(({ name, icon: Icon }) => (
          <button key={name} onClick={() => { setActiveTab(name); setShowAddForm(false); setDietFormMode(false); setReadingFormMode(false); }} className="flex flex-col items-center justify-center w-full h-full">
            <Icon size={24} className={activeTab === name ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'} />
            <span className={`text-xs mt-1 font-bold ${activeTab === name ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'}`}>{name}</span>
          </button>
      ))}</div>
    </footer>
  </div></AppProvider>);
};

export default App;

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, AppSettings, NotificationSettings } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface UserState {
  user: User;
  settings: AppSettings;
}

type UserAction =
  | { type: 'UPDATE_USER'; user: Partial<User> }
  | { type: 'UPDATE_SETTINGS'; settings: Partial<AppSettings> }
  | { type: 'UPDATE_NOTIFICATIONS'; notifications: Partial<NotificationSettings> }
  | { type: 'UNLOCK_ACHIEVEMENT'; achievementId: string }
  | { type: 'INCREMENT_TRADES' }
  | { type: 'UPDATE_WIN_RATE'; winRate: number }
  | { type: 'RESET_USER' };

const initialUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@email.com',
  traderLevel: 'Intermediate',
  totalTrades: 47,
  winRate: 68,
  achievements: ['first_trade', 'ten_trades', 'first_profit'],
};

const initialSettings: AppSettings = {
  theme: 'system',
  language: 'en',
  currency: 'USD',
  notifications: {
    tradeAlerts: true,
    priceAlerts: true,
    marketNews: false,
    achievements: true,
    weeklyReport: true,
  },
};

const initialState: UserState = {
  user: initialUser,
  settings: initialSettings,
};

function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case 'UPDATE_USER':
      return {
        ...state,
        user: { ...state.user, ...action.user },
      };

    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.settings },
      };

    case 'UPDATE_NOTIFICATIONS':
      return {
        ...state,
        settings: {
          ...state.settings,
          notifications: { ...state.settings.notifications, ...action.notifications },
        },
      };

    case 'UNLOCK_ACHIEVEMENT':
      return {
        ...state,
        user: {
          ...state.user,
          achievements: state.user.achievements.includes(action.achievementId)
            ? state.user.achievements
            : [...state.user.achievements, action.achievementId],
        },
      };

    case 'INCREMENT_TRADES':
      return {
        ...state,
        user: {
          ...state.user,
          totalTrades: state.user.totalTrades + 1,
        },
      };

    case 'UPDATE_WIN_RATE':
      return {
        ...state,
        user: {
          ...state.user,
          winRate: action.winRate,
        },
      };

    case 'RESET_USER':
      return initialState;

    default:
      return state;
  }
}

interface UserContextType {
  state: UserState;
  dispatch: React.Dispatch<UserAction>;
  updateUser: (user: Partial<User>) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  updateNotifications: (notifications: Partial<NotificationSettings>) => void;
  unlockAchievement: (achievementId: string) => void;
  incrementTrades: () => void;
  updateWinRate: (winRate: number) => void;
  resetUser: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [storedState, setStoredState] = useLocalStorage('user-state', initialState);
  const [state, dispatch] = useReducer(userReducer, storedState);

  // Sync state with localStorage
  React.useEffect(() => {
    setStoredState(state);
  }, [state, setStoredState]);

  const updateUser = (user: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', user });
  };

  const updateSettings = (settings: Partial<AppSettings>) => {
    dispatch({ type: 'UPDATE_SETTINGS', settings });
  };

  const updateNotifications = (notifications: Partial<NotificationSettings>) => {
    dispatch({ type: 'UPDATE_NOTIFICATIONS', notifications });
  };

  const unlockAchievement = (achievementId: string) => {
    dispatch({ type: 'UNLOCK_ACHIEVEMENT', achievementId });
  };

  const incrementTrades = () => {
    dispatch({ type: 'INCREMENT_TRADES' });
  };

  const updateWinRate = (winRate: number) => {
    dispatch({ type: 'UPDATE_WIN_RATE', winRate });
  };

  const resetUser = () => {
    dispatch({ type: 'RESET_USER' });
  };

  const value: UserContextType = {
    state,
    dispatch,
    updateUser,
    updateSettings,
    updateNotifications,
    unlockAchievement,
    incrementTrades,
    updateWinRate,
    resetUser,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

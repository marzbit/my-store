import { createContext, useState, Context } from 'react';

interface UserType {
  userId: string;
  firstName: string;
  lastName: string;
  title: string;
  avatar: string;
  role: string;
  phoneNumber: string;
  email: string;
}

interface AppContextType {
  loggedUser: UserType;
  setLoggedUser: any;
}

const initialLoggedUser = {
  userId: '12345',
  firstName: 'John',
  lastName: 'Dole',
  title: 'Manager',
  avatar: '//s.gravatar.com/avatar/b7fb138d53ba0f573212ccce38a7c43b?s=80',
  role: 'admin',
  phoneNumber: '123456789',
  email: 'john@mystore.io'
};

export const AppContext: Context<AppContextType> = createContext({
  loggedUser: initialLoggedUser,
  setLoggedUser: (loggedUser: UserType) => {}
});

export const AppProvider = ({ children }: any) => {
  const [loggedUser, setLoggedUser] = useState(initialLoggedUser);

  return (
    <AppContext.Provider
      value={{
        loggedUser,
        setLoggedUser
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

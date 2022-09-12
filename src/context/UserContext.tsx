import { Context, createContext, useState } from 'react';
import users from '../modules/user/users.json';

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

interface UserContextType {
  selectedUser: UserType;
  setSelectedUser: any;
  userList: Array<UserType>;
  setUserList: any;
  showEditForm: any;
  setShowEditForm: any;
}

const initialSelectedUser = {
  userId: '',
  firstName: '',
  lastName: '',
  title: '',
  avatar: '',
  role: '',
  phoneNumber: '',
  email: ''
};

const initialUserList = users;

export const UserContext: Context<UserContextType> = createContext({
  selectedUser: initialSelectedUser,
  setSelectedUser: (selectedUser: UserType) => {},
  userList: initialUserList,
  setUserList: (userList: Array<UserType>) => {},
  showEditForm: false,
  setShowEditForm: (showEditForm: boolean) => {}
});

export const UserProvider = ({ children }: any) => {
  const [selectedUser, setSelectedUser] = useState(initialSelectedUser);
  const [showEditForm, setShowEditForm] = useState(false);
  const [userList, setUserList] = useState(initialUserList);

  return (
    <UserContext.Provider
      value={{
        selectedUser,
        setSelectedUser,
        userList,
        setUserList,
        showEditForm,
        setShowEditForm
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

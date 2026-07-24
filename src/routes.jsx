import { Outlet } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext.jsx';
import Home from './pages/Home.jsx';
import AccountDeletion from './pages/AccountDeletion.jsx';

function RootLayout() {
  return (
    <LanguageProvider>
      <Outlet />
    </LanguageProvider>
  );
}

export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    entry: 'src/routes.jsx',
    children: [
      { index: true, element: <Home /> },
      { path: 'account-deletion', element: <AccountDeletion /> }
    ]
  }
];

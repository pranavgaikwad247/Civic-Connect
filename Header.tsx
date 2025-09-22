
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PlusCircleIcon } from './Icons';
import ReportFormModal from './ReportFormModal';
import LoginModal from './LoginModal';
import RegisterModal from './RegisterModal';

interface HeaderProps {
  onShowReportForm: () => void;
}

const Header: React.FC<HeaderProps> = ({ onShowReportForm }) => {
  const { user, logout } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const handleLoginClick = () => {
    setShowRegisterModal(false);
    setShowLoginModal(true);
  };

  const handleRegisterClick = () => {
    setShowLoginModal(false);
    setShowRegisterModal(true);
  };

  return (
    <>
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">CivicIssue Tracker</h1>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <button
                onClick={onShowReportForm}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <PlusCircleIcon className="w-5 h-5 mr-2" />
                New Report
              </button>
              <span className="text-gray-700 font-medium">Welcome, {user.name}</span>
              <button onClick={logout} className="text-sm text-gray-600 hover:text-gray-900">
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={handleLoginClick} className="text-sm font-medium text-gray-700 hover:text-blue-600">
                Login
              </button>
              <button onClick={handleRegisterClick} className="ml-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                Sign Up
              </button>
            </>
          )}
        </div>
      </header>
      {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} onSwitchToRegister={handleRegisterClick} />}
      {showRegisterModal && <RegisterModal onClose={() => setShowRegisterModal(false)} onSwitchToLogin={handleLoginClick} />}
    </>
  );
};

export default Header;

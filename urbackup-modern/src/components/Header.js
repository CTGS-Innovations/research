import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-gray-900 text-primary-foreground p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">UrBackup Modern</h1>
        <nav className="hidden md:block">
          <ul className="flex space-x-6">
            <li>
              <Link
                to="/"
                className="text-lg hover:text-blue-400 transition-colors duration-200"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/clients"
                className="text-lg hover:text-blue-400 transition-colors duration-200"
              >
                Clients
              </Link>
            </li>
            <li>
              <Link
                to="/backups"
                className="text-lg hover:text-blue-400 transition-colors duration-200"
              >
                Backups
              </Link>
            </li>
            <li>
              <Link
                to="/activity"
                className="text-lg hover:text-blue-400 transition-colors duration-200"
              >
                Activity & Logs
              </Link>
            </li>
            <li>
              <Link
                to="/reports"
                className="text-lg hover:text-blue-400 transition-colors duration-200"
              >
                Reports & Statistics
              </Link>
            </li>
            <li>
              <Link
                to="/settings"
                className="text-lg hover:text-blue-400 transition-colors duration-200"
              >
                Settings
              </Link>
            </li>
            <li>
              <Link
                to="/users"
                className="text-lg hover:text-blue-400 transition-colors duration-200"
              >
                Users
              </Link>
            </li>
            <li>
              <Link
                to="/styleguide"
                className="text-lg hover:text-blue-400 transition-colors duration-200"
              >
                Style Guide
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;

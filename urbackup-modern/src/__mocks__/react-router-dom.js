import React from 'react';

const rrd = {
  BrowserRouter: ({ children }) => <div>{children}</div>,
  Routes: ({ children }) => <div>{children}</div>,
  Route: ({ element }) => element,
  Link: ({ children }) => <a href="/">{children}</a>,
  useLocation: () => ({ pathname: '/', search: '', hash: '', state: null, key: 'default' }), // Mock useLocation
};

module.exports = rrd;

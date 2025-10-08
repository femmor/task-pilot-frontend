import { useState } from 'react';
import { Content, Footer, Header, Sidebar } from './components';
import { useTheme } from './hooks/useTheme';

const App = () => {
  const { isDarkMode } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen app-container" data-theme={isDarkMode ? 'dark' : 'light'}>
      <Header onMenuToggle={toggleSidebar} />
      <div
        className={`mobile-drawer-overlay ${isSidebarOpen ? 'active' : ''}`}
        onClick={closeSidebar}
      />
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      <Content />
      <Footer />
    </div>
  );
};

export default App;

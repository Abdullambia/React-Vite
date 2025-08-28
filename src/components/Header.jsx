// src/components/Header.jsx

import React, { useState, useEffect } from 'react';

const Header = () => {
  const [theme, setTheme] = useState('light');
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('English');

  const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  const toggleLangMenu = () => {
    setIsLangOpen(current => !current);
  };

  const selectLanguage = (lang) => {
    setSelectedLang(lang);
    setIsLangOpen(false);
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [theme]);

  // Fungsi untuk menentukan ikon bendera yang aktif
  const getSelectedFlagIcon = () => {
    return selectedLang === 'English' ? '/icon-18.png' : '/icon-16.png';
  };

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div
          className="icon-theme"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          role="button"
        ></div>
        <div className="header-info">
          <p>State of Health: 11/22/2024, 8:59:04 AM</p>
        </div>
      </div>
      <h1 className="header-title">HEALTH REPORT</h1>
      <div className="header-right">
        <div className="lang-dropdown-container">
          {/* Menggunakan fungsi getSelectedFlagIcon untuk menampilkan bendera yang benar */}
          <div className="lang-selector" onClick={toggleLangMenu}>
            <img 
              src={getSelectedFlagIcon()}
              alt={`${selectedLang} flag`} 
            />
            <span>{selectedLang}</span>
          </div>

          {isLangOpen && (
            <div className="lang-menu">
              <div 
                className={`lang-option ${selectedLang === 'English' ? 'active' : ''}`}
                onClick={() => selectLanguage('English')}
              >
                <img src="/icon-18.png" alt="English flag" width="40" height="40" />
                <span>English</span>
              </div>
              <div 
                className={`lang-option ${selectedLang === 'Indonesia' ? 'active' : ''}`}
                onClick={() => selectLanguage('Indonesia')}
              >
                {/* Pastikan ini mengarah ke file icon-16.png */}
                <img src="/icon-16.png" alt="Indonesia flag" width="40" height="40" />
                <span>Indonesia</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
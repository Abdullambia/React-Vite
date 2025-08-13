// src/components/HealthReportDashboard.jsx - Kode yang sudah diperbaiki
import React from 'react';
import Header from './Header';
import DashboardCard from './DashboardCard';
import Footer from './Footer';

const HealthReportDashboard = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-grid">
        {/* Menggunakan div kosong untuk elemen gelombang */}
        <div className="card-wave" style={{ backgroundImage: "url('/wave.png')" }}></div>
        
        <DashboardCard className="card-condition">
          <div className="condition-content">
            <img src="/icon-4.png" alt="Wave" className="condition-image" />
            <div className="condition-text">
              <h3 className="card-title">Health Condition</h3>
              <h2 className="status-excellent">Excellent</h2>
            </div>
          </div>
        </DashboardCard>
        
        {/* KARTU NEUTRAL YANG TELAH DIPERBAIKI */}
        <DashboardCard className="card-neutral">
          <div className="card-content-header">
            <h3 className="card-title">Neutral</h3>
            <div className="card-value-container">
              <span className="metric-value-large">90.63%</span>
              <img src="/icon-55.png" alt="Neutral Indicator" className="metric-indicator" />
            </div>
          </div>
          <p className="card-accuracy">Accuracy (98%)</p>
        </DashboardCard>
        
        {/* KARTU HAPPY YANG TELAH DIPERBAIKI */}
        <DashboardCard className="card-happy">
          <div className="card-content-header">
            <h3 className="card-title">Happy</h3>
            <div className="card-value-container">
              <span className="metric-value-large">9.38%</span>
              <img src="/icon-6.png" alt="Happy Indicator" className="metric-indicator" />
            </div>
          </div>
          <p className="card-accuracy">Accuracy (100%)</p>
        </DashboardCard>
        
        {/* KARTU RESULT YANG TELAH DIPERBAIKI */}
        <DashboardCard className="card-result">
          <div className="card-content-header">
            <h3 className="card-title">Result</h3>
            <div className="card-value-container">
              <span className="status-excellent">Excellent</span>
              <img src="/icon-7777.png" alt="Excellent Indicator" className="metric-indicator" />
            </div>
          </div>
          <p className="card-accuracy"></p>
        </DashboardCard>

        {/* KARTU CARDIOVASCULAR - TEKS DIHAPUS */}
        <DashboardCard className="card-cardio">
          <div className="card-header">
            <img src="/icon-8.png" alt="Cardio Icon" className="card-icon" />
            <h3 className="card-title"></h3>
          </div>
        </DashboardCard>

        <DashboardCard title="" className="card-heart">
          <div className="heart-content">
            <img src="/icon-badan-3.png" alt="Human Figure" className="human-figure" />
            <div className="button-group">
            </div>
          </div>
        </DashboardCard>
        
        {/* KARTU BLOOD - TEKS DIHAPUS */}
        <DashboardCard className="card-blood">
          <div className="card-header">
            <img src="/icon-9.png" alt="Blood Icon" className="card-icon" />
            <h3 className="card-title"></h3>
          </div>
        </DashboardCard>

        {/* KARTU RESPIRATORY - GAMBAR DITAMBAHKAN DAN TEKS DIHAPUS */}
        <DashboardCard className="card-resp">
          <div className="card-header">
            <img src="/icon-10.png" alt="Respiratory Icon" className="card-icon" />
            <h3 className="card-title"></h3>
          </div>
        </DashboardCard>
        
        {/* KARTU TOMBOL - BARU */}
        <DashboardCard className="card-buttons">
          <div className="button-group">
            <button className="btn btn-primary">Register and Start for free</button>
            <button className="btn btn-secondary">Try again</button>
          </div>
        </DashboardCard>
        
        {/* KARTU STRESS - GAMBAR DITAMBAHKAN DAN TEKS DIHAPUS */}
        <DashboardCard className="card-stress">
          <div className="card-header">
            <img src="/icon-13.png" alt="Stress Icon" className="card-icon" />
            <h3 className="card-title"></h3>
          </div>
        </DashboardCard>

      </div>
      <Footer />
    </div>
  );
};

export default HealthReportDashboard;
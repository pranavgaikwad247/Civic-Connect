import React, { useState } from 'react';
import ReportList from './ReportList';
// import ReportMap from './ReportMap'; // Temporarily disabled to prevent crash
import ReportDetailModal from './ReportDetailModal';
import ReportFormModal from './ReportFormModal';
import Header from './Header';
import DashboardStats from './DashboardStats';
import { useReports } from '../contexts/ReportContext';
import { Report } from '../types';
import { MapPinIcon } from './Icons';

const AdminDashboard: React.FC = () => {
  const { reports } = useReports();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isReportFormVisible, setIsReportFormVisible] = useState(false);

  const handleSelectReport = (report: Report | null) => {
    setSelectedReport(report);
  };

  return (
    <div className="flex flex-col h-screen">
      <Header onShowReportForm={() => setIsReportFormVisible(true)} />
      
      <main className="flex-1 p-6 space-y-6 overflow-y-auto bg-gray-50">
        <DashboardStats reports={reports} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[65vh]">
          <div className="lg:col-span-1 h-full">
            <ReportList 
              onSelectReport={handleSelectReport}
              selectedReportId={selectedReport?._id}
            />
          </div>
          <div className="lg:col-span-2 h-full rounded-lg overflow-hidden shadow-md bg-gray-200 flex flex-col justify-center items-center text-center p-4">
            {/* Placeholder for the map to prevent app crash due to invalid Mapbox token */}
            <div className="bg-gray-300 p-6 rounded-lg">
              <MapPinIcon className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-700">Map is Currently Unavailable</h3>
              <p className="text-gray-600 mt-2">
                The map cannot be displayed because the public API token is invalid or rate-limited.
                <br />
                To enable the map, please provide a valid Mapbox Access Token.
              </p>
            </div>
          </div>
        </div>
      </main>

      {selectedReport && !isReportFormVisible && (
        <ReportDetailModal 
          report={selectedReport} 
          onClose={() => handleSelectReport(null)} 
        />
      )}

      {isReportFormVisible && (
        <ReportFormModal onClose={() => setIsReportFormVisible(false)} />
      )}
    </div>
  );
};

export default AdminDashboard;
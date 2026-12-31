import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './modules/landingPage/LandingPage';
import Login from './modules/auth/pages/Login';
import Dashboard from './modules/dashboard/pages/Dashboard';
import SuperAdminDashboard from './modules/superAdmin/pages/SuperAdminDashboard';
import CompanyMaster from './modules/companyMaster/pages/CompanyMaster';
import ClientMaster from './modules/clientMaster/pages/ClientMaster';
import CategoryMaster from './modules/categoryMaster/pages/CategoryMaster';
import DepartmentMaster from './modules/departmentMaster/pages/DepartmentMaster';
import SubCategoryMaster from './modules/subCategoryMaster/pages/SubCategoryMaster';
import ParameterMaster from './modules/parameterMaster/pages/ParameterMaster';
import UserMaster from './modules/userMaster/pages/UserMaster';
import DashboardLayout from './shared/layouts/DashboardLayout';
import TestRequestForm from './modules/testRequest/pages/TestRequestForm';
import TestRequestList from './modules/testRequest/pages/TestRequestList';
import TestRequestPrint from './modules/testRequest/pages/TestRequestPrint';
import QuotationPrint from './modules/testRequest/pages/QuotationPrint';
import AuditQuotationForm from './modules/testRequest/pages/AuditQuotationForm';
import AuditQuotationPrint from './modules/testRequest/pages/AuditQuotationPrint';
import TestReportList from './modules/testReport/pages/TestReportList';
import TestReportForm from './modules/testReport/pages/TestReportForm';
import TestReportPrint from './modules/testReport/pages/TestReportPrint';
import Profile from './modules/profile/pages/Profile';
import BlogManagement from './modules/blog/pages/BlogManagement';
import BlogDetailView from './modules/landingPage/components/BlogDetailView';
import PriceList from './modules/pricelist/pages/PriceList';
import CautionMaster from './modules/cautionMaster/pages/CautionMaster';
import LocationSampleMaster from './modules/locationSampleMaster/pages/LocationSampleMaster';
import ProvisionalQuotationList from './modules/Forms/ProvisionalQuotation/pages/ProvisionalQuotationList';
import ProvisionalQuotationForm from './modules/Forms/ProvisionalQuotation/pages/ProvisionalQuotationForm';
import ProvisionalQuotationPreview from './modules/Forms/ProvisionalQuotation/pages/ProvisionalQuotationPreview';
import ProvisionalQuotationPrint from './modules/Forms/ProvisionalQuotation/pages/ProvisionalQuotationPrint';
import Invoices from './modules/dashboard/pages/Invoices';
import NablTechnicalRecords from './modules/dashboard/pages/NablTechnicalRecords';
import EnvironmentRecord from './modules/dashboard/pages/EnvironmentRecord';
import HousekeepingRecord from './modules/dashboard/pages/HousekeepingRecord';
import FireFightingRecord from './modules/dashboard/pages/FireFightingRecord';
import FirstAidRecord from './modules/dashboard/pages/FirstAidRecord';
import AccidentalReport from './modules/dashboard/pages/AccidentalReport';
import ListOfEquipment from './modules/dashboard/pages/ListOfEquipment';
import RiskAssessmentImpartiality from './modules/dashboard/pages/RiskAssessmentImpartiality';
import RiskAssessment from './modules/dashboard/pages/RiskAssessment';
import DeclarationConfidentiality from './modules/dashboard/pages/DeclarationConfidentiality';
import ScopeOfTesting from './modules/dashboard/pages/ScopeOfTesting';
import NablQuality52Form from './modules/dashboard/pages/NablQuality52Form';
import {
  CompetenceCriteria62F01,
  ExistingStaffList62F02,
  CompetenceMatrix62F03,
  SkillMatrix62F04
} from './modules/dashboard/pages/Nabl62Forms';
import {
  InductionTraining62F06,
  JobDescription62F07,
  TrainingCalendar62F09,
  OfficeCircular62F10,
  TrainingRecord62F11,
  TrainingEffectiveness62F13,
  TrainingFeedback62F14,
  AuthorizationRecord62F16,
  IndividualTraining62F17
} from './modules/dashboard/pages/Nabl62MoreForms';
import { getStoredUser } from './modules/auth/services/authService';
import './assets/styles/index.css';

// Dynamic Dashboard Resolver based on User Role
const DashboardView = () => {
  const user = getStoredUser();
  const isSuperAdmin = user?.role === 'SuperAdmin' || user?.email === 'admin@jagnath.com';
  return isSuperAdmin ? <SuperAdminDashboard /> : <Dashboard />;
};


// Helper to get active token across tab sessions
const getActiveToken = () => {
  const token = sessionStorage.getItem('accessToken') || localStorage.getItem('accessToken') || localStorage.getItem('token');
  if (token && !sessionStorage.getItem('accessToken')) {
    sessionStorage.setItem('accessToken', token);
    sessionStorage.setItem('token', token);
  }
  const refresh = localStorage.getItem('refreshToken');
  if (refresh && !sessionStorage.getItem('refreshToken')) {
    sessionStorage.setItem('refreshToken', refresh);
  }
  const user = localStorage.getItem('user');
  if (user && !sessionStorage.getItem('user')) {
    sessionStorage.setItem('user', user);
  }
  return token;
};

// Protected Route Wrapper Component
const ProtectedRoute = ({ children }) => {
  const token = getActiveToken();
  const user = getStoredUser();
  const isAuthenticated = !!(token && user);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <DashboardLayout>{children}</DashboardLayout>;
};

// Protected Print Route (No Dashboard Layout)
const ProtectedPrintRoute = ({ children }) => {
  const token = getActiveToken();
  const user = getStoredUser();
  const isAuthenticated = !!(token && user);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Redirect Route if already authenticated
const PublicRoute = ({ children }) => {
  const token = getActiveToken();
  const user = getStoredUser();
  const isAuthenticated = !!(token && user);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// Simple helper component for placeholder/under-construction sections
const PlaceholderPage = ({ title }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
    <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
      <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>{title}</h2>
      <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: '#64748b' }}>Under development / configurations</p>
    </div>
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', minHeight: '350px', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#64748b', fontSize: '0.9rem', textAlign: 'center', margin: 0 }}>
        The <strong>{title}</strong> page view is currently under development.
      </p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={<LandingPage initialTab="home" onNavigate={(page) => window.location.hash = `#/${page}`} />}
        />
        <Route
          path="/about"
          element={<LandingPage initialTab="about" onNavigate={(page) => window.location.hash = `#/${page}`} />}
        />
        <Route
          path="/services"
          element={<LandingPage initialTab="services" onNavigate={(page) => window.location.hash = `#/${page}`} />}
        />
        <Route
          path="/services/:categorySlug"
          element={<LandingPage initialTab="services" onNavigate={(page) => window.location.hash = `#/${page}`} />}
        />
        <Route
          path="/certificates"
          element={<LandingPage initialTab="certificates" onNavigate={(page) => window.location.hash = `#/${page}`} />}
        />
        <Route
          path="/contact"
          element={<LandingPage initialTab="contact" onNavigate={(page) => window.location.hash = `#/${page}`} />}
        />
        <Route
          path="/blog"
          element={<LandingPage initialTab="blog" onNavigate={(page) => window.location.hash = `#/${page}`} />}
        />
        <Route
          path="/blog/:slug"
          element={<BlogDetailView />}
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login
                onLoginSuccess={() => window.location.hash = '#/dashboard'}
                onNavigate={(page) => window.location.hash = `#/${page}`}
              />
            </PublicRoute>
          }
        />

        {/* Authenticated Dashboard Pages */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardView />
            </ProtectedRoute>
          }
        />
        <Route
          path="/company"
          element={
            <ProtectedRoute>
              <CompanyMaster />
            </ProtectedRoute>
          }
        />
        <Route
          path="/companies"
          element={
            <ProtectedRoute>
              <CompanyMaster />
            </ProtectedRoute>
          }
        />

        {/* Dynamic Placeholder pages for all LIMS routes in sidebar */}
        <Route path="/clients" element={<ProtectedRoute><ClientMaster /></ProtectedRoute>} />
        <Route path="/departments" element={<ProtectedRoute><DepartmentMaster /></ProtectedRoute>} />
        <Route path="/categories" element={<ProtectedRoute><CategoryMaster /></ProtectedRoute>} />
        <Route path="/location-samples" element={<ProtectedRoute><LocationSampleMaster /></ProtectedRoute>} />
        <Route path="/sub-categories" element={<ProtectedRoute><SubCategoryMaster /></ProtectedRoute>} />
        <Route path="/parameters" element={<ProtectedRoute><ParameterMaster /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><UserMaster /></ProtectedRoute>} />
        <Route path="/price-lists" element={<ProtectedRoute><PriceList /></ProtectedRoute>} />
        <Route path="/price-master" element={<ProtectedRoute><PriceList /></ProtectedRoute>} />
        <Route path="/cautions" element={<ProtectedRoute><CautionMaster /></ProtectedRoute>} />
        <Route path="/test-requests" element={<ProtectedRoute><TestRequestList /></ProtectedRoute>} />
        <Route path="/test-requests/add" element={<ProtectedRoute><TestRequestForm /></ProtectedRoute>} />
        <Route path="/test-requests/edit/:id" element={<ProtectedRoute><TestRequestForm /></ProtectedRoute>} />
        <Route path="/test-requests/audit-quotation/edit/:testRequestId" element={<ProtectedRoute><AuditQuotationForm /></ProtectedRoute>} />
        <Route path="/test-reports" element={<ProtectedRoute><TestReportList /></ProtectedRoute>} />
        <Route path="/test-reports/add" element={<ProtectedRoute><TestReportForm /></ProtectedRoute>} />
        <Route path="/test-reports/edit/:id" element={<ProtectedRoute><TestReportForm /></ProtectedRoute>} />

        {/* Provisional Estimated Quotation Routes */}
        <Route path="/quotations/provisional" element={<ProtectedRoute><ProvisionalQuotationList /></ProtectedRoute>} />
        <Route path="/quotations/provisional/add" element={<ProtectedRoute><ProvisionalQuotationForm /></ProtectedRoute>} />
        <Route path="/quotations/provisional/edit/:id" element={<ProtectedRoute><ProvisionalQuotationForm /></ProtectedRoute>} />
        <Route path="/quotations/provisional/preview/:id" element={<ProtectedRoute><ProvisionalQuotationPreview /></ProtectedRoute>} />
        <Route path="/quotations/provisional/print/:id" element={<ProtectedPrintRoute><ProvisionalQuotationPrint /></ProtectedPrintRoute>} />

        {/* Print Routes without DashboardLayout */}
        <Route path="/test-requests/print/:id" element={<ProtectedPrintRoute><TestRequestPrint /></ProtectedPrintRoute>} />
        <Route path="/test-requests/quotation/:id" element={<ProtectedPrintRoute><QuotationPrint /></ProtectedPrintRoute>} />
        <Route path="/test-requests/audit-quotation/print/:id" element={<ProtectedPrintRoute><AuditQuotationPrint /></ProtectedPrintRoute>} />
        <Route path="/test-reports/print/:id" element={<ProtectedPrintRoute><TestReportPrint /></ProtectedPrintRoute>} />
        <Route path="/reports" element={<ProtectedRoute><PlaceholderPage title="Reports Directory" /></ProtectedRoute>} />
        <Route path="/invoices" element={<ProtectedRoute><Invoices /></ProtectedRoute>} />
        <Route path="/nabl-technical" element={<ProtectedRoute><NablTechnicalRecords /></ProtectedRoute>} />
        <Route path="/nabl-technical/category/:categoryId" element={<ProtectedRoute><NablTechnicalRecords /></ProtectedRoute>} />
        <Route path="/nabl-technical/form/:formKey" element={<ProtectedRoute><NablTechnicalRecords /></ProtectedRoute>} />
        <Route path="/nabl-technical/environment-record" element={<ProtectedRoute><EnvironmentRecord /></ProtectedRoute>} />
        <Route path="/nabl-technical/housekeeping" element={<ProtectedRoute><HousekeepingRecord /></ProtectedRoute>} />
        <Route path="/nabl-technical/fire-fighting" element={<ProtectedRoute><FireFightingRecord /></ProtectedRoute>} />
        <Route path="/nabl-technical/first-aid" element={<ProtectedRoute><FirstAidRecord /></ProtectedRoute>} />
        <Route path="/nabl-technical/accidental-report" element={<ProtectedRoute><AccidentalReport /></ProtectedRoute>} />
        <Route path="/nabl-technical/list-of-equipment" element={<ProtectedRoute><ListOfEquipment /></ProtectedRoute>} />
        <Route path="/nabl-quality" element={<ProtectedRoute><NablTechnicalRecords /></ProtectedRoute>} />
        <Route path="/nabl-quality/category/:categoryId" element={<ProtectedRoute><NablTechnicalRecords /></ProtectedRoute>} />
        <Route path="/nabl-quality/form/:formKey" element={<ProtectedRoute><NablTechnicalRecords /></ProtectedRoute>} />
        <Route path="/nabl-quality/risk-assessment-impartiality" element={<ProtectedRoute><RiskAssessmentImpartiality /></ProtectedRoute>} />
        <Route path="/nabl-quality/risk-assessment" element={<ProtectedRoute><RiskAssessment /></ProtectedRoute>} />
        <Route path="/nabl-quality/declaration-confidentiality" element={<ProtectedRoute><DeclarationConfidentiality /></ProtectedRoute>} />
        <Route path="/nabl-quality/scope-of-testing" element={<ProtectedRoute><ScopeOfTesting /></ProtectedRoute>} />
        <Route path="/nabl-quality/5-2-f-01" element={<ProtectedRoute><NablQuality52Form formKey="nabl_5_2_f_01" formatNo="5.2 F-01" docNo="JLT/ 5.2 F-01" defaultTitle="ORGANIZATION & MANAGEMENT STRUCTURE" /></ProtectedRoute>} />
        <Route path="/nabl-quality/5-2-f-03" element={<ProtectedRoute><NablQuality52Form formKey="nabl_5_2_f_03" formatNo="5.2 F-03" docNo="JLT/ 5.2 F-03" defaultTitle="QUALITY RECORD 5.2 F-03" /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-01" element={<ProtectedRoute><CompetenceCriteria62F01 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-02" element={<ProtectedRoute><ExistingStaffList62F02 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-03" element={<ProtectedRoute><CompetenceMatrix62F03 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-04" element={<ProtectedRoute><SkillMatrix62F04 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-06" element={<ProtectedRoute><InductionTraining62F06 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-07" element={<ProtectedRoute><JobDescription62F07 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-09" element={<ProtectedRoute><TrainingCalendar62F09 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-10" element={<ProtectedRoute><OfficeCircular62F10 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-11" element={<ProtectedRoute><TrainingRecord62F11 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-13" element={<ProtectedRoute><TrainingEffectiveness62F13 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-14" element={<ProtectedRoute><TrainingFeedback62F14 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-16" element={<ProtectedRoute><AuthorizationRecord62F16 /></ProtectedRoute>} />
        <Route path="/nabl-quality/6-2-f-17" element={<ProtectedRoute><IndividualTraining62F17 /></ProtectedRoute>} />
        {[
          { num: '05', title: 'Laboratory Personnel Record' },
          { num: '08', title: 'Training Need identification/Gap Analysis' },
          { num: '12', title: 'Training Effectiveness Evaluation' },
          { num: '15', title: 'Technical Competence Evaluation Form' }
        ].map(({ num, title }) => (
          <Route
            key={`6-2-f-${num}`}
            path={`/nabl-quality/6-2-f-${num}`}
            element={
              <ProtectedRoute>
                <NablQuality52Form
                  formKey={`nabl_6_2_f_${num}`}
                  formatNo={`6.2 F-${num}`}
                  docNo={`JLT/ 6.2 F-${num}`}
                  defaultTitle={title.toUpperCase()}
                />
              </ProtectedRoute>
            }
          />
        ))}
        <Route path="/dispatch" element={<ProtectedRoute><PlaceholderPage title="Dispatch Directory" /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><PlaceholderPage title="Settings Directory" /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/manage-blogs" element={<ProtectedRoute><BlogManagement /></ProtectedRoute>} />

        {/* Catch-all fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

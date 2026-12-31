export const NABL_CATEGORIES = [
  {
    id: '6.3',
    formatNo: '6.3',
    title: 'Facility & Environmental Conditions',
    description: 'ISO/IEC 17025:2017 Clause 6.3 Facility, Environment & Safety Records',
    color: '#059669',
    bg: '#ecfdf5',
    border: '#a7f3d0',
    forms: [
      {
        key: 'env',
        title: 'Environment Record',
        formatNo: '6.3 F - 01',
        docNo: 'JLT/ 6.3 F-01',
        route: '/nabl-technical/environment-record',
        description: 'Laboratory environmental conditions, temperature, and humidity monitoring log.',
        color: '#059669',
        bg: '#ecfdf5',
        border: '#a7f3d0'
      },
      {
        key: 'housekeeping',
        title: 'House Keeping',
        formatNo: '6.3 F - 02',
        docNo: 'JLT/ 6.3 F-02',
        route: '/nabl-technical/housekeeping',
        description: 'Daily laboratory cleanliness, sanitization, and workspace maintenance checklist.',
        color: '#0284c7',
        bg: '#e0f2fe',
        border: '#bae6fd'
      },
      {
        key: 'fire',
        title: 'Fire Fighting Record',
        formatNo: '6.3 F - 04',
        docNo: 'JLT/ 6.3 F-04',
        route: '/nabl-technical/fire-fighting',
        description: 'Fire extinguisher inspection, safety drill, and emergency equipment log.',
        color: '#dc2626',
        bg: '#fef2f2',
        border: '#fecaca'
      },
      {
        key: 'firstaid',
        title: 'First Aid Record',
        formatNo: '6.3 F - 05',
        docNo: 'JLT/ 6.3 F-05',
        route: '/nabl-technical/first-aid',
        description: 'First aid kit inventory, replenishment, and medical assistance register.',
        color: '#d97706',
        bg: '#fffbeb',
        border: '#fde68a'
      },
      {
        key: 'accident',
        title: 'Accident History',
        formatNo: '6.3 F - 06',
        docNo: 'JLT/ 6.3 F-06',
        route: '/nabl-technical/accidental-report',
        description: 'Laboratory incident, near-miss, and corrective action tracking register.',
        color: '#7c3aed',
        bg: '#f5f3ff',
        border: '#ddd6fe'
      }
    ]
  },
  {
    id: '6.4',
    formatNo: '6.4',
    title: 'Equipment',
    description: 'ISO/IEC 17025:2017 Clause 6.4 Equipment & Calibration Records',
    color: '#0284c7',
    bg: '#e0f2fe',
    border: '#bae6fd',
    forms: [
      {
        key: 'equip_list',
        title: 'List of Equipment',
        formatNo: '6.4 F - 01',
        docNo: 'JLT/ 6.4 F-01',
        route: '/nabl-technical/list-of-equipment',
        description: 'Master register of laboratory instruments, calibration certificates, and validity.',
        color: '#0284c7',
        bg: '#e0f2fe',
        border: '#bae6fd'
      }
    ]
  },
  {
    id: '6.2',
    formatNo: '6.2',
    title: 'Personnel',
    description: 'ISO/IEC 17025:2017 Clause 6.2 Personnel Records (6.2 F-01 to 6.2 F-17)',
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#ddd6fe',
    forms: [
      'Competence Criteria for recruitment',
      'Existing Staff List',
      'Competence Level Matrix of Personnel',
      'Skill Level Matrix of Personnel',
      'Laboratory Personnel Record',
      'Induction Training',
      'Job description',
      'Training Need identification/Gap Analysis',
      'Training Calendar',
      'Office Circular',
      'Training Record',
      'Training Effectiveness Evaluation',
      'Training Effectiveness Evaluation Form',
      'Training Feedback',
      'Technical Competence Evaluation Form',
      'Authorization Record',
      'Individual Training Record'
    ].map((title, i) => {
      const num = String(i + 1).padStart(2, '0');
      return {
        key: `nabl_6_2_f_${num}`,
        title,
        formatNo: `6.2 F - ${num}`,
        docNo: `JLT/ 6.2 F-${num}`,
        route: `/nabl-quality/6-2-f-${num}`,
        description: `${title} (${`6.2 F-${num}`}).`,
        color: '#7c3aed',
        bg: '#f5f3ff',
        border: '#ddd6fe'
      };
    })
  }
];

const RECORDS_PREFIX = 'jlt_nabl_records_';

export const NABL_QUALITY_CATEGORIES = [
  {
    id: '4.1',
    formatNo: '4.1',
    title: 'Impartiality',
    description: 'ISO/IEC 17025:2017 Clause 4.1 Impartiality & Risk Assessment',
    color: '#2563eb',
    bg: '#eff6ff',
    border: '#bfdbfe',
    forms: [
      {
        key: 'risk_impartiality',
        title: 'Risk Assessment for Impartiality',
        formatNo: '4.1 F - 01',
        docNo: 'JLT/ 4.1 F-01',
        route: '/nabl-quality/risk-assessment-impartiality',
        description: 'Risk assessment register for impartiality threats, likelihood, impact, and control measures.',
        color: '#2563eb',
        bg: '#eff6ff',
        border: '#bfdbfe'
      },
      {
        key: 'risk_assessment',
        title: 'Risk Assessment',
        formatNo: '4.1 F - 02',
        docNo: 'JLT/ 4.1 F-02',
        route: '/nabl-quality/risk-assessment',
        description: 'General risk assessment register for threats, attributes, magnitude, significance, and mitigation plans.',
        color: '#2563eb',
        bg: '#eff6ff',
        border: '#bfdbfe'
      }
    ]
  },
  {
    id: '4.2',
    formatNo: '4.2',
    title: 'Confidentiality',
    description: 'ISO/IEC 17025:2017 Clause 4.2 Confidentiality & Ethical Practices',
    color: '#059669',
    bg: '#ecfdf5',
    border: '#a7f3d0',
    forms: [
      {
        key: 'declaration_confidentiality',
        title: 'Declaration Statement & Oath of Confidentiality',
        formatNo: '4.2 F - 01',
        docNo: 'JLT/ 4.2 F-01',
        route: '/nabl-quality/declaration-confidentiality',
        description: 'Employee declaration statement and oath of confidentiality, impartiality, operational integrity and ethical practices.',
        color: '#059669',
        bg: '#ecfdf5',
        border: '#a7f3d0'
      }
    ]
  },
  {
    id: '5.2',
    formatNo: '5.2',
    title: 'Scope of Testing',
    description: 'ISO/IEC 17025:2017 Clause 5.2 Structural & Scope of Testing',
    color: '#0284c7',
    bg: '#e0f2fe',
    border: '#bae6fd',
    forms: [
      {
        key: 'nabl_5_2_f_01',
        title: 'Organization & Management Structure',
        formatNo: '5.2 F - 01',
        docNo: 'JLT/ 5.2 F-01',
        route: '/nabl-quality/5-2-f-01',
        description: 'Organization and management structure record.',
        color: '#0284c7',
        bg: '#e0f2fe',
        border: '#bae6fd'
      },
      {
        key: 'scope_of_testing',
        title: 'Scope of Testing',
        formatNo: '5.2 F - 02',
        docNo: 'JLT/ 5.2 F-02',
        route: '/nabl-quality/scope-of-testing',
        description: 'Complete laboratory scope of testing, test methods, ranges, and measurement uncertainty.',
        color: '#0284c7',
        bg: '#e0f2fe',
        border: '#bae6fd'
      },
      {
        key: 'nabl_5_2_f_03',
        title: 'Quality Record 5.2 F-03',
        formatNo: '5.2 F - 03',
        docNo: 'JLT/ 5.2 F-03',
        route: '/nabl-quality/5-2-f-03',
        description: 'ISO/IEC 17025:2017 Clause 5.2 F-03 record.',
        color: '#0284c7',
        bg: '#e0f2fe',
        border: '#bae6fd'
      }
    ]
  },
  {
    id: '6.2',
    formatNo: '6.2',
    title: 'Personnel',
    description: 'ISO/IEC 17025:2017 Clause 6.2 Personnel Records (6.2 F-01 to 6.2 F-17)',
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#ddd6fe',
    forms: [
      'Competence Criteria for recruitment',
      'Existing Staff List',
      'Competence Level Matrix of Personnel',
      'Skill Level Matrix of Personnel',
      'Laboratory Personnel Record',
      'Induction Training',
      'Job description',
      'Training Need identification/Gap Analysis',
      'Training Calendar',
      'Office Circular',
      'Training Record',
      'Training Effectiveness Evaluation',
      'Training Effectiveness Evaluation Form',
      'Training Feedback',
      'Technical Competence Evaluation Form',
      'Authorization Record',
      'Individual Training Record'
    ].map((title, i) => {
      const num = String(i + 1).padStart(2, '0');
      return {
        key: `nabl_6_2_f_${num}`,
        title,
        formatNo: `6.2 F - ${num}`,
        docNo: `JLT/ 6.2 F-${num}`,
        route: `/nabl-quality/6-2-f-${num}`,
        description: `${title} (${`6.2 F-${num}`}).`,
        color: '#7c3aed',
        bg: '#f5f3ff',
        border: '#ddd6fe'
      };
    })
  }
];

export const getSavedRecords = (formKey) => {
  try {
    const raw = localStorage.getItem(`${RECORDS_PREFIX}${formKey}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveFormRecord = (formKey, record) => {
  const existing = getSavedRecords(formKey);
  const now = new Date().toISOString();
  const id = record.id || `${formKey}_${Date.now()}`;
  const updated = existing.some((r) => r.id === id)
    ? existing.map((r) => (r.id === id ? { ...r, ...record, id, updatedAt: now } : r))
    : [{ ...record, id, createdAt: now, updatedAt: now }, ...existing];
  localStorage.setItem(`${RECORDS_PREFIX}${formKey}`, JSON.stringify(updated));
  return id;
};

export const deleteFormRecord = (formKey, recordId) => {
  const existing = getSavedRecords(formKey);
  const filtered = existing.filter((r) => r.id !== recordId);
  localStorage.setItem(`${RECORDS_PREFIX}${formKey}`, JSON.stringify(filtered));
};


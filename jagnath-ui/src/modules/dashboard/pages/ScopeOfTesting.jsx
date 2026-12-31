import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo, FaPlus, FaTrash } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const INITIAL_SECTIONS = [
  {
    id: 'sec_1',
    headerText: 'I',
    product: 'Ground Water / Surface Water / Potable Water / Water for construction purpose / Drinking Water / Irrigation water / Water for Swimming Pool',
    rows: [
      { srNo: '1.', test: 'pH @ °C', method: 'APHA, 24th Edition 2022/4500-H+ B', range: '1 to 13', uncertainty: '± 0.08 @ 7.57' },
      { srNo: '2.', test: 'Temperature', method: 'APHA, 24th Edition 2022/2550B', range: '10-70 °C', uncertainty: '± 7.07 @ 71.2 °C' },
      { srNo: '3.', test: 'Color', method: 'APHA, 24th Edition 2022/ 2120 -B', range: '5-500 CU', uncertainty: '± 3.54 @ 15.33\n± 1.89 @ 15.33' },
      { srNo: '4.', test: 'Total solids', method: 'APHA, 24th Edition 2022/ 2540-B', range: '10-5000 mg/L', uncertainty: '± 27.06 @ 805.60' },
      { srNo: '5.', test: 'Total dissolved solids', method: 'APHA, 24th Edition 2022/ 2540-C', range: '10-5000 mg/L', uncertainty: '± 26.77 @ 799.20' },
      { srNo: '6.', test: 'Total Suspended solids', method: 'APHA, 24th Edition 2022/ 2540-D', range: '5-500 mg/L', uncertainty: '± 0.84 @ 6.40' },
      { srNo: '7.', test: 'Chloride as Cl', method: 'APHA, 24th Edition 2022/ 4500 Cl- B', range: '1-2000 mg/L', uncertainty: '± 1.61 @ 41.60' },
      { srNo: '8.', test: 'Sulphate as SO4', method: 'APHA, 24th Edition 2022/4500-SO42-', range: '1-7000 mg/L', uncertainty: '± 7.37 @ 41.66' },
      { srNo: '9.', test: 'Fluoride as F', method: 'APHA, 24th Edition 2022/4500-F- B, D', range: '0.1-10 mg/L', uncertainty: '± 0.02 @ 0.71' },
      { srNo: '10.', test: 'Electrical Conductivity @ °C', method: 'APHA, 24th Edition 2022/2510-B', range: '0.1 mS/cm-200 mS/cm', uncertainty: '± 0.09 @ 2.58' },
      { srNo: '11.', test: 'Turbidity', method: 'APHA, 24th Edition 2022/ 2130-B', range: '1 -1000 NTU', uncertainty: '± 0.35 @ 7.16' },
      { srNo: '12.', test: 'Sodium as Na', method: 'APHA, 24th Edition 2022/3500-Na -B', range: '2-1000 mg/L', uncertainty: '± 3.65 @ 15.2\n± 2.04 @ 23.8' },
      { srNo: '13.', test: 'Potassium as K', method: 'APHA, 24th Edition 2022/3500-K B', range: '1-500 mg/L', uncertainty: '± 0.46 @ 2.88' },
      { srNo: '14.', test: 'Total Hardness as CaCO3', method: 'APHA, 24th Edition 2022/2340-C', range: '1-2000 mg/L', uncertainty: '± 4.48 @ 283.2' },
      { srNo: '15.', test: 'Calcium as Ca', method: 'APHA, 24th Edition 2022/3500-Ca B', range: '1-1000 mg/L', uncertainty: '± 1.32 @ 70.00' },
      { srNo: '16.', test: 'Magnesium as Mg', method: 'APHA, 24th Edition 2022/3500-Mg-B', range: '1-1000 mg/L', uncertainty: '± 0.95 @ 25.27' },
      { srNo: '17.', test: 'Total Alkalinity as CaCO3', method: 'APHA, 24th Edition 2022/2320-B', range: '5-1000 mg/L', uncertainty: '± 5.87 @ 306 tri' },
      { srNo: '18.', test: 'Total Acidity as CaCO3', method: 'APHA, 24th Edition 2022/2310-B', range: '5-1000 mg/L', uncertainty: '± 4.55 @ 80 dup' },
      { srNo: '19.', test: 'Dissolved Oxygen (DO)', method: 'APHA, 24th Edition 2022/4500-B & C', range: '1.0-10.0 mg/L', uncertainty: '± 0.35 @ 6.90 dup' },
      { srNo: '20.', test: 'Iron as Fe', method: 'APHA, 24th Edition 2022/3500-Fe- B', range: '0.1 – 50 mg/L', uncertainty: '± 0.96 @ 7.30' },
      { srNo: '21.', test: 'Hexa valent Chromium as Cr+6', method: 'APHA, 24th Edition 2022/3500-Cr B', range: '0.2-20 mg/L', uncertainty: '± 0.08 @ 1.17' },
      { srNo: '22.', test: 'Phosphate', method: 'APHA, 24th Edition 2022/4500-P', range: '0.1-50 mg/L', uncertainty: '± 0.03 @ 0.55' },
      { srNo: '23.', test: 'Nitrite', method: 'APHA, 24th Edition 2022/4500-NO2-B', range: '0.1-50 mg/L', uncertainty: '± 0.05 @ 0.47' },
      { srNo: '24.', test: 'Reactive Silica as SiO2', method: 'APHA, 24th Edition 2022/ 4500-SiO2-C', range: '1-100 mg/L', uncertainty: '± 0.30 @ 2.23' },
      { srNo: '25.', test: 'Residual Chlorine', method: 'APHA, 24th Edition 2022/ 4500-Cl-B', range: '1-50 mg/L', uncertainty: '± 1.8 @ 6.56\n± 0.79 @ 5.62' },
      { srNo: '26.', test: 'Nitrate', method: 'APHA, 24th Edition 2022/ 4500-NO3-', range: '1 to 50 mg/L', uncertainty: '± 0.30 @ 2.23' },
      { srNo: '27.', test: 'Boron', method: 'IS 3025 (Part 57)-2005 Reaffirmed 2017', range: '1 to 50 mg/L', uncertainty: '± 0.70 @ 2.06' },
      { srNo: '28.', test: 'Organic solids', method: 'IS 3025 (Part 18) -1984 : 1999', range: '1 to 5000 mg/L', uncertainty: '± 3.71 @ 174' },
      { srNo: '29.', test: 'Inorganic solids', method: 'IS 3025 (Part 18) 1984: 1999', range: '1 to 5000 mg/L', uncertainty: '± 5.58 @ 517.6' },
      { srNo: '30.', test: 'Taste', method: 'APHA, 24th Edition 2022/2160-B', range: '-', uncertainty: '-' },
      { srNo: '31.', test: 'Odour', method: 'APHA, 24th Edition 2022/2150-B', range: '-', uncertainty: '-' },
      { srNo: '32.', test: 'Bicarbonate', method: 'APHA, 24th Edition 2022/2320-B', range: '5 to 1000 mg/L', uncertainty: '± 5.87 @ 306' },
      { srNo: '33.', test: 'Boron as B', method: 'APHA, 24th Edition 2022/4500-B', range: '1 to 100 mg/L', uncertainty: '± 0.057 @ 6.7' },
      { srNo: '34.', test: 'Carbonates', method: 'APHA, 24th Edition 2022/2320-B', range: '5 to 1000 mg/L', uncertainty: '± 5.87 @ 306' },
      { srNo: '35.', test: 'Sodium Adsorption Ratio', method: 'IS 11624: 2019', range: '1 to 100 %', uncertainty: '± 0.66 @ 10.23' }
    ]
  },
  {
    id: 'sec_2',
    headerText: 'I   Pollution & Effluents',
    product: 'Waste Water / (Effluent / Sewage)',
    rows: [
      { srNo: '1.', test: 'pH @ °C', method: 'APHA, 24th Edition 2022/4500-H+ B', range: '2 to 12', uncertainty: '± 0.07 @ 7.72' },
      { srNo: '2.', test: 'Temperature', method: 'APHA, 24th Edition 2022/2550B', range: '10-70 °C', uncertainty: '± 1.21 @ 27.28 °C' },
      { srNo: '3.', test: 'Color', method: 'APHA, 24th Edition 2022/ 2120 -B', range: '5-500 CU', uncertainty: '± 2.23 @ 47.33 CU' },
      { srNo: '4.', test: 'Total solids', method: 'APHA, 24th Edition 2022/ 2540-B', range: '5.0-1,00,000 mg/L', uncertainty: '± 27.67 @ 1262.6 mg/L' },
      { srNo: '5.', test: 'Total dissolved solids', method: 'APHA, 24th Edition 2022/ 2540-C', range: '5.0-1,00,000 mg/L', uncertainty: '± 21.41 @ 1033.2 mg/L' },
      { srNo: '6.', test: 'Total Suspended solids', method: 'APHA, 24th Edition 2022/ 2540-D', range: '5-50,000 mg/L', uncertainty: '± 5.61 @ 28.9 mg/L' },
      { srNo: '7.', test: 'Chloride as Cl', method: 'APHA, 24th Edition 2022/ 4500 Cl- B', range: '5-10,000 mg/L', uncertainty: '± 2.0 @ 135.96 mg/L' },
      { srNo: '8.', test: 'Sulphate as SO4', method: 'APHA, 24th Edition 2022/4500-SO42-', range: '5-10,000 mg/L', uncertainty: '± 10.47 @ 171 mg/L' },
      { srNo: '9.', test: 'Fluoride as F', method: 'APHA, 24th Edition 2022/4500-F- B, D', range: '0.1-10 mg/L', uncertainty: '± 0.2 @ 1.53 mg/L' },
      { srNo: '10.', test: 'Electrical Conductivity @ °C', method: 'APHA, 24th Edition 2022/2510-B', range: '0.1 mS/cm-200 mS/cm', uncertainty: '± 0.09 @ 2.58 mS/cm' },
      { srNo: '11.', test: 'Turbidity', method: 'APHA, 24th Edition 2022/ 2130-B', range: '5-1000 NTU', uncertainty: '± 0.7 @ 5.76 NTU' },
      { srNo: '12.', test: 'Sodium as Na', method: 'APHA, 24th Edition 2022/3500-Na -B', range: '5-5000 mg/L', uncertainty: '± 7.4 @ 31.4 mg/L\n± 4.88 @ 48.6 mg/L' },
      { srNo: '13.', test: 'Potassium as K', method: 'APHA, 24th Edition 2022/3500-K B', range: '2-5000 mg/L', uncertainty: '± 1.09 @ 7.2 mg/L' },
      { srNo: '14.', test: 'Chemical Oxygen Demand', method: 'IS 3025 (Part 58)-2006/ Reaffirmed 2017', range: '5-1,00,000 mg/L', uncertainty: '± 67.70 @ 404 mg/L' },
      { srNo: '15.', test: 'Bio Chemical Oxygen Demand @ 27°C for 3 Days', method: 'IS 3025 (Part 44)-1999/ Reaffirmed 2019', range: '2-50,000 mg/L', uncertainty: '± 27.5 @ 143.4 mg/L' },
      { srNo: '16.', test: 'Oil & Grease', method: 'APHA, 24th Edition 2022/5520-B', range: '1-1000 mg/L', uncertainty: '± 1.59 @ 2.27 mg/L' },
      { srNo: '17.', test: 'Ammonical Nitrogen as NH3-N', method: 'APHA, 24th Edition 2022/4500-NH3-B, C', range: '1-1000 mg/L', uncertainty: '± 0.35 @ 9.38 mg/L' },
      { srNo: '18.', test: 'Dissolved Oxygen', method: 'APHA, 24th Edition 2022/4500-B & C', range: '1.0-12.0 mg/L', uncertainty: '± 0.14 @ 6.07 mg/L' },
      { srNo: '19.', test: 'Iron as Fe', method: 'APHA, 24th Edition 2022/3500-Fe- B', range: '0.5 – 50 mg/L', uncertainty: '± 3.6 @ 21.50 mg/L' },
      { srNo: '20.', test: 'Hexavalent Chromium as Cr+6', method: 'APHA, 24th Edition 2022/3500-Cr B', range: '0.2-20 mg/L', uncertainty: '± 0.88 @ 5.39 mg/L\n± 0.59 @ 7.61 mg/L' },
      { srNo: '21.', test: 'Phosphate', method: 'APHA, 24th Edition 2022/4500-P', range: '0.5-50 mg/L', uncertainty: '± 0.5 @ 7.77 mg/L\n± 0.51 @ 13.04 mg/L' },
      { srNo: '22.', test: 'Nitrite', method: 'APHA, 24th Edition 2022/4500-NO2-B', range: '0.1-25 mg/L', uncertainty: '± 0.02 @ 1.15 mg/L' },
      { srNo: '23.', test: 'Residual Chlorine', method: 'APHA, 24th Edition 2022/ 4500-Cl-B', range: '1-100 mg/L', uncertainty: '± 2.52 @ 17.73 mg/L' },
      { srNo: '24.', test: 'Nitrate', method: 'APHA, 24th Edition 2022/ 4500-NO3-', range: '1 to 250 mg/L', uncertainty: '± 3.01 @ 6.25 mg/L' },
      { srNo: '25.', test: 'Sulphide', method: 'APHA, 24th Edition 2022/ 4500-S2- F', range: '1 to 250 mg/L', uncertainty: '± 1.08 @ 6.08 mg/L' },
      { srNo: '26.', test: 'Total Kjeldahl Nitrogen', method: 'APHA, 24th Edition 2022/4500-Norg B', range: '1-1000 mg/L', uncertainty: '± 0.32 @ 10.53 mg/L' },
      { srNo: '27.', test: 'Organic Solids', method: 'APHA 24th Edition (2130-B) Nephelometric Method: 2022', range: '1-10000 mg/L', uncertainty: '± 22.54 @ 299 mg/L' },
      { srNo: '28.', test: 'Inorganic Solids', method: 'APHA, 24th Edition 2022/ 2540-E: 2017', range: '1-10000 mg/L', uncertainty: '± 9.12 @ 931 mg/L' },
      { srNo: '29.', test: 'MLVSS (Mixed Liquid Volatile Suspended Solids)', method: 'APHA, 24th Edition 2022/2540-D', range: '5-100000 mg/L', uncertainty: '± 2.99 @ 224.6 mg/L' },
      { srNo: '30.', test: 'Mixed Liquor Suspended Solids (MLSS)', method: 'APHA, 24th Edition 2022/2540-D', range: '5-100000 mg/L', uncertainty: '± 2.99 @ 224.6 mg/L' }
    ]
  },
  {
    id: 'sec_3',
    headerText: 'I   Pollution & Effluents',
    product: 'Waste (Liquid / Slurry / Sludge / Solid / Semi-Solid)',
    rows: [
      { srNo: '1.', test: 'pH @ °C', method: 'SOP for Waste (Liquid/Slurry/ Sludge/Solid/Semi-Solid) & Soil Analysis JLT/SOP-W & S/pH, Issue No. 1 Dated 01/09/2018', range: '1 to 13', uncertainty: '± 0.08 @ 8.33' },
      { srNo: '2.', test: 'Moisture', method: 'SOP for Waste (Liquid/Slurry/ Sludge/Solid/Semi-Solid) & Soil Analysis JLT/SOP-W & S/M, Issue No. 1 Dated 01/09/2018', range: '1 to 50 %', uncertainty: '± 1.19 @ 21.37' },
      { srNo: '3.', test: '% Solid', method: 'SOP for Waste (Liquid/Slurry/ Sludge/Solid/Semi-Solid) & Soil Analysis JLT/SOP-W & S/P/S, Issue No. 1 Dated 01/09/2018', range: '1 to 100 %', uncertainty: '± 1.76 @ 82.91' }
    ]
  },
  {
    id: 'sec_4',
    headerText: 'III   Pollution & Effluents — II Atmospheric Pollution',
    product: 'Ambient Air / Stack Emission / Ambient Noise / Work Environment',
    rows: [
      { srNo: '1.', test: 'Ambient Air — Particulate Matter (PM 2.5)', method: 'SOP for Air Analysis JLT/SOP-AIR/01, Issue No. 1 Dated 01/09/2018', range: '25-500 µg/m³', uncertainty: '± 6.93 @ 36.34' },
      { srNo: '2.', test: 'Ambient Air — Particulate Matter (PM 10)', method: 'IS 5182 (Part-23), 2006/Reaffirmed 2017', range: '25-500 µg/m³', uncertainty: '± 15.58 @ 81.34' },
      { srNo: '3.', test: 'Ambient Air — Sulphur Dioxide as SO2', method: 'IS: 5182, (Part-2), 2001/Reaffirmed 2017', range: '6-100 µg/m³', uncertainty: '± 2.79 @ 14.55\n± 1.26 @ 13.88' },
      { srNo: '4.', test: 'Ambient Air — Nitrogen Dioxide as NO2', method: 'IS: 5182, (Part-6), 2006/Reaffirmed 2017', range: '6-100 µg/m³', uncertainty: '± 3.03 @ 16.74\n± 1.87 @ 16.74' },
      { srNo: '5.', test: 'Ambient Air — Ammonia', method: 'APHA Air- 3rd Edition, 1989 Method 401', range: '5.0 to 100 µg/m³', uncertainty: '± 2.24 @ 11.85\n± 1.94 @ 12.01' },
      { srNo: '6.', test: 'Ambient Air — Chlorine', method: 'IS 5182 (part - 19) - 1982 (Reaffirmed 2014)', range: '5.0 to 100 µg/m³', uncertainty: '± 2.85 @ 13.50\n± 1.32 @ 13.71' },
      { srNo: '7.', test: 'Stack Emission — Particulate Matter as PM', method: 'IS 11255 (Part – 1) 1985/Reaffirmed 2014', range: '1-1000 mg/Nm³', uncertainty: '± 11.45 @ 62.58' },
      { srNo: '8.', test: 'Stack Emission — Sulphur Dioxide as SO2', method: 'IS – 11255 (Part – 2) 1985 /Reaffirmed 2014', range: '6-500 mg/Nm³', uncertainty: '± 2.78 @ 15.71\n± 1.89 @ 15.71' },
      { srNo: '9.', test: 'Stack Emission — Ammonia', method: 'IS 11255 (Part 6)', range: '0.1 – 100 mg/m³', uncertainty: '± 0.92 @ 10.14' },
      { srNo: '10.', test: 'Stack Emission — Temperature', method: 'IS 11255 (Part 3) : 2010', range: '20 – 1000 °C', uncertainty: '± 14.72 @ 151.6' },
      { srNo: '11.', test: 'Stack Emission — Oxides of Nitrogen as NOx', method: 'IS – 11255 (Part – 7:2005)/Reaffirmed 2017', range: '6-500 mg/Nm³', uncertainty: '± 1.82 @ 19.86' },
      { srNo: '12.', test: 'Ambient Noise Level Measurement Leq dB (A)', method: 'IS 9989-1981 (Reaffirmed 2014)', range: '30-130 dB(A)', uncertainty: '± 1.8 @ 74.48' },
      { srNo: '13.', test: 'Source Noise (D. G. Sets)', method: 'IS 4758 – 1968 Reaffirmed 2017', range: '30-130 dB(A)', uncertainty: '± 1.59 @ 84.37' },
      { srNo: '14.', test: 'Work Environment — Illumination By Lux Meter', method: 'IS 6665:2020', range: '1 to 200000 Lux', uncertainty: '± 1.78 @ 11.78' }
    ]
  },
  {
    id: 'sec_5',
    headerText: 'I   Pollution & Effluents',
    product: 'Soil / Sediments',
    rows: [
      { srNo: '1.', test: 'Organic matter', method: 'IS 2720 (Part 22) 1972/Reaffirmed 2015', range: '0.1 - 50 %', uncertainty: '± 0.57 @ 4.96' },
      { srNo: '2.', test: 'Organic Carbon', method: 'IS 2720 (Part 22) 1972/Reaffirmed 2015', range: '0.1 - 50 %', uncertainty: '± 0.53 @ 2.89' },
      { srNo: '3.', test: 'Bulk Density', method: 'SOP for Waste & Soil Analysis JLT/SOP-W & S/BD, Issue No. 1 Dated 01/09/2018', range: '1-10 gm/cm³', uncertainty: '± 0.11 @ 1.85' },
      { srNo: '4.', test: 'Potassium as K', method: 'SOP for Waste & Soil Analysis JLT/SOP-W & S/K, Issue No. 1 Dated 01/09/2018', range: '5-500 mg/kg', uncertainty: '± 5.38 @ 35.40' },
      { srNo: '5.', test: 'Available Phosphorous as P', method: 'SOP for Waste & Soil Analysis JLT/SOP-W & S/P, Issue No. 1 Dated 01/09/2018', range: '0.1 - 100 Kg/Ha', uncertainty: '± 0.04 @ 0.86' },
      { srNo: '6.', test: 'Sodium as Na', method: 'SOP for Waste & Soil Analysis JLT/SOP-W & S/Na, Issue No. 1 Dated 01/09/2018', range: '5-500 mg/kg', uncertainty: '± 4.91 @ 83.20' },
      { srNo: '7.', test: 'Available Chloride as Cl', method: 'SOP for Waste & Soil Analysis JLT/SOP-W & S/Cl, Issue No. 1 Dated 01/09/2018', range: '5-1000 mg/kg', uncertainty: '± 8.24 @ 556.61' },
      { srNo: '8.', test: 'Available Calcium as Ca', method: 'SOP for Waste & Soil Analysis JLT/SOP-W & S/Ca, Issue No. 1 Dated 01/09/2018', range: '5 - 2000 mg/kg', uncertainty: '± 17.56 @ 944.28' },
      { srNo: '9.', test: 'Available Magnesium as Mg', method: 'SOP for Waste & Soil Analysis JLT/SOP-W & S/Mg, Issue No. 1 Dated 01/09/2018', range: '5 - 2000 mg/kg', uncertainty: '± 10.04 @ 598.78' },
      { srNo: '10.', test: 'pH @ °C', method: 'IS : 2720 Part – 26(1987)/ Reaffirmed 2016', range: '1 – 13', uncertainty: '± 0.25 @ 7.59' },
      { srNo: '11.', test: 'Electrical Conductivity @ °C', method: 'IS: 14767-2000 / Reaffirmed 2016', range: '0.1- 200 mS/cm', uncertainty: '± 0.18 @ 2.32' },
      { srNo: '12.', test: 'Available Nitrogen as N', method: 'IS: 14684, 1999/Reaffirmed 2014', range: '5 - 1000 mg/kg', uncertainty: '± 14.57 @ 189.28' },
      { srNo: '13.', test: 'Total Nitrogen as N', method: 'IS: 14684, 1999/Reaffirmed 2014', range: '5 - 1000 mg/kg', uncertainty: '± 15.23 @ 243.04' },
      { srNo: '14.', test: 'Moisture', method: 'SOP for Waste & Soil Analysis JLT/SOP-W & S/M, Issue No. 1 Dated 01/09/2018', range: '1 to 50 %', uncertainty: '± 1.16 @ 17.64' },
      { srNo: '15.', test: 'Cation Exchange Capacity', method: 'IS :2720 (Part 24):1976/ Reaffirmed 2015', range: '1 to 500 per 100 g', uncertainty: '± 0.09 @ 4.71' },
      { srNo: '16.', test: 'Total Soluble Sulphates', method: 'IS :2720 (Part-28):1977/ Reaffirmed 2015', range: '1 to 1000 mg/Kg', uncertainty: '± 0.12 @ 2.52' },
      { srNo: '17.', test: 'Pore Space', method: 'SOP for Waste & Soil Analysis JLT/SOP-S/p-02, Issue No. 1 Dated 01/09/2018', range: '1 to 100 %', uncertainty: '± 1.58 @ 45.41' }
    ]
  }
];

const ScopeOfTesting = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  const [headerMeta, setHeaderMeta] = useState({
    amendmentNo: '03',
    amendmentDate: '10/04/2024',
    issueNo: '01',
    issueDate: '01/09/2018',
    formatNo: '5.2 F-02'
  });

  const [sections, setSections] = useState(() =>
    INITIAL_SECTIONS.map((s) => ({ ...s, rows: s.rows.map((r) => ({ ...r })) }))
  );

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('scope_of_testing').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (Array.isArray(found.sections) && found.sections.length > 0) setSections(found.sections);
      }
    }
  }, [searchParams]);

  const handleRowChange = (secIdx, rowIdx, field, val) => {
    setSections((prev) =>
      prev.map((sec, sI) =>
        sI !== secIdx
          ? sec
          : {
              ...sec,
              rows: sec.rows.map((r, rI) => (rI === rowIdx ? { ...r, [field]: val } : r))
            }
      )
    );
  };

  const handleAddRow = (secIdx) => {
    setSections((prev) =>
      prev.map((sec, sI) =>
        sI !== secIdx
          ? sec
          : {
              ...sec,
              rows: [
                ...sec.rows,
                { srNo: `${sec.rows.length + 1}.`, test: '', method: '', range: '', uncertainty: '' }
              ]
            }
      )
    );
  };

  const handleDeleteRow = (secIdx, rowIdx) => {
    setSections((prev) =>
      prev.map((sec, sI) =>
        sI !== secIdx || sec.rows.length <= 1
          ? sec
          : {
              ...sec,
              rows: sec.rows.filter((_, rI) => rI !== rowIdx).map((r, i) => ({ ...r, srNo: `${i + 1}.` }))
            }
      )
    );
  };

  const handleSave = () => {
    const savedId = saveFormRecord('scope_of_testing', {
      id: recordId,
      title: `Scope of Testing (${headerMeta.formatNo}) — ${new Date().toLocaleDateString()}`,
      headerMeta,
      sections
    });
    setRecordId(savedId);
    setSavedNotice('Scope of Testing saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Reset Scope of Testing to default entries?')) {
      setSections(INITIAL_SECTIONS.map((s) => ({ ...s, rows: s.rows.map((r) => ({ ...r })) })));
    }
  };

  const handlePrintOrPdf = (isPdf = false) => {
    const prevTitle = document.title;
    if (isPdf) document.title = 'Scope_of_Testing_5.2_F-02';
    window.print();
    if (isPdf) setTimeout(() => { document.title = prevTitle; }, 500);
  };

  const handleDownloadBlankForm = () => {
    const prevTitle = document.title;
    document.title = 'Blank_Scope_of_Testing_5.2_F-02';
    setBlankPrintMode(true);
    setTimeout(() => {
      window.print();
      setBlankPrintMode(false);
      document.title = prevTitle;
    }, 150);
  };

  const totalPages = sections.length;

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden; }
          .sot-print-wrapper, .sot-print-wrapper * { visibility: visible; }
          .sot-print-wrapper { position: absolute; left: 0; top: 0; width: 210mm; }
          .sot-page-sheet {
            width: 210mm !important;
            min-height: 292mm !important;
            margin: 0 !important;
            box-shadow: none !important;
            page-break-after: always;
          }
          .sot-page-sheet:last-child { page-break-after: auto; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Toolbar */}
      <div className="no-print" style={{ maxWidth: '210mm', margin: '0 auto 1rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', background: '#fff', padding: '0.75rem 1rem', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button type="button" onClick={() => navigate('/nabl-quality/form/scope_of_testing')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaArrowLeft size={12} /> Back
          </button>
          <button type="button" onClick={() => setIsPreview(!isPreview)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            {isPreview ? <FaEdit size={12} /> : <FaEye size={12} />}
            <span>{isPreview ? 'Edit Mode' : 'Preview'}</span>
          </button>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {savedNotice && (
            <div style={{ position: 'fixed', top: '1.25rem', right: '1.5rem', zIndex: 9999, background: '#059669', color: '#ffffff', padding: '0.75rem 1.25rem', borderRadius: '10px', boxShadow: '0 10px 25px rgba(5, 150, 105, 0.35)', fontWeight: 700, fontSize: '0.88rem' }}>
              ✓ {savedNotice}
            </div>
          )}
          <button type="button" onClick={handleSave} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaSave size={12} /> Save
          </button>
          <button type="button" onClick={handleReset} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaUndo size={12} /> Reset
          </button>
          <button type="button" onClick={() => handlePrintOrPdf(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#059669', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaDownload size={12} /> Download PDF
          </button>
          <button type="button" onClick={handleDownloadBlankForm} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaDownload size={12} /> Blank Form
          </button>
          <button type="button" onClick={() => handlePrintOrPdf(false)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaPrint size={12} /> Print
          </button>
        </div>
      </div>

      {/* Pages */}
      <div className="sot-print-wrapper">
        {sections.map((sec, secIdx) => (
          <div
            key={sec.id}
            className="sot-page-sheet"
            style={{
              width: '210mm',
              minHeight: '292mm',
              margin: '0 auto 1.5rem auto',
              padding: '10mm 10mm',
              backgroundColor: '#ffffff',
              boxShadow: '0 4px 18px rgba(0,0,0,0.08)',
              fontFamily: '"Times New Roman", Times, serif',
              color: '#000000',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              {/* Header */}
              <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', marginBottom: '8px' }}>
                <tbody>
                  <tr>
                    <td rowSpan={5} style={{ width: '42%', border: '1px solid #555555', padding: '4px 8px', textAlign: 'center', verticalAlign: 'middle' }}>
                      <img src="/Images/Navbar_Logo.png" alt="Jagnath Lab Technologies" style={{ width: '92%', maxHeight: '82px', maxWidth: '100%', objectFit: 'contain' }} />
                    </td>
                    <td rowSpan={5} style={{ width: '22%', border: '1px solid #555555', textAlign: 'center', fontWeight: 'bold', fontSize: '1rem' }}>Formats</td>
                    <td style={{ width: '18%', border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Amendment No.</td>
                    <td style={{ width: '18%', border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                      <AutoWrapCell value={headerMeta.amendmentNo} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, amendmentNo: v }))} />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Amendment Date</td>
                    <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                      <AutoWrapCell value={headerMeta.amendmentDate} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, amendmentDate: v }))} />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Issue No.</td>
                    <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                      <AutoWrapCell value={headerMeta.issueNo} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, issueNo: v }))} />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Issue Date</td>
                    <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                      <AutoWrapCell value={headerMeta.issueDate} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, issueDate: v }))} />
                    </td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Format No.</td>
                    <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                      <AutoWrapCell value={headerMeta.formatNo} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, formatNo: v }))} />
                    </td>
                  </tr>
                </tbody>
              </table>

              {secIdx === 0 && (
                <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '1.05rem', marginBottom: '6px' }}>
                  Scope of Testing
                </div>
              )}

              {/* Table */}
              <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.72rem' }}>
                <colgroup>
                  <col style={{ width: '5%' }} />
                  <col style={{ width: '15%' }} />
                  <col style={{ width: '17%' }} />
                  <col style={{ width: '28%' }} />
                  <col style={{ width: '17%' }} />
                  <col style={{ width: '18%' }} />
                </colgroup>
                <thead>
                  <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                    <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Sr.<br />No.</th>
                    <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Product (s) /<br />Material of test</th>
                    <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Specific tests<br />performed</th>
                    <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>* Test Method / Standard against which<br />tests are performed</th>
                    <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Range of Testing<br />/ Limits of<br />detection</th>
                    <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Uncertainty of<br />Measurement (±)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} style={{ border: '1px solid #555555', padding: '2px 6px', fontWeight: 'bold', textAlign: 'center', backgroundColor: '#f8fafc' }}>
                      {sec.headerText}
                    </td>
                  </tr>
                  {sec.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '1.5px 2px', verticalAlign: 'middle' }}>
                        {row.srNo}
                        {!isPreview && !blankPrintMode && (
                          <button type="button" onClick={() => handleDeleteRow(secIdx, rIdx)} className="no-print" title="Remove row" style={{ display: 'block', margin: '1px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}>
                            <FaTrash size={8} />
                          </button>
                        )}
                      </td>
                      {rIdx === 0 && (
                        <td rowSpan={sec.rows.length} style={{ border: '1px solid #555555', padding: '4px', textAlign: 'center', verticalAlign: 'middle', fontWeight: 'bold' }}>
                          <AutoWrapCell
                            value={blankPrintMode ? '' : sec.product}
                            isPreview={isPreview || blankPrintMode}
                            fontSize="0.72rem"
                            onChange={(val) => setSections((prev) => prev.map((s, i) => (i === secIdx ? { ...s, product: val } : s)))}
                          />
                        </td>
                      )}
                      {['test', 'method', 'range', 'uncertainty'].map((field) => (
                        <td key={field} style={{ border: '1px solid #555555', padding: '1.5px 3px', textAlign: 'center', verticalAlign: 'middle' }}>
                          <AutoWrapCell
                            value={blankPrintMode ? '' : row[field]}
                            isPreview={isPreview || blankPrintMode}
                            fontSize="0.7rem"
                            onChange={(val) => handleRowChange(secIdx, rIdx, field, val)}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              {!isPreview && !blankPrintMode && (
                <div className="no-print" style={{ marginTop: '6px' }}>
                  <button type="button" onClick={() => handleAddRow(secIdx)} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', padding: '3px 8px', borderRadius: '5px', border: '1px solid #bbf7d0', background: '#f0fdf4', color: '#15803d', cursor: 'pointer', fontWeight: 600 }}>
                    <FaPlus size={9} /> Add Row
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.68rem', marginTop: '8px' }}>
              <tbody>
                <tr>
                  <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px', width: '70%' }}>Doc No: JLT/ 5.2 F-02</td>
                  <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '30%' }}>Page {secIdx + 1} of {totalPages}</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '33%' }}>Format No. 5.2 F-02</td>
                  <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px' }}>Format: Scope of Testing</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Prepared By: TM</td>
                  <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Approved By: QM</td>
                  <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Issue By/Reviewed By: TM</td>
                </tr>
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
};

export { ScopeOfTesting };
export default ScopeOfTesting;


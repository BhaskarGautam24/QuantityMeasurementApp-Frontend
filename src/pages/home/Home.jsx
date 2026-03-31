import React, { useState } from 'react';
import conversionService from '../../services/conversionService.js';

const LENGTH_UNITS = [
  { label: 'Metres',      value: 'METERS' },
  { label: 'Centimetres', value: 'CENTIMETERS' },
  { label: 'Feet',        value: 'FEET' },
  { label: 'Inches',      value: 'INCHES' },
  { label: 'Yards',       value: 'YARDS' },
];
const TEMP_UNITS = [
  { label: 'Celsius',    value: 'CELSIUS' },
  { label: 'Fahrenheit', value: 'FAHRENHEIT' },
  { label: 'Kelvin',     value: 'KELVIN' },
];
const VOL_UNITS = [
  { label: 'Litres',      value: 'LITRE' },
  { label: 'Millilitres', value: 'MILLILITRE' },
  { label: 'Gallons',     value: 'GALLON' },
];

function getUnits(type) {
  if (type === 'TEMPERATURE') return TEMP_UNITS;
  if (type === 'VOLUME') return VOL_UNITS;
  return LENGTH_UNITS;
}

// ─── Icons matching the screenshots ───────────────────────────────────────
const RulerIcon = ({ active }) => (
  <svg width="40" height="64" viewBox="0 0 40 64" fill="none">
    <rect x="14" y="1" width="12" height="62" rx="3"
      fill={active ? '#e8faf4' : '#f2f2f2'}
      stroke={active ? '#2ec4a9' : '#ccc'} strokeWidth="2"/>
    <line x1="14" y1="12" x2="21" y2="12" stroke={active ? '#2ec4a9' : '#bbb'} strokeWidth="2"/>
    <line x1="14" y1="21" x2="18" y2="21" stroke={active ? '#2ec4a9' : '#bbb'} strokeWidth="1.5"/>
    <line x1="14" y1="30" x2="21" y2="30" stroke={active ? '#2ec4a9' : '#bbb'} strokeWidth="2"/>
    <line x1="14" y1="39" x2="18" y2="39" stroke={active ? '#2ec4a9' : '#bbb'} strokeWidth="1.5"/>
    <line x1="14" y1="48" x2="21" y2="48" stroke={active ? '#2ec4a9' : '#bbb'} strokeWidth="2"/>
  </svg>
);

const ThermoIcon = ({ active }) => (
  <svg width="30" height="64" viewBox="0 0 30 64" fill="none">
    <rect x="11" y="2" width="8" height="38" rx="4"
      fill={active ? '#fff0f0' : '#f2f2f2'}
      stroke={active ? '#e03030' : '#ccc'} strokeWidth="2"/>
    <circle cx="15" cy="50" r="10"
      fill={active ? '#e03030' : '#ddd'}
      stroke={active ? '#e03030' : '#ccc'} strokeWidth="2"/>
    <line x1="5"  y1="16" x2="11" y2="16" stroke={active ? '#e03030' : '#bbb'} strokeWidth="1.5"/>
    <line x1="5"  y1="24" x2="11" y2="24" stroke={active ? '#e03030' : '#bbb'} strokeWidth="1.5"/>
    <line x1="5"  y1="32" x2="11" y2="32" stroke={active ? '#e03030' : '#bbb'} strokeWidth="1.5"/>
    {active && <line x1="15" y1="12" x2="15" y2="40" stroke="#e03030" strokeWidth="3"/>}
  </svg>
);

const BeakerIcon = ({ active }) => (
  <svg width="48" height="60" viewBox="0 0 48 60" fill="none">
    <rect x="8" y="2" width="28" height="46" rx="3"
      fill={active ? '#f0eaff' : '#f2f2f2'}
      stroke={active ? '#8a4fff' : '#ccc'} strokeWidth="2"/>
    <line x1="8"  y1="14" x2="20" y2="14" stroke={active ? '#8a4fff' : '#bbb'} strokeWidth="1.5"/>
    <line x1="8"  y1="24" x2="17" y2="24" stroke={active ? '#8a4fff' : '#bbb'} strokeWidth="1.5"/>
    <line x1="8"  y1="34" x2="20" y2="34" stroke={active ? '#8a4fff' : '#bbb'} strokeWidth="1.5"/>
    <rect x="14" y="48" width="16" height="8" rx="2"
      fill={active ? '#f0eaff' : '#f2f2f2'}
      stroke={active ? '#8a4fff' : '#ccc'} strokeWidth="1.5"/>
    {active && (
      <rect x="10" y="28" width="24" height="18" rx="0"
        fill="#a78bfa" opacity="0.25"/>
    )}
    <circle cx="36" cy="10" r="5" fill={active ? '#8a4fff' : '#ccc'} opacity="0.7"/>
    <circle cx="36" cy="22" r="3" fill={active ? '#8a4fff' : '#ccc'} opacity="0.5"/>
    <circle cx="36" cy="30" r="2" fill={active ? '#8a4fff' : '#ccc'} opacity="0.4"/>
  </svg>
);

const TYPE_OPTIONS = [
  {
    key: 'LENGTH',
    label: 'Length',
    activeColor: '#2ec4a9',
    activeBg: '#edfdf8',
    activeBorder: '#2ec4a9',
    Icon: RulerIcon,
  },
  {
    key: 'TEMPERATURE',
    label: 'Temperature',
    activeColor: '#e03030',
    activeBg: '#fff5f5',
    activeBorder: '#e03030',
    Icon: ThermoIcon,
  },
  {
    key: 'VOLUME',
    label: 'Volume',
    activeColor: '#8a4fff',
    activeBg: '#f5efff',
    activeBorder: '#8a4fff',
    Icon: BeakerIcon,
  },
];

export default function Home() {
  const [selectedType, setSelectedType] = useState('LENGTH');
  const [fromValue, setFromValue]   = useState(1);
  const [fromUnit, setFromUnit]     = useState('METERS');
  const [toUnit, setToUnit]         = useState('CENTIMETERS');
  const [result, setResult]         = useState(100);
  const [errorMsg, setErrorMsg]     = useState('');

  const units = getUnits(selectedType);
  const activeOpt = TYPE_OPTIONS.find(t => t.key === selectedType);

  const doConvert = async (fv, fu, tu, type) => {
    setErrorMsg('');
    if (fu === tu) { setResult(Number(fv)); return; }
    try {
      const res = await conversionService.convert({
        type,
        thisQuantityDTO: { value: Number(fv), unit: fu },
        thatQuantityDTO: { value: 0, unit: tu },
      });
      setResult(res.resultValue);
    } catch {
      setErrorMsg('Conversion failed. Please try again.');
    }
  };

  const selectType = (type) => {
    setSelectedType(type);
    setResult(null);
    setErrorMsg('');
    const u = getUnits(type);
    setFromUnit(u[0].value);
    setToUnit(u[1]?.value || u[0].value);
    setFromValue(1);
  };

  const handleFromValue = (v) => { setFromValue(v); doConvert(v, fromUnit, toUnit, selectedType); };
  const handleFromUnit  = (v) => { setFromUnit(v);  doConvert(fromValue, v, toUnit, selectedType); };
  const handleToUnit    = (v) => { setToUnit(v);    doConvert(fromValue, fromUnit, v, selectedType); };

  return (
    <div style={{ minHeight: '100vh', background: '#eef0f5' }}>
      {/* Blue Banner */}
      <div style={{ background: '#4f6ef7', padding: '28px 40px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: '22px', fontWeight: 400, letterSpacing: '0.01em' }}>
          Welcome To Quantity Measurement
        </h2>
      </div>

      <div style={{ maxWidth: '780px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Type Label */}
        <p style={S.chooseLabel}>CHOOSE TYPE</p>

        {/* Type Cards */}
        <div style={{ display: 'flex', gap: '18px', marginBottom: '40px' }}>
          {TYPE_OPTIONS.map(({ key, label, activeColor, activeBg, activeBorder, Icon }) => {
            const active = selectedType === key;
            return (
              <div
                key={key}
                onClick={() => selectType(key)}
                style={{
                  flex: 1, cursor: 'pointer', borderRadius: '14px',
                  background: active ? activeBg : '#fff',
                  border: `2px solid ${active ? activeBorder : '#e5e7eb'}`,
                  padding: '28px 16px 20px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px',
                  transition: 'all 0.2s',
                  boxShadow: active ? `0 2px 12px ${activeBorder}22` : '0 1px 3px rgba(0,0,0,0.06)',
                }}
              >
                <Icon active={active} />
                <span style={{
                  fontSize: '15px', fontWeight: active ? 700 : 500,
                  color: active ? activeColor : '#aaa',
                }}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* FROM / TO row */}
        <div style={{ display: 'flex', gap: '20px' }}>
          {/* FROM */}
          <div style={S.box}>
            <span style={S.boxLabel}>FROM</span>
            <input
              type="number"
              value={fromValue}
              onChange={e => handleFromValue(e.target.value)}
              style={S.bigInput}
            />
            <div style={S.divider} />
            <select value={fromUnit} onChange={e => handleFromUnit(e.target.value)} style={S.select}>
              {units.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
            </select>
          </div>

          {/* TO */}
          <div style={S.box}>
            <span style={S.boxLabel}>TO</span>
            <input
              type="number"
              value={result ?? ''}
              readOnly
              style={{ ...S.bigInput, color: '#333' }}
            />
            <div style={S.divider} />
            <select value={toUnit} onChange={e => handleToUnit(e.target.value)} style={S.select}>
              {units.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
            </select>
          </div>
        </div>

        {errorMsg && <div style={S.error}>{errorMsg}</div>}
      </div>
    </div>
  );
}

const S = {
  chooseLabel: {
    fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em',
    color: '#666', marginBottom: '16px',
  },
  box: {
    flex: 1, background: '#fff', borderRadius: '12px',
    padding: '20px 22px 16px', boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
  },
  boxLabel: {
    display: 'block', fontSize: '11px', fontWeight: 700,
    letterSpacing: '0.1em', color: '#999', marginBottom: '10px',
  },
  bigInput: {
    border: 'none', outline: 'none', fontSize: '32px', fontWeight: 600,
    color: '#111', width: '100%', background: 'transparent',
    padding: '0', display: 'block',
  },
  divider: { height: '1px', background: '#eee', margin: '12px 0' },
  select: {
    border: 'none', outline: 'none', fontSize: '14px', color: '#888',
    background: 'transparent', cursor: 'pointer', width: '100%',
    appearance: 'auto',
  },
  error: {
    marginTop: '16px', background: '#fef2f2', color: '#dc2626',
    padding: '10px 16px', borderRadius: '8px', fontSize: '14px',
  },
};

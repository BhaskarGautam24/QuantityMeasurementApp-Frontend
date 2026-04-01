import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService.js';

const CARDS = [
  {
    key: 'conversion',
    route: '/conversion',
    title: 'Conversion',
    subtitle: 'Instantly switch between any units.',
    color: '#2ec4a9',
    lightBg: '#edfdf8',
    border: '#2ec4a9',
    shadow: 'rgba(46,196,169,0.25)',
    badge: 'Length · Temp · Volume',
    icon: (active) => (
      <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
        {/* Arrow left-right */}
        <circle cx="31" cy="31" r="30" fill={active ? '#d0f5ee' : '#f0faf8'} stroke={active ? '#2ec4a9' : '#c8ede7'} strokeWidth="1.5"/>
        {/* Ruler body */}
        <rect x="14" y="20" width="34" height="14" rx="3"
          fill={active ? '#2ec4a9' : '#a8ddd5'} />
        {/* Ruler ticks */}
        <line x1="20" y1="20" x2="20" y2="26" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="25" y1="20" x2="25" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="30" y1="20" x2="30" y2="27" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="35" y1="20" x2="35" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="40" y1="20" x2="40" y2="26" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        {/* Arrows below ruler */}
        <path d="M18 40 L26 36 L26 38 L36 38 L36 36 L44 40 L36 44 L36 42 L26 42 L26 44 Z"
          fill={active ? '#2ec4a9' : '#a8ddd5'} />
      </svg>
    ),
  },
  {
    key: 'operations',
    route: '/operations',
    title: 'Operations',
    subtitle: 'Calculate across quantity types.',
    color: '#6366f1',
    lightBg: '#eef2ff',
    border: '#6366f1',
    shadow: 'rgba(99,102,241,0.25)',
    badge: '+ − × ÷',
    icon: (active) => (
      <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
        <circle cx="31" cy="31" r="30" fill={active ? '#dfe0fc' : '#f1f2fe'} stroke={active ? '#6366f1' : '#c7c8f7'} strokeWidth="1.5"/>
        {/* Four quadrant symbols */}
        {/* Plus top-left */}
        <rect x="11" y="11" width="18" height="18" rx="4" fill={active ? '#6366f1' : '#a5a6ef'}/>
        <line x1="20" y1="15" x2="20" y2="25" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="15" y1="20" x2="25" y2="20" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Minus top-right */}
        <rect x="33" y="11" width="18" height="18" rx="4" fill={active ? '#6366f1' : '#a5a6ef'}/>
        <line x1="37" y1="20" x2="47" y2="20" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Multiply bottom-left */}
        <rect x="11" y="33" width="18" height="18" rx="4" fill={active ? '#6366f1' : '#a5a6ef'}/>
        <line x1="15" y1="37" x2="25" y2="47" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="25" y1="37" x2="15" y2="47" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Divide bottom-right */}
        <rect x="33" y="33" width="18" height="18" rx="4" fill={active ? '#6366f1' : '#a5a6ef'}/>
        <circle cx="42" cy="38" r="2" fill="white"/>
        <line x1="37" y1="42" x2="47" y2="42" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="42" cy="46" r="2" fill="white"/>
      </svg>
    ),
  },
  {
    key: 'history',
    route: '/history',
    title: 'History',
    subtitle: 'Every action, saved & searchable.',
    color: '#f59e0b',
    lightBg: '#fffbeb',
    border: '#f59e0b',
    shadow: 'rgba(245,158,11,0.25)',
    badge: 'All Records',
    icon: (active) => (
      <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
        <circle cx="31" cy="31" r="30" fill={active ? '#fde9b0' : '#fef9ea'} stroke={active ? '#f59e0b' : '#f8d97a'} strokeWidth="1.5"/>
        {/* Clock face */}
        <circle cx="31" cy="31" r="17" fill="white" stroke={active ? '#f59e0b' : '#f8d97a'} strokeWidth="2"/>
        {/* Hour markers */}
        <line x1="31" y1="16" x2="31" y2="19" stroke={active ? '#f59e0b' : '#f8d97a'} strokeWidth="2" strokeLinecap="round"/>
        <line x1="31" y1="43" x2="31" y2="46" stroke={active ? '#f59e0b' : '#f8d97a'} strokeWidth="2" strokeLinecap="round"/>
        <line x1="16" y1="31" x2="19" y2="31" stroke={active ? '#f59e0b' : '#f8d97a'} strokeWidth="2" strokeLinecap="round"/>
        <line x1="43" y1="31" x2="46" y2="31" stroke={active ? '#f59e0b' : '#f8d97a'} strokeWidth="2" strokeLinecap="round"/>
        {/* Clock hands */}
        <line x1="31" y1="31" x2="31" y2="21" stroke={active ? '#f59e0b' : '#c8a84b'} strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="31" y1="31" x2="39" y2="36" stroke={active ? '#f59e0b' : '#c8a84b'} strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="31" cy="31" r="2.5" fill={active ? '#f59e0b' : '#c8a84b'}/>
        {/* History arc arrow */}
        <path d="M14 31 A17 17 0 0 1 31 14" stroke={active ? '#f59e0b' : '#f8d97a'} strokeWidth="2" fill="none" strokeDasharray="4 3"/>
        <polygon points="14,31 10,27 10,35" fill={active ? '#f59e0b' : '#f8d97a'}/>
      </svg>
    ),
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);
  const name = authService.getUserName();

  return (
    <div style={{ minHeight: '100vh', background: '#eef0f5' }}>
      {/* Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #4f6ef7 0%, #6366f1 100%)',
        padding: '36px 40px 40px',
        textAlign: 'center',
      }}>
        <h2 style={{ color: '#fff', fontSize: '26px', fontWeight: 400, margin: 0 }}>
          Welcome To Quantity Measurement
        </h2>
        {name && (
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '8px', fontSize: '15px', margin: '8px 0 0' }}>
            Hello, <strong>{name}</strong>! What would you like to do today?
          </p>
        )}
      </div>

      {/* Cards */}
      <div style={{
        maxWidth: '960px',
        margin: '0 auto',
        padding: '52px 24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '28px',
      }}>
        {CARDS.map(({ key, route, title, subtitle, color, lightBg, border, shadow, badge, icon }) => {
          const isHovered = hovered === key;
          return (
            <div
              key={key}
              onClick={() => navigate(route)}
              onMouseEnter={() => setHovered(key)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: isHovered ? lightBg : '#fff',
                border: `2px solid ${isHovered ? border : '#e5e7eb'}`,
                borderRadius: '22px',
                padding: '36px 24px 28px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px',
                transition: 'all 0.25s ease',
                boxShadow: isHovered ? `0 14px 40px ${shadow}` : '0 2px 8px rgba(0,0,0,0.06)',
                transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                userSelect: 'none',
              }}
            >
              {/* Icon */}
              <div style={{ transition: 'transform 0.25s ease', transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}>
                {icon(isHovered)}
              </div>

              {/* Title */}
              <h3 style={{
                fontSize: '20px', fontWeight: 700, margin: 0,
                color: isHovered ? color : '#1a1a2e',
                transition: 'color 0.2s',
                letterSpacing: '-0.01em',
              }}>
                {title}
              </h3>

              {/* Subtitle */}
              <p style={{
                fontSize: '13px', color: '#888', textAlign: 'center',
                lineHeight: '1.65', margin: 0,
              }}>
                {subtitle}
              </p>

              {/* Badge */}
              <div style={{
                background: isHovered ? lightBg : '#f3f4f6',
                border: `1px solid ${isHovered ? border : '#e5e7eb'}`,
                borderRadius: '20px',
                padding: '5px 16px',
                fontSize: '12px',
                fontWeight: 600,
                color: isHovered ? color : '#888',
                letterSpacing: '0.04em',
                transition: 'all 0.2s',
              }}>
                {badge}
              </div>

              {/* Go button */}
              <div style={{
                marginTop: '4px',
                width: '42px', height: '42px', borderRadius: '50%',
                background: isHovered ? color : '#f0f1f3',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.25s ease',
                boxShadow: isHovered ? `0 4px 14px ${shadow}` : 'none',
                transform: isHovered ? 'scale(1.1)' : 'scale(1)',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6"
                    stroke={isHovered ? '#fff' : '#bbb'}
                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

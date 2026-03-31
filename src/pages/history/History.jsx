import React, { useState, useEffect } from 'react';
import conversionService from '../../services/conversionService.js';

// Mirrors Angular's extractFrom helper
function extractFrom(resultString) {
  if (!resultString) return '';
  return resultString.split('→')[0]?.trim() || resultString;
}

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mirrors Angular's ngOnInit
  useEffect(() => {
    conversionService.getHistory()
      .then(data => { setHistory(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#f0f0f0' }}>
      <div style={{ background: '#5b6ef5', padding: '28px 40px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: '22px', fontWeight: 500 }}>Conversion History</h2>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
        {loading && (
          <div style={styles.emptyBox}>Loading history...</div>
        )}

        {!loading && history.length === 0 && (
          <div style={styles.emptyBox}>
            <p>No conversions yet. Start converting on the Home or Conversion page!</p>
          </div>
        )}

        {!loading && history.length > 0 && (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr style={{ background: '#f7f8ff' }}>
                  <th style={styles.th}>#</th>
                  <th style={styles.th}>From</th>
                  <th style={styles.th}>To Unit</th>
                  <th style={styles.th}>Result</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, i) => (
                  <tr key={i}>
                    <td style={styles.td}>{i + 1}</td>
                    <td style={styles.td}>{extractFrom(item.resultString)}</td>
                    <td style={styles.td}>{item.unit}</td>
                    <td style={{ ...styles.td, fontWeight: 700, color: '#5b6ef5' }}>{item.resultValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  emptyBox: { textAlign: 'center', padding: '40px', color: '#888', background: '#fff', borderRadius: '10px', fontSize: '15px' },
  tableWrap: { background: '#fff', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '14px 20px', fontSize: '13px', fontWeight: 600, color: '#888', letterSpacing: '0.04em', borderBottom: '1px solid #eee' },
  td: { padding: '14px 20px', fontSize: '14px', color: '#444', borderBottom: '1px solid #f5f5f5' },
};

import { useState } from 'react';

const subjects = ['math', 'science', 'english', 'history', 'computer'];
const empty = {
  name: '',
  math: '',
  science: '',
  english: '',
  history: '',
  computer: '',
};

function getGrade(avg: number) {
  if (avg >= 85) return 'A';
  if (avg >= 70) return 'B';
  if (avg >= 55) return 'C';
  if (avg >= 40) return 'D';
  return 'F';
}

export default function App() {
  const [students, setStudents] = useState([{ ...empty }]);
  const [results, setResults] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  const update = (i: number, field: string, value: string) => {
    const updated = [...students];
    (updated[i] as any)[field] = value;
    setStudents(updated);
  };

  const analyze = () => {
    const analyzed = students.map((s) => {
      const scores = subjects.map((sub) => parseFloat((s as any)[sub]) || 0);
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      return {
        ...s,
        average: avg.toFixed(2),
        grade: getGrade(avg),
        status: avg >= 40 ? 'Pass' : 'Fail',
      };
    });

    const avgs = analyzed.map((s) => parseFloat(s.average));
    setResults(analyzed);
    setStats({
      total: analyzed.length,
      passed: analyzed.filter((s) => s.status === 'Pass').length,
      failed: analyzed.filter((s) => s.status === 'Fail').length,
      classAvg: (avgs.reduce((a, b) => a + b, 0) / avgs.length).toFixed(2),
      highest: Math.max(...avgs).toFixed(2),
      lowest: Math.min(...avgs).toFixed(2),
    });
  };

  return (
    <div
      style={{
        fontFamily: 'Segoe UI, sans-serif',
        maxWidth: 900,
        margin: '0 auto',
        padding: 24,
      }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
          color: 'white',
          padding: '24px 32px',
          borderRadius: 16,
          marginBottom: 28,
        }}
      >
        <h1 style={{ margin: 0, fontSize: '1.8rem' }}>
          🎓 Student Performance Analyzer
        </h1>
        <p style={{ margin: '6px 0 0', opacity: 0.85 }}>
          Enter student marks and get instant analysis
        </p>
      </div>

      {/* Input Table */}
      <div
        style={{
          background: 'white',
          borderRadius: 14,
          padding: 20,
          boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
          marginBottom: 20,
        }}
      >
        <h2 style={{ marginBottom: 14, color: '#1e293b' }}>
          ✏️ Enter Student Marks
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                <th style={th}>Name</th>
                {subjects.map((s) => (
                  <th key={s} style={th}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={i}>
                  <td style={td}>
                    <input
                      style={inp}
                      placeholder="Student name"
                      value={s.name}
                      onChange={(e) => update(i, 'name', e.target.value)}
                    />
                  </td>
                  {subjects.map((f) => (
                    <td key={f} style={td}>
                      <input
                        style={inp}
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={(s as any)[f]}
                        onChange={(e) => update(i, f, e.target.value)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
          <button
            style={{ ...btn, background: '#10b981' }}
            onClick={() => setStudents([...students, { ...empty }])}
          >
            + Add Student
          </button>
          <button style={{ ...btn, background: '#4f46e5' }} onClick={analyze}>
            Analyze
          </button>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 14,
              marginBottom: 20,
            }}
          >
            {[
              { label: 'Total Students', value: stats.total, color: '#4f46e5' },
              { label: 'Passed', value: stats.passed, color: '#10b981' },
              { label: 'Failed', value: stats.failed, color: '#ef4444' },
              {
                label: 'Class Average',
                value: stats.classAvg + '%',
                color: '#f59e0b',
              },
              {
                label: 'Highest Score',
                value: stats.highest + '%',
                color: '#8b5cf6',
              },
              {
                label: 'Lowest Score',
                value: stats.lowest + '%',
                color: '#64748b',
              },
            ].map((c, i) => (
              <div
                key={i}
                style={{
                  background: 'white',
                  padding: 16,
                  borderRadius: 12,
                  borderLeft: `4px solid ${c.color}`,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                }}
              >
                <div style={{ fontSize: 12, color: '#94a3b8' }}>{c.label}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: c.color }}>
                  {c.value}
                </div>
              </div>
            ))}
          </div>

          {/* Results Table */}
          <div
            style={{
              background: 'white',
              borderRadius: 14,
              padding: 20,
              boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
            }}
          >
            <h2 style={{ marginBottom: 14 }}>📊 Results</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc' }}>
                    {[
                      'Name',
                      'Math',
                      'Science',
                      'English',
                      'History',
                      'Computer',
                      'Average',
                      'Grade',
                      'Status',
                    ].map((h) => (
                      <th key={h} style={th}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((s, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      {[
                        'name',
                        'math',
                        'science',
                        'english',
                        'history',
                        'computer',
                        'average',
                        'grade',
                      ].map((k) => (
                        <td key={k} style={td}>
                          {(s as any)[k]}
                        </td>
                      ))}
                      <td style={td}>
                        <span
                          style={{
                            padding: '3px 10px',
                            borderRadius: 99,
                            fontSize: 12,
                            fontWeight: 600,
                            background:
                              s.status === 'Pass' ? '#dcfce7' : '#fee2e2',
                            color: s.status === 'Pass' ? '#166534' : '#991b1b',
                          }}
                        >
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const th: any = {
  padding: '10px 8px',
  textAlign: 'left',
  fontWeight: 600,
  color: '#475569',
  fontSize: 13,
};
const td: any = { padding: '8px', borderBottom: '1px solid #f1f5f9' };
const inp: any = {
  width: '100%',
  padding: '7px 10px',
  border: '1px solid #e2e8f0',
  borderRadius: 6,
  fontSize: 13,
  outline: 'none',
};
const btn: any = {
  padding: '10px 22px',
  border: 'none',
  borderRadius: 8,
  color: 'white',
  fontWeight: 600,
  cursor: 'pointer',
  fontSize: 14,
};

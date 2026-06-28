import { useState } from "react";

function getGrade(avg: number) {
  if (avg >= 85) return "A";
  if (avg >= 70) return "B";
  if (avg >= 55) return "C";
  if (avg >= 40) return "D";
  return "F";
}

export default function App() {
  const [subjects, setSubjects] = useState(["Math", "Science", "English"]);
  const [newSubject, setNewSubject] = useState("");
  const [students, setStudents] = useState([{ name: "" } as any]);
  const [results, setResults] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  const addSubject = () => {
    const s = newSubject.trim();
    if (!s || subjects.includes(s)) return;
    setSubjects([...subjects, s]);
    setStudents(students.map((st: any) => ({ ...st, [s]: "" })));
    setNewSubject("");
  };

  const removeSubject = (sub: string) => {
    if (subjects.length === 1) return;
    setSubjects(subjects.filter((s) => s !== sub));
    setStudents(students.map((st: any) => { const n = { ...st }; delete n[sub]; return n; }));
  };

  const updateStudent = (i: number, field: string, value: string) => {
    const updated = [...students];
    updated[i][field] = value;
    setStudents(updated);
  };

  const deleteStudent = (i: number) => {
    if (students.length === 1) return;
    setStudents(students.filter((_: any, idx: number) => idx !== i));
  };

  const addStudent = () => {
    const empty: any = { name: "" };
    subjects.forEach((s) => (empty[s] = ""));
    setStudents([...students, empty]);
  };

  const analyze = () => {
    const analyzed = students
      .filter((s: any) => s.name.trim() !== "")
      .map((s: any) => {
        const scores = subjects.map((sub) => parseFloat(s[sub]) || 0);
        const avg = scores.reduce((a: number, b: number) => a + b, 0) / scores.length;
        const result: any = { name: s.name, average: avg.toFixed(2), grade: getGrade(avg), status: avg >= 40 ? "Pass" : "Fail" };
        subjects.forEach((sub) => (result[sub] = s[sub] || 0));
        return result;
      });

    const avgs = analyzed.map((s: any) => parseFloat(s.average));
    setResults(analyzed);
    setStats({
      total: analyzed.length,
      passed: analyzed.filter((s: any) => s.status === "Pass").length,
      failed: analyzed.filter((s: any) => s.status === "Fail").length,
      classAvg: avgs.length ? (avgs.reduce((a: number, b: number) => a + b, 0) / avgs.length).toFixed(2) : "0",
      highest: avgs.length ? Math.max(...avgs).toFixed(2) : "0",
      lowest: avgs.length ? Math.min(...avgs).toFixed(2) : "0",
    });
  };

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif", maxWidth: 960, margin: "0 auto", padding: 24 }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", color: "white", padding: "24px 32px", borderRadius: 16, marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: "1.8rem" }}>🎓 Student Performance Analyzer</h1>
        <p style={{ margin: "6px 0 0", opacity: 0.85 }}>Add your own subjects · Enter marks out of 100 · Get instant results</p>
      </div>

      {/* Subject Manager */}
      <div style={{ background: "white", borderRadius: 14, padding: 20, boxShadow: "0 1px 6px rgba(0,0,0,0.08)", marginBottom: 20 }}>
        <h2 style={{ marginBottom: 14, color: "#1e293b" }}>📚 Manage Subjects</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
          {subjects.map((sub) => (
            <div key={sub} style={{ display: "flex", alignItems: "center", gap: 6, background: "#ede9fe", padding: "6px 12px", borderRadius: 99 }}>
              <span style={{ color: "#4f46e5", fontWeight: 600, fontSize: 14 }}>{sub}</span>
              <button onClick={() => removeSubject(sub)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#7c3aed", fontWeight: 700, fontSize: 15, lineHeight: 1, padding: 0 }}>✕</button>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            style={{ padding: "9px 14px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 14, flex: 1, outline: "none" }}
            placeholder="Type a subject name e.g. History, Tamil, Physics..."
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSubject()}
          />
          <button onClick={addSubject}
            style={{ padding: "9px 20px", background: "#4f46e5", color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
            + Add Subject
          </button>
        </div>
      </div>

      {/* Student Marks Table */}
      <div style={{ background: "white", borderRadius: 14, padding: 20, boxShadow: "0 1px 6px rgba(0,0,0,0.08)", marginBottom: 20 }}>
        <h2 style={{ marginBottom: 14, color: "#1e293b" }}>✏️ Enter Marks (out of 100)</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                <th style={th}>Student Name</th>
                {subjects.map((s) => (
                  <th key={s} style={th}>{s}<br /><span style={{ fontSize: 10, color: "#94a3b8" }}>/100</span></th>
                ))}
                <th style={th}>Delete</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s: any, i: number) => (
                <tr key={i}>
                  <td style={td}><input style={inp} placeholder="Name" value={s.name} onChange={(e) => updateStudent(i, "name", e.target.value)} /></td>
                  {subjects.map((f) => (
                    <td key={f} style={td}>
                      <input style={inp} type="number" min="0" max="100" placeholder="0-100" value={s[f] || ""} onChange={(e) => updateStudent(i, f, e.target.value)} />
                    </td>
                  ))}
                  <td style={td}>
                    <button onClick={() => deleteStudent(i)} disabled={students.length === 1}
                      style={{ background: students.length === 1 ? "#f1f5f9" : "#fee2e2", border: "none", borderRadius: 6, padding: "6px 12px", cursor: students.length === 1 ? "not-allowed" : "pointer", color: students.length === 1 ? "#94a3b8" : "#ef4444", fontWeight: 700, fontSize: 16 }}>
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
          <button style={{ padding: "10px 20px", background: "#10b981", color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer" }} onClick={addStudent}>+ Add Student</button>
          <button style={{ padding: "10px 20px", background: "#4f46e5", color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer" }} onClick={analyze}>Analyze</button>
        </div>
      </div>

      {/* Results */}
      {stats && (
        <>
          <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontSize: 14, color: "#1e40af" }}>
            📊 <b>Scoring:</b> Each subject out of 100 · Pass = average 40% or above · {subjects.length} subjects · Total = {subjects.length * 100} marks
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 20 }}>
            {[
              { label: "Total Students", value: stats.total, color: "#4f46e5" },
              { label: "Passed", value: stats.passed, color: "#10b981" },
              { label: "Failed", value: stats.failed, color: "#ef4444" },
              { label: "Class Average", value: stats.classAvg + "%", color: "#f59e0b" },
              { label: "Highest Score", value: stats.highest + "%", color: "#8b5cf6" },
              { label: "Lowest Score", value: stats.lowest + "%", color: "#64748b" },
            ].map((c, i) => (
              <div key={i} style={{ background: "white", padding: 16, borderRadius: 12, borderLeft: `4px solid ${c.color}`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 12, color: "#94a3b8" }}>{c.label}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: c.color }}>{c.value}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "white", borderRadius: 14, padding: 20, boxShadow: "0 1px 6px rgba(0,0,0,0.08)" }}>
            <h2 style={{ marginBottom: 14 }}>📊 Student Results</h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f8fafc" }}>
                    <th style={th}>Name</th>
                    {subjects.map((s) => <th key={s} style={th}>{s}</th>)}
                    <th style={th}>Average %</th>
                    <th style={th}>Grade</th>
                    <th style={th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((s: any, i: number) => (
                    <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={td}>{s.name}</td>
                      {subjects.map((sub) => <td key={sub} style={td}>{s[sub]}</td>)}
                      <td style={td}>{s.average}</td>
                      <td style={td}><b>{s.grade}</b></td>
                      <td style={td}>
                        <span style={{ padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 600, background: s.status === "Pass" ? "#dcfce7" : "#fee2e2", color: s.status === "Pass" ? "#166534" : "#991b1b" }}>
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

const th: any = { padding: "10px 8px", textAlign: "left", fontWeight: 600, color: "#475569", fontSize: 13 };
const td: any = { padding: "8px", borderBottom: "1px solid #f1f5f9" };
const inp: any = { width: "100%", padding: "7px 10px", border: "1px solid #e2e8f0", borderRadius: 6, fontSize: 13, outline: "none" };
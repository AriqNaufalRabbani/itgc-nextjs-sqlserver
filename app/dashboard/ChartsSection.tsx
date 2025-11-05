'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const COLORS = ['#6b21a8', '#9333ea'];

const data = [
  { name: 'Access Control', passed: 85, failed: 15 },
  { name: 'Change Management', passed: 92, failed: 8 },
  { name: 'Backup & Recovery', passed: 75, failed: 25 },
  { name: 'System Security', passed: 88, failed: 12 },
];

export default function ChartsSection() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <div className="bg-white rounded-lg p-4 shadow">
        <h3 className="font-semibold mb-2">ITGC - Compliance Rate</h3>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="passed" fill="#9333ea" />
              <Bar dataKey="failed" fill="#a855f7" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 shadow">
        <h3 className="font-semibold mb-2">Incident Trends</h3>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer>
            <LineChart data={[
              { month: 'Jan', incidents: 5 },
              { month: 'Feb', incidents: 3 },
              { month: 'Mar', incidents: 8 },
              { month: 'Apr', incidents: 2 },
              { month: 'May', incidents: 7 },
            ]}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="incidents" stroke="#8b5cf6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 shadow">
        <h3 className="font-semibold mb-2">Control Coverage</h3>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={[
                  { name: 'Automated Controls', value: 60 },
                  { name: 'Manual Controls', value: 40 },
                ]}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {COLORS.map((color, index) => (
                  <Cell key={index} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

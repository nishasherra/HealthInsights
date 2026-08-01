import { useMemo, useState } from 'react';

type EventCategory = 'Admission' | 'ER Visit' | 'Major Surgery' | 'Diagnosis' | 'Procedure';

type TimelineEvent = {
  date: string;
  category: EventCategory;
  title: string;
  summary: string;
};

type PatientData = {
  patient: {
    name: string;
    dob: string;
    sex: string;
    mrn: string;
  };
  events: TimelineEvent[];
};

const monthOptions = [3, 6, 12, 18, 24];

const sampleData: PatientData = {
  patient: {
    name: 'Mina Patel',
    dob: '1984-03-12',
    sex: 'female',
    mrn: 'MRN-48291',
  },
  events: [
    {
      date: '2026-01-15',
      category: 'Admission',
      title: 'Hospital admission for pneumonia',
      summary: 'Treated with IV antibiotics and oxygen support after a week of fever and shortness of breath.',
    },
    {
      date: '2026-02-07',
      category: 'ER Visit',
      title: 'Emergency department visit for chest pain',
      summary: 'Evaluated for cardiac causes with normal ECG and no acute ischemia noted.',
    },
    {
      date: '2026-03-20',
      category: 'Major Surgery',
      title: 'Laparoscopic cholecystectomy',
      summary: 'Successful surgery for symptomatic gallstones with an uncomplicated recovery.',
    },
    {
      date: '2026-04-12',
      category: 'Diagnosis',
      title: 'New diagnosis of type 2 diabetes',
      summary: 'Confirmed by elevated HbA1c and fasting glucose; started on metformin.',
    },
    {
      date: '2026-05-24',
      category: 'Procedure',
      title: 'Cardiac stress test',
      summary: 'Exercise stress test completed with no evidence of inducible ischemia.',
    },
    {
      date: '2026-06-18',
      category: 'Diagnosis',
      title: 'Hypertension escalation',
      summary: 'Blood pressure remained above goal despite medication adherence and lifestyle counseling.',
    },
    {
      date: '2026-07-09',
      category: 'Admission',
      title: 'Observation stay for dehydration',
      summary: 'Brief inpatient observation after recurrent vomiting and electrolyte imbalance.',
    },
  ],
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function App() {
  const [months, setMonths] = useState(6);

  const filteredEvents = useMemo(() => {
    const cutoffDate = new Date();
    cutoffDate.setMonth(cutoffDate.getMonth() - months);

    return sampleData.events
      .filter((event) => new Date(event.date) >= cutoffDate)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [months]);

  const age = new Date().getFullYear() - new Date(sampleData.patient.dob).getFullYear();
  const counts = filteredEvents.reduce<Record<string, number>>((acc, event) => {
    acc[event.category] = (acc[event.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">HealthInsights timeline</p>
          <h1>{sampleData.patient.name}</h1>
          <p>
            {age} years old • {sampleData.patient.sex} • {sampleData.patient.mrn}
          </p>
        </div>

        <div className="hero-actions">
          <label className="window-picker" htmlFor="months-select">
            <span>Look back</span>
            <select
              id="months-select"
              value={months}
              onChange={(event) => setMonths(Number(event.target.value))}
            >
              {monthOptions.map((option) => (
                <option key={option} value={option}>
                  {option} months
                </option>
              ))}
            </select>
          </label>

          <div className="hero-stats">
            <div className="stat-card">
              <strong>{filteredEvents.length}</strong>
              <span>events</span>
            </div>
            <div className="stat-card">
              <strong>{Object.keys(counts).length}</strong>
              <span>categories</span>
            </div>
          </div>
        </div>
      </header>

      <section className="card timeline-card">
        <div className="timeline-header">
          <div>
            <p className="eyebrow">Clinical trend</p>
            <h2>Important events in the last {months} months</h2>
          </div>
          <div className="chip">Last {months} months</div>
        </div>

        <div className="timeline">
          {filteredEvents.map((event) => (
            <article key={`${event.date}-${event.title}`} className="timeline-item">
              <div className={`timeline-marker ${event.category.toLowerCase().replace(/\s+/g, '-')}`} />
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="tag">{event.category}</span>
                  <span>{formatDate(event.date)}</span>
                </div>
                <h3>{event.title}</h3>
                <p>{event.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}

export default App;

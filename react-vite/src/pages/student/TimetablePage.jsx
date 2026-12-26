import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { TIMETABLE } from '../../services/mockData';

const SUBJECT_COLORS = {
  'Data Structures':    'bg-primary-500/20 text-primary-300 border-primary-500/30',
  'Algorithms':         'bg-violet-500/20 text-violet-300 border-violet-500/30',
  'Operating Systems':  'bg-amber-500/20 text-amber-300 border-amber-500/30',
  'Computer Networks':  'bg-rose-500/20 text-rose-300 border-rose-500/30',
  'DBMS':               'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  'Discrete Maths':     'bg-teal-500/20 text-teal-300 border-teal-500/30',
  'Machine Learning':   'bg-pink-500/20 text-pink-300 border-pink-500/30',
  'Software Engineering':'bg-orange-500/20 text-orange-300 border-orange-500/30',
  'Data Structures Lab':'bg-primary-500/10 text-primary-200 border-primary-500/20',
  'DBMS Lab':           'bg-emerald-500/10 text-emerald-200 border-emerald-500/20',
  'Algorithms Lab':     'bg-violet-500/10 text-violet-200 border-violet-500/20',
  'Machine Learning Lab':'bg-pink-500/10 text-pink-200 border-pink-500/20',
  'Project Review':     'bg-orange-500/20 text-orange-300 border-orange-500/30',
};

const today = new Date().toLocaleDateString('en-US',{weekday:'long'});

export default function TimetablePage() {
  const [view, setView] = useState('weekly');

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Timetable</h2>
            <p className="text-white/50 text-sm mt-1">Your weekly class schedule</p>
          </div>
          <div className="flex gap-2">
            <button onClick={()=>setView('weekly')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${view==='weekly'?'bg-primary-600 text-white':'bg-white/5 text-white/50 hover:text-white hover:bg-white/10'}`}>Weekly</button>
            <button onClick={()=>setView('daily')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${view==='daily'?'bg-primary-600 text-white':'bg-white/5 text-white/50 hover:text-white hover:bg-white/10'}`}>Today</button>
          </div>
        </div>

        {view === 'weekly' ? (
          <div className="grid gap-4 lg:grid-cols-3">
            {TIMETABLE.map(day => (
              <Card key={day.day} className={`p-4 ${day.day === today ? 'border-primary-500/40 bg-primary-500/5' : ''}`}>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-bold text-white">{day.day}</p>
                  {day.day === today && <Badge variant="primary" size="sm">Today</Badge>}
                  <span className="text-xs text-white/40">{day.slots.length} classes</span>
                </div>
                <div className="space-y-2">
                  {day.slots.map((slot, i) => (
                    <div key={i} className={`p-3 rounded-xl border ${SUBJECT_COLORS[slot.subject] || 'bg-white/5 text-white/70 border-white/10'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold leading-snug">{slot.subject}</p>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide shrink-0 ${slot.type==='lab'?'bg-amber-500/30 text-amber-200':slot.type==='tutorial'?'bg-violet-500/30 text-violet-200':'bg-white/10 text-white/60'}`}>{slot.type}</span>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-xs opacity-70">{slot.time}</p>
                        <p className="text-xs opacity-60">{slot.room}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-5">
            <p className="text-base font-bold text-white mb-4">Today's Classes — {today}</p>
            {(() => {
              const todaySlots = TIMETABLE.find(d => d.day === today)?.slots || TIMETABLE[0].slots;
              return (
                <div className="space-y-3">
                  {todaySlots.map((slot, i) => (
                    <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border ${SUBJECT_COLORS[slot.subject]||'bg-white/5 text-white/70 border-white/10'}`}>
                      <div className="text-center w-20 shrink-0">
                        <p className="text-xs font-bold opacity-80">{slot.time.split('-')[0]}</p>
                        <p className="text-xs opacity-50">{slot.time.split('-')[1]}</p>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{slot.subject}</p>
                        <p className="text-xs opacity-70">{slot.teacher}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold">{slot.room}</p>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${slot.type==='lab'?'bg-amber-500/30 text-amber-200':slot.type==='tutorial'?'bg-violet-500/30 text-violet-200':'bg-white/10 text-white/60'}`}>{slot.type}</span>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </Card>
        )}

        {/* Legend */}
        <div className="flex gap-3 flex-wrap">
          {[{t:'Lecture',c:'bg-white/10 text-white/60'},{t:'Lab',c:'bg-amber-500/30 text-amber-200'},{t:'Tutorial',c:'bg-violet-500/30 text-violet-200'}].map(l=>(
            <span key={l.t} className={`text-xs px-2.5 py-1 rounded-full font-semibold ${l.c}`}>{l.t}</span>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

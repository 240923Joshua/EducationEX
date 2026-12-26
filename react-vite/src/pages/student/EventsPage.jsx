import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, CheckCircle, ExternalLink } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Tabs from '../../components/ui/Tabs';
import Button from '../../components/ui/Button';
import { useData } from '../../context/DataStore';
import { useNotification } from '../../context/NotificationContext';

const TYPE_ICONS = { hackathon:'💻', seminar:'🎓', sports:'⚽', workshop:'🛠️' };
const TYPE_COLORS = { hackathon:'primary', seminar:'success', sports:'warning', workshop:'purple' };

export default function EventsPage() {
  const { events: EVENTS, toggleEventRegistration } = useData();
  const { notify } = useNotification();
  const [tab, setTab] = useState('all');

  const filtered = EVENTS.filter(e => tab === 'all' || e.type === tab);

  const register = (id) => {
    toggleEventRegistration(id);
    const evt = EVENTS.find(e => e.id === id);
    if (evt?.registered) {
      notify.info('Unregistered', 'You have been removed from the event.');
    } else {
      notify.success('Registered!', 'You have successfully registered for the event.');
    }
  };

  const featured = EVENTS[0];

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div>
          <h2 className="text-2xl font-bold text-white">Events</h2>
          <p className="text-white/50 text-sm mt-1">Upcoming college events, competitions, and workshops</p>
        </div>

        {/* Featured event */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          className="relative overflow-hidden rounded-2xl border border-primary-500/30 bg-gradient-to-r from-primary-600/20 via-primary-600/10 to-transparent p-6"
        >
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-8xl opacity-20 hidden sm:block">💻</div>
          <Badge variant="primary" className="mb-3">⭐ Featured Event</Badge>
          <h3 className="text-xl font-bold text-white mb-2">{featured.title}</h3>
          <p className="text-white/60 text-sm max-w-lg mb-4">{featured.description}</p>
          <div className="flex flex-wrap gap-4 text-sm text-white/60 mb-5">
            <span className="flex items-center gap-1.5"><Calendar size={14}/> {featured.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={14}/> {featured.time}</span>
            <span className="flex items-center gap-1.5"><MapPin size={14}/> {featured.venue}</span>
            <span className="flex items-center gap-1.5"><Users size={14}/> {featured.participants} registered</span>
          </div>
          {featured.registered
            ? <span className="flex items-center gap-2 text-emerald-400 font-semibold"><CheckCircle size={18}/> You're registered!</span>
            : <Button variant="primary" onClick={() => register(featured.id)}>Register Now</Button>
          }
        </motion.div>

        <Tabs
          tabs={[
            { id:'all',       label:'All Events' },
            { id:'hackathon', label:'Hackathons' },
            { id:'seminar',   label:'Seminars' },
            { id:'workshop',  label:'Workshops' },
            { id:'sports',    label:'Sports' },
          ]}
          activeTab={tab}
          onChange={setTab}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((event, i) => (
            <motion.div key={event.id} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}>
              <Card hover className="p-5 flex flex-col gap-4 h-full">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-3xl">{TYPE_ICONS[event.type]}</span>
                  <Badge variant={TYPE_COLORS[event.type]}>{event.type}</Badge>
                </div>
                <div>
                  <p className="font-semibold text-white leading-snug">{event.title}</p>
                  <p className="text-xs text-white/50 mt-1 line-clamp-2">{event.description}</p>
                </div>
                <div className="space-y-1.5 text-xs text-white/50">
                  <span className="flex items-center gap-2"><Calendar size={13}/> {event.date} at {event.time}</span>
                  <span className="flex items-center gap-2"><MapPin size={13}/> {event.venue}</span>
                  <span className="flex items-center gap-2"><Users size={13}/> {event.participants} registered</span>
                </div>
                <div className="mt-auto">
                  {event.registered
                    ? <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold"><CheckCircle size={16}/> Registered</div>
                    : event.registrationOpen
                      ? <Button variant="primary" size="sm" className="w-full" onClick={() => register(event.id)}>Register</Button>
                      : <div className="text-xs text-white/40 text-center py-2">Registration opens soon</div>
                  }
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

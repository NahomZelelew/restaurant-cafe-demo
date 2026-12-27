import { useState } from 'react';
import { api } from '../lib/api';

export function ReservePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Time validation (7 AM - 11 PM, matching brand.hours.daily)
    const hour = parseInt(formData.time.split(':')[0]);
    if (hour < 7 || hour >= 23) {
       setError('Please select a time between 7:00 AM and 11:00 PM.');
       return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await api.createReservation(formData);
      if (res.success) {
        setSubmitted(true);
      } else {
        setError(res.message || 'Could not send request. Please try again.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-8 py-32 text-center space-y-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-leaf/10 text-leaf rounded-full flex items-center justify-center mx-auto">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-serif text-coffee">Request received</h1>
          <p className="text-coffee/70 text-lg">
            We've received your table request for {formData.guests} {formData.guests === 1 ? 'guest' : 'guests'} on {formData.date} at {formData.time}.
          </p>
          <p className="text-cocoa font-bold">We'll confirm by phone.</p>
        </div>
        <button
          onClick={() => window.location.href = '/'}
          className="bg-latte text-coffee px-8 py-4 rounded-full font-bold hover:bg-latte/80 transition-colors"
        >
          Back to home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen py-16 px-8">
      <div className="max-w-xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif text-coffee">Book a table</h1>
          <p className="text-coffee/60 text-lg">Join us for an authentic Ethiopian experience.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-cream border border-latte rounded-[24px] p-8 md:p-12 space-y-8 shadow-sm">
          {error && (
            <div className="bg-berbere/10 text-berbere p-4 rounded-xl text-sm font-medium border border-berbere/20">
              {error}
            </div>
          )}

          <div className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs uppercase tracking-widest font-bold text-coffee/40">Full Name</label>
              <input
                required
                type="text"
                id="name"
                name="name"
                placeholder="Abebe Kebede"
                minLength={2}
                maxLength={100}
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors placeholder:text-coffee/20"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs uppercase tracking-widest font-bold text-coffee/40">Phone Number</label>
              <input
                required
                type="tel"
                id="phone"
                name="phone"
                placeholder="+251 ..."
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors placeholder:text-coffee/20"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="date" className="text-xs uppercase tracking-widest font-bold text-coffee/40">Date</label>
                <input
                  required
                  type="date"
                  id="date"
                  min={today}
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="time" className="text-xs uppercase tracking-widest font-bold text-coffee/40">Time</label>
                <input
                  required
                  type="time"
                  id="time"
                  value={formData.time}
                  onChange={e => setFormData({ ...formData, time: e.target.value })}
                  className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="guests" className="text-xs uppercase tracking-widest font-bold text-coffee/40">Number of Guests</label>
              <div className="flex items-center gap-8 bg-latte/10 p-4 rounded-xl">
                 <button
                   type="button"
                   onClick={() => setFormData({ ...formData, guests: Math.max(1, formData.guests - 1) })}
                   className="w-12 h-12 rounded-full border border-latte flex items-center justify-center font-bold text-2xl hover:bg-latte transition-colors"
                 >
                   −
                 </button>
                 <span className="text-2xl font-bold w-8 text-center">{formData.guests}</span>
                 <button
                   type="button"
                   onClick={() => setFormData({ ...formData, guests: Math.min(50, formData.guests + 1) })}
                   className="w-12 h-12 rounded-full border border-latte flex items-center justify-center font-bold text-2xl hover:bg-latte transition-colors"
                 >
                   +
                 </button>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="notes" className="text-xs uppercase tracking-widest font-bold text-coffee/40">Notes (Optional)</label>
              <textarea
                id="notes"
                maxLength={500}
                placeholder="Window seat, anniversary, etc."
                value={formData.notes}
                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors h-32 resize-none placeholder:text-coffee/20"
              />
            </div>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-cocoa text-cream py-6 rounded-full font-bold text-xl hover:bg-cocoa/90 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4"
          >
            {loading ? (
              <span className="w-6 h-6 border-4 border-cream/30 border-t-cream rounded-full animate-spin"></span>
            ) : 'Book a table'}
          </button>
        </form>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  BellRing, 
  Calendar, 
  Check, 
  Clock, 
  Download, 
  Share2, 
  Sparkles, 
  MapPin, 
  User, 
  Info, 
  AlertCircle, 
  FileCheck,
  ShieldAlert,
  ChevronRight,
  ExternalLink,
  Smartphone
} from 'lucide-react';

interface ReminderPayload {
  treatmentName: string;
  branch: 'Aerocity Flagship' | 'Mahipalpur Transit';
  date: string;
  timeSlot: string;
  therapist: string;
}

export default function BookingReminder() {
  // Input form state pre-populating with standard values or localStorage
  const [formData, setFormData] = useState<ReminderPayload>(() => {
    const savedTreatment = localStorage.getItem('spa_survey_treatment_choice') || 'Siberian Myofascial Deep-Tissue Alignment';
    const savedTherapist = localStorage.getItem('spa_survey_therapist_choice') || 'Katherine "Katia" Smirnova';
    const today = new Date();
    today.setDate(today.getDate() + 1); // default to tomorrow
    const tomorrowStr = today.toISOString().split('T')[0];

    return {
      treatmentName: savedTreatment,
      branch: 'Aerocity Flagship',
      date: tomorrowStr,
      timeSlot: '12:00 PM - 01:30 PM',
      therapist: savedTherapist
    };
  });

  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [isReminderSet, setIsReminderSet] = useState(false);
  const [isTestTriggered, setIsTestTriggered] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [iframeRestrictionNotice, setIframeRestrictionNotice] = useState(false);

  // Sync state if localStorage changes
  useEffect(() => {
    // Detect if browser notifications are already permitted
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const handleInputChange = (field: keyof ReminderPayload, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Request native browser notification permission
  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      triggerNotice('Notifications not supported on this browser. Enabled in-app alert instead.');
      return;
    }

    try {
      // In sandboxed frames, Notification.requestPermission() might throw a SecurityError
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === 'granted') {
        triggerNotice('Browser Alert Channel Secured successfully!');
      } else if (permission === 'denied') {
        triggerNotice('Notification blocked by permissions. Using aesthetic in-app alert instead.');
      }
    } catch (error) {
      console.warn('Notification permission request was blocked (likely due to sandbox iframe constraints).');
      setIframeRestrictionNotice(true);
      triggerNotice('Iframe constraints: Activated elegant in-app alert banner instead.');
    }
  };

  // Trigger high-fidelity browser/in-app alert
  const handleSetReminder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsReminderSet(true);
    triggerNotice(`Reminder successfully set for ${formData.date} at ${formData.timeSlot}!`);

    // Attempt to trigger a native notification if granted
    if (notificationPermission === 'granted') {
      try {
        new Notification('Siberian luxury Sanctum', {
          body: `Confirmed: ${formData.treatmentName} slot is locked for you tomorrow. We look forward to seeing you at Delhi!`,
          icon: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=128&q=80',
          silent: false
        });
      } catch (e) {
        console.log('Unable to fire native background notification inside frame context.');
      }
    }
  };

  // Trigger immediate trial notification
  const fireImmediateTestAlert = () => {
    setIsTestTriggered(true);
    setTimeout(() => setIsTestTriggered(false), 2500);

    const title = 'Siberian Banya Alert Signal';
    const body = `🚨 Ambient Thermal Alert: Your deep hot volcanic basalt stones are pre-heating. Arrive at ${formData.branch} in 15 minutes!`;

    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body });
      } catch (e) {
        console.log('Fired simulated alert banner due to sandbox constraints.');
      }
    } else {
      triggerNotice('Simulated notification dispatched to dashboard!');
    }
  };

  const triggerNotice = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 4500);
  };

  // Helpers to generate dynamic Add to Google Calendar URLs on the fly
  const googleCalendarUrl = () => {
    const base = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
    const text = encodeURIComponent(`[Siberian Luxury Ritual] - ${formData.treatmentName}`);
    
    // Extract start and end times
    // Let's parse dates safely: e.g., 2026-06-11
    const datePart = formData.date.replace(/-/g, '');
    
    // Simple mock times matching Delhi Indian Standard Time
    const startHour = '120000';
    const endHour = '133000';
    const dates = `${datePart}T${startHour}/${datePart}T${endHour}`;
    
    const details = encodeURIComponent(
      `Your premium physical therapist alignment session is secured.\n\n` +
      `● Treatment: ${formData.treatmentName}\n` +
      `● Assigned Specialist: ${formData.therapist}\n` +
      `● Authorized Branch Location: ${formData.branch} Delhi\n\n` +
      `PRE-MASSAGE INSTRUCTIONS:\n` +
      `1. Avoid consuming a heavy meal 2 hours prior.\n` +
      `2. Drink at least 500ml of water.\n` +
      `3. Arrive strictly 15 minutes before slot times to enjoy welcome organic Siberian tea.`
    );
    
    const location = encodeURIComponent(`${formData.branch === 'Aerocity Flagship' ? 'Russian Spa Aerocity Delhi, International Airport District' : 'Russian Spa Mahipalpur NH8 Roadside, Delhi'}`);
    
    return `${base}&text=${text}&dates=${dates}&details=${details}&location=${location}&sf=true&output=xml`;
  };

  // Dynamically generate and prompt direct file download of a real standard .ics iCal invitation
  const downloadIcsFile = () => {
    const datePart = formData.date.replace(/-/g, '');
    const summary = `Siberian Luxury Ritual - ${formData.treatmentName}`;
    const location = `${formData.branch === 'Aerocity Flagship' ? 'Russian Spa Aerocity Delhi' : 'Russian Spa Mahipalpur NH8 road'}`;
    const description = `Your premium physical therapist alignment session is secured.\\n\\nTreatment: ${formData.treatmentName}\\nAssigned Specialist: ${formData.therapist}\\nLocation: ${formData.branch} Delhi\\n\\nPRE-MASSAGE INSTRUCTIONS:\\n1. Avoid heavy meals 2 hours prior.\\n2. Drink 500ml water.\\n3. Arrive 15 mins early to enjoy welcome hot tea.`;

    const icsContent = 
      `BEGIN:VCALENDAR\r\n` +
      `VERSION:2.0\r\n` +
      `PRODID:-//Siberian Luxury Sanctum//Client Retention Reminders//EN\r\n` +
      `CALSCALE:GREGORIAN\r\n` +
      `METHOD:PUBLISH\r\n` +
      `BEGIN:VEVENT\r\n` +
      `UID:${Date.now()}@russian-spa-delhi.com\r\n` +
      `DTSTAMP:${datePart}T120000Z\r\n` +
      `DTSTART:${datePart}T120000\r\n` +
      `DTEND:${datePart}T133000\r\n` +
      `SUMMARY:${summary}\r\n` +
      `LOCATION:${location}\r\n` +
      `DESCRIPTION:${description}\r\n` +
      `BEGIN:VALARM\r\n` +
      `ACTION:DISPLAY\r\n` +
      `DESCRIPTION:Siberian Spa Session Upcoming!\r\n` +
      `TRIGGER:-PT30M\r\n` +
      `END:VALARM\r\n` +
      `END:VEVENT\r\n` +
      `END:VCALENDAR\r\n`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Siberian_Spa_Appointment_${formData.date}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    triggerNotice('Dynamic offline iCal (.ics) invite downloaded!');
  };

  return (
    <div id="spa-booking-reminder-component" className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-850 p-6 sm:p-8 rounded-3xl text-left relative overflow-hidden transition-all duration-300">
      
      {/* Visual Ambient Blur Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 dark:bg-indigo-500/[0.02] rounded-full blur-2xl pointer-events-none" />

      {/* Header element */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5 mb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <Bell className="w-3.5 h-3.5 animate-bounce" />
          <span>Appointment Care &amp; Client Reliability Hub</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          SIBERIAN SESSION RETENTION REMINDER
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Lock in your selected session parameters by securing browser alarm alerts and instant cal-synchronization. Avoid missing scheduled wood-heated steam thermal pre-cycles.
        </p>
      </div>

      {/* Ephemeral alert notices */}
      <AnimatePresence>
        {successMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-mono font-bold uppercase tracking-wide flex items-center gap-2"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Dynamic Custom Parameter Form */}
        <div className="lg:col-span-7 space-y-4">
          <form onSubmit={handleSetReminder} className="p-5 bg-neutral-50 dark:bg-neutral-950/75 border border-neutral-150 dark:border-neutral-850 rounded-2xl space-y-4">
            <span className="text-[9px] font-mono font-black text-rose-500 uppercase tracking-widest block">
              1. Customize Active Slot Context
            </span>

            {/* Input 1: Treatment select list */}
            <div className="space-y-1">
              <label htmlFor="reminder-treatment" className="text-[10px] font-mono uppercase text-neutral-450 block font-bold">
                Therapeutic Program Name
              </label>
              <select
                id="reminder-treatment"
                value={formData.treatmentName}
                onChange={(e) => handleInputChange('treatmentName', e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 rounded-xl font-sans text-neutral-900 dark:text-white focus:outline-hidden focus:border-rose-500 cursor-pointer"
              >
                <option value="Siberian Myofascial Deep-Tissue Alignment">Siberian Myofascial Deep-Tissue Alignment</option>
                <option value="Royal Sandalwood Lymphatic Flow & Calm">Royal Sandalwood Lymphatic Flow & Calm</option>
                <option value="Imperial Volcanic Basalt Hot Stone Melt">Imperial Volcanic Basalt Hot Stone Melt</option>
                <option value="Aroma-Somatic Botanical Poultice Escape">Aroma-Somatic Botanical Poultice Escape</option>
                <option value="Wood-Heated Authentic Russian Banya Steam">Wood-Heated Authentic Russian Banya Steam</option>
              </select>
            </div>

            {/* Columns parameters: date & slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Date Input */}
              <div className="space-y-1">
                <label htmlFor="reminder-date" className="text-[10px] font-mono uppercase text-neutral-450 block font-bold">
                  Somatic Session Date
                </label>
                <input
                  id="reminder-date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 rounded-xl font-mono text-neutral-900 dark:text-white focus:outline-hidden focus:border-rose-550"
                  required
                />
              </div>

              {/* Time slot select */}
              <div className="space-y-1">
                <label htmlFor="reminder-timeslot" className="text-[10px] font-mono uppercase text-neutral-450 block font-bold">
                  Time Slot Grid
                </label>
                <select
                  id="reminder-timeslot"
                  value={formData.timeSlot}
                  onChange={(e) => handleInputChange('timeSlot', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 rounded-xl font-sans text-neutral-900 dark:text-white focus:outline-hidden focus:border-rose-550"
                >
                  <option value="09:00 AM - 10:30 AM">09:00 AM - 10:30 AM (Pure Morning Decompression)</option>
                  <option value="12:00 PM - 01:30 PM">12:00 PM - 01:30 PM (Midday Posture Reset)</option>
                  <option value="03:00 PM - 04:30 PM">03:00 PM - 04:30 PM (Mid-Afternoon Release)</option>
                  <option value="06:30 PM - 08:00 PM">06:30 PM - 08:00 PM (Sunset Deep-Tissue Focus)</option>
                  <option value="09:30 PM - 11:00 PM">09:30 PM - 11:00 PM (Late Midnight Sleep Inducer)</option>
                </select>
              </div>
            </div>

            {/* Branch select */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="reminder-branch" className="text-[10px] font-mono uppercase text-neutral-450 block font-bold">
                  Siberian Branch Location
                </label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {(['Aerocity Flagship', 'Mahipalpur Transit'] as const).map((b) => {
                    const isSel = formData.branch === b;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => handleInputChange('branch', b)}
                        className={`py-1.5 text-[10px] font-mono font-bold rounded-lg border text-center transition-all cursor-pointer whitespace-nowrap ${
                          isSel
                            ? 'bg-rose-500 text-white border-rose-500'
                            : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-850 text-neutral-600 dark:text-neutral-400'
                        }`}
                      >
                        {b.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Therapist */}
              <div className="space-y-1">
                <label htmlFor="reminder-therapist" className="text-[10px] font-mono uppercase text-neutral-450 block font-bold">
                  Specialist Practitioner
                </label>
                <input
                  id="reminder-therapist"
                  type="text"
                  value={formData.therapist}
                  onChange={(e) => handleInputChange('therapist', e.target.value)}
                  placeholder="Practitioner initials, Anya, Katia..."
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 rounded-xl font-sans text-neutral-900 dark:text-white focus:outline-hidden focus:border-rose-500 mt-1"
                />
              </div>
            </div>

            {/* Set Browser Reminder Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold font-mono uppercase rounded-xl hover:bg-rose-550 dark:hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <BellRing className="w-4 h-4 animate-pulse text-amber-500" />
                <span>Set Browser reminder channel alert</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Calendar Exports and Live Immediate testing simulator */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          
          {/* Calendar Export Center */}
          <div className="p-5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-850 rounded-2xl text-left space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-[9px] font-mono font-black text-indigo-500 uppercase tracking-widest block">
                2. Synchronization Suite
              </span>
              <h3 className="text-xs font-black uppercase text-neutral-905 dark:text-white font-display">
                DIRECT CALENDAR INVITATION EXPORTS
              </h3>
              <p className="text-[10px] text-neutral-500 leading-normal font-sans">
                Save the certified slot dates to your default calendars on desktop or mobile. Includes location maps and pre-massage preparation tips directly inside the description.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* Export to Google Calendar */}
              <a
                href={googleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-neutral-700 dark:text-neutral-350 hover:text-rose-500 dark:hover:text-white hover:border-rose-500/50 text-xs font-bold font-mono uppercase rounded-xl transition-all flex items-center justify-center gap-2 shadow-2xs hover:shadow-xs"
              >
                <Calendar className="w-4 h-4 text-rose-500" />
                <span>Synchronize Google Calendar Invite</span>
                <ExternalLink className="w-3 h-3 text-neutral-400" />
              </a>

              {/* Download offline standard ICS invite file on the fly */}
              <button
                type="button"
                onClick={downloadIcsFile}
                className="w-full py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-neutral-700 dark:text-neutral-350 hover:text-indigo-500 dark:hover:text-white hover:border-indigo-500/50 text-xs font-bold font-mono uppercase rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs hover:shadow-xs"
              >
                <Download className="w-4 h-4 text-indigo-550" />
                <span>Download Standard iCal (.ics) invite</span>
              </button>
            </div>

            {/* Verify Status Indicator bullet */}
            <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/80 rounded-xl space-y-1">
              <span className="text-[8px] font-mono font-black text-neutral-400 uppercase tracking-widest block">Invitation Status:</span>
              <div className="flex items-center gap-1.5 text-[10.5px] font-sans font-bold text-neutral-700 dark:text-neutral-300">
                <FileCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Ready for autoloading standard cal clients.</span>
              </div>
            </div>
          </div>

          {/* Web Standard Push Alerts Simulator Controls */}
          <div className="p-5 bg-neutral-900 text-white rounded-2xl text-left space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[8px] font-mono text-amber-500 uppercase font-black tracking-widest block">
                  3. Live Signal Simulator
                </span>
                {iframeRestrictionNotice && (
                  <span className="text-[8px] bg-indigo-500/20 text-indigo-300 font-mono px-1 rounded border border-indigo-500/25">
                    IFrame Restricted Mode
                  </span>
                )}
              </div>
              <h4 className="text-xs font-black uppercase text-white font-display">
                BROWSER NOTIFICATION &amp; ALARM CONTROLS
              </h4>
            </div>

            {/* Current permission HUD status */}
            <div className="flex items-center justify-between p-2.5 bg-black/40 rounded-xl border border-neutral-800 text-[10px] font-mono">
              <span className="text-neutral-400 font-bold uppercase">Notification Auth status:</span>
              {notificationPermission === 'granted' ? (
                <strong className="text-emerald-400 uppercase font-black">● Push Services Online</strong>
              ) : notificationPermission === 'denied' ? (
                <strong className="text-rose-400 uppercase font-black">● Push Services Blocked</strong>
              ) : (
                <button
                  type="button"
                  onClick={requestNotificationPermission}
                  className="px-2 py-0.5 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-bold uppercase text-[9px] rounded transition-colors cursor-pointer"
                >
                  Request Notification Permission
                </button>
              )}
            </div>

            <p className="text-[10px] leading-relaxed text-neutral-400">
              Not sure if notification blocks are active? Test the response mechanics instantly by tapping the test diagnostic pipeline tool.
            </p>

            <button
              onClick={fireImmediateTestAlert}
              type="button"
              className={`w-full py-2 bg-neutral-950 border text-[11px] font-mono font-black uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                isTestTriggered
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300 shadow-md ring-2 ring-emerald-500/10'
                  : 'border-neutral-800 hover:border-neutral-600 text-neutral-200'
              }`}
            >
              <Smartphone className={`w-3.5 h-3.5 ${isTestTriggered ? 'text-emerald-400 animate-bounce' : 'text-neutral-400'}`} />
              <span>{isTestTriggered ? 'Testing Signal Dispatched! ✓' : 'Dispatch immediate mock alarm signal'}</span>
            </button>
          </div>

        </div>

      </div>

      {/* Warning instruction prompt */}
      <div className="mt-5 p-3.5 bg-amber-500/5 dark:bg-amber-500/[0.01] border border-amber-500/15 rounded-2xl text-[10px] space-y-1 block text-left">
        <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-500 font-mono font-black uppercase text-[9px] tracking-wider">
          <Info className="w-4 h-4 shrink-0 text-amber-500" />
          <span>APPOINTMENT RELIABILITY MANDATE:</span>
        </div>
        <p className="text-neutral-500 leading-normal font-sans text-[10.5px]">
          Siberian Russian Spa utilizes strict wood preservation thermal regimes. We preheat distinct rooms 30 minutes prior to entry. If you fail to appear or cancel within 2 hours of slot times, the heat-loss energy consumes valuable resources. Punctual attendance ensures high therapeutic outcome!
        </p>
      </div>

    </div>
  );
}

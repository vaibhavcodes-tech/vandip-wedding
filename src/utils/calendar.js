/**
 * Generates and downloads a client-side .ics calendar event file (no backend needed).
 */
export function downloadIcsEvent(event) {
  const description = `${event.subtitle ? event.subtitle + '\\n' : ''}Vandip & Hiral Wedding Celebrations`;
  const location = event.city ? `${event.place}, ${event.city}` : event.place;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vandip and Hiral Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}-2027@vandiphiral.wedding`,
    `DTSTART;TZID=Asia/Kolkata:${event.startISO}`,
    `DTEND;TZID=Asia/Kolkata:${event.endISO}`,
    `SUMMARY:${event.title} — Vandip & Hiral Wedding`,
    `LOCATION:${location.replace(/,/g, '\\,')}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-vandip-hiral.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

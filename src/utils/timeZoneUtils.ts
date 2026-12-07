// Utility for parsing and calculating real-time local clock times for global sovereign nations.

export interface NationTimeInfo {
  timeFormatted: string; // e.g. "20:54"
  timeFormattedWithSeconds: string; // e.g. "20:54:12"
  timeZoneLabel: string; // e.g. "UTC+2 (CAT)"
  utcOffsetFormatted: string; // e.g. "UTC+2"
  isNight: boolean;
}

export function getNationLocalTime(timeZoneStr: string = 'UTC', baseDate: Date = new Date()): NationTimeInfo {
  // Prefer the IANA database for named regions so daylight-saving changes are
  // handled by the runtime instead of a permanently fixed abbreviation offset.
  if (timeZoneStr.includes('/')) {
    try {
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: timeZoneStr,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
      });
      const parts = Object.fromEntries(
        formatter.formatToParts(baseDate)
          .filter((part) => part.type !== 'literal')
          .map((part) => [part.type, part.value])
      );
      const year = Number(parts.year);
      const month = Number(parts.month);
      const day = Number(parts.day);
      const hour = Number(parts.hour);
      const minute = Number(parts.minute);
      const second = Number(parts.second);
      const utcAsDisplayed = Date.UTC(year, month - 1, day, hour, minute, second);
      const instantToSecond = Math.floor(baseDate.getTime() / 1000) * 1000;
      const offsetMinutes = Math.round((utcAsDisplayed - instantToSecond) / 60000);
      const sign = offsetMinutes >= 0 ? '+' : '-';
      const absoluteMinutes = Math.abs(offsetMinutes);
      const offsetHoursPart = String(Math.floor(absoluteMinutes / 60)).padStart(2, '0');
      const offsetMinutesPart = String(absoluteMinutes % 60).padStart(2, '0');
      const utcOffsetFormatted = `UTC${sign}${offsetHoursPart}:${offsetMinutesPart}`;

      return {
        timeFormatted: `${parts.hour}:${parts.minute}`,
        timeFormattedWithSeconds: `${parts.hour}:${parts.minute}:${parts.second}`,
        timeZoneLabel: timeZoneStr,
        utcOffsetFormatted,
        isNight: hour < 6 || hour >= 19
      };
    } catch {
      // Unknown region names fall through to the legacy offset/abbreviation parser.
    }
  }

  let offsetHours = 0;
  
  if (!timeZoneStr) {
    timeZoneStr = 'UTC';
  }

  // Parse explicit offset like "UTC+2", "UTC-5", "UTC+5.5", "UTC+1 to UTC+2", "UTC+2 (CAT)"
  const match = timeZoneStr.match(/UTC\s*([+-]?\d+(?:\.\d+)?)/i);
  if (match) {
    offsetHours = parseFloat(match[1]);
  } else if (/CAT|SAST|EET/i.test(timeZoneStr)) {
    offsetHours = 2;
  } else if (/WAT|CET/i.test(timeZoneStr)) {
    offsetHours = 1;
  } else if (/EAT|MSK/i.test(timeZoneStr)) {
    offsetHours = 3;
  } else if (/GMT|WET/i.test(timeZoneStr)) {
    offsetHours = 0;
  } else if (/EST|EDT/i.test(timeZoneStr)) {
    offsetHours = -5;
  } else if (/CST \(China\)|HKT/i.test(timeZoneStr)) {
    offsetHours = 8;
  } else if (/CST|CDT/i.test(timeZoneStr)) {
    offsetHours = -6;
  } else if (/MST|MDT/i.test(timeZoneStr)) {
    offsetHours = -7;
  } else if (/PST|PDT/i.test(timeZoneStr)) {
    offsetHours = -8;
  } else if (/JST|KST/i.test(timeZoneStr)) {
    offsetHours = 9;
  } else if (/IST/i.test(timeZoneStr)) {
    offsetHours = 5.5;
  } else if (/AEST/i.test(timeZoneStr)) {
    offsetHours = 10;
  } else if (/NZST/i.test(timeZoneStr)) {
    offsetHours = 12;
  }

  // Calculate current UTC milliseconds
  const utcMillis = baseDate.getTime() + (baseDate.getTimezoneOffset() * 60000);
  const nationDate = new Date(utcMillis + (offsetHours * 3600000));

  const hours = String(nationDate.getHours()).padStart(2, '0');
  const minutes = String(nationDate.getMinutes()).padStart(2, '0');
  const seconds = String(nationDate.getSeconds()).padStart(2, '0');

  const offsetSign = offsetHours >= 0 ? '+' : '';
  const offsetFormatted = `UTC${offsetSign}${offsetHours}`;
  const hourNum = nationDate.getHours();
  const isNight = hourNum < 6 || hourNum >= 19;

  return {
    timeFormatted: `${hours}:${minutes}`,
    timeFormattedWithSeconds: `${hours}:${minutes}:${seconds}`,
    timeZoneLabel: timeZoneStr,
    utcOffsetFormatted: offsetFormatted,
    isNight
  };
}

/* The five app features: the text points beside each phone, and what the phone shows for them. Edit, save, reload: no build needed.
   (Headings and the other paragraphs are in index.html.)

   The phone runs the real app from Figma (./figma/prototype.json). Every point has its own small demo that proves its sentence.
   The demos of a feature play one after the other, again and again. A click on a point plays only that one.
   As soon as the visitor taps the phone, the demo stops and the whole app is theirs.

   id       the section in index.html
   start    where the app's Back arrow leads when there is no earlier screen
   intro    optional, played before the first point (not repeated)
   points   name: { text: [bold start, rest], demo: [steps] }
   more     extra demos without a text point. missed = the button "Replay the missed dose example"

   demo     steps, played from top to bottom. One step can hold several things; they run in the order of this list:
              on: '266-4655'       go to a screen. The numbers are the Figma frame, written with "-" (list below). move: 'slide-left' chooses how.
                                   back: ['398-6526'] = the screens the Back arrow then leads to, oldest first
              scroll: 354          scroll the app page to this place
              tap: 'Meds'          the finger presses a button that is linked in Figma, and the app answers as in Figma.
                                   The name of every button is its "label" in prototype.json. spot: [266, 201] = where exactly it presses
              at: [367, 557]       the finger points at a place that has no link. Add press: true and it also presses
              fx: ...              one small animation (examples below)
              wait: 1500           stay for 1.5 seconds (1000 = 1 second)
            Only in "missed": note: 1 to 5 = this message in the red box arrives now, light: 'ai' = this text point lights up
   fx       pop    parts are lifted for a moment   { fx: 'pop', rects: [[x, y, width, height], ...], by: 1.1, radius: 20 }
                   of: '312-3241' takes the parts from that screen, so a page can change piece by piece
            rise   parts come up one by one        { fx: 'rise', rects: [...], cover: '#fff' }     cover = the color behind them
            hide   parts stay empty until a later  { fx: 'hide', rects: [...], cover: '#fff' }
                   rise with add: true fills them
            tick   check marks                     { fx: 'tick', at: [[x, y], ...], size: 28, color: '#8bd5a9' }
            dots   days fill one by one            { fx: 'dots', at: [[x, y, '2'], ...], size: 32, color: '#8bd5a9' }     a fourth number = the size of that day
            type   text is typed                   { fx: 'type', box: [x, y, width, height], text: '...', cover: '#fff' }
            scan   a light runs over a code        { fx: 'scan', rect: [x, y, width, height], color: '#ee6c4d' }
            ring   a frame around a part           { fx: 'ring', rect: [x, y, width, height], color: '#6285ff', radius: 16 }
            gap: 400 = time between two parts. add: true keeps the animation before it. in: 'fixed' is for the bars that do not scroll.
   All places are Figma pixels (the app is 430 x 932), counted from the top left corner of the whole app page (at: from the corner of the screen).

   Screens  321-3396 Welcome, 321-3630 Get started, 321-3669 Log in, 266-4655 Home, 266-4555 Home with the month, 280-5290 Notifications,
            277-484 Meds, 395-4960 Details of a pill, 321-5264 Contacts, 451-2660 Chats, 451-5300 Chat with LANDER, 285-5588 Add pills,
            280-4418 Scan the QR code, 312-3099 Pill details (312-3099-scan: after scanning), 398-6526 Customize the pill, 312-3241 Customized pill,
            312-3457 Fill the pillbox, 312-3377 Alarms, 312-3730 Pills added, 333-936 Pillbox, 371-4267 Pillbox, refilling required,
            371-4566 Emptying, 371-4597 Fill the pillbox (refill), 371-4857 Refilled, 352-1033 Portable, 372-1402 Portable with dates,
            352-1584 Suggested shape, 329-5529 Profile                                                                                      */

window.PILLENDAR_FEATURES = [
  {
    id: 'home', start: '266-4655', // Medication and home page
    intro: [
      { on: '321-3396', wait: 850 },
      { on: '321-3630', move: 'slide-up', wait: 350 },
      { tap: 'Log in', wait: 150 },
      { tap: 'Type your password', wait: 250 },
      { tap: 'Log in', wait: 300 }
    ],
    points: {
      record: { text: ['', 'check their record,'],
        demo: [
          { on: '266-4655', wait: 400 },
          { tap: 'Monthly calendar', spot: [257, 171], wait: 500 },
          { tap: 'Taken', fx: 'tick', at: [[51, 730]], size: 28, color: '#8bd5a9', wait: 1100 },
          { tap: 'Meds', wait: 100 },
          { scroll: 354 },
          { fx: 'pop', rects: [[10, 920, 191, 199], [213, 920, 191, 199]], by: 1.045, radius: 20, gap: 650, wait: 1900 }
        ] },
      import: { text: ['', 'import a new medication schedule, and'],
        demo: [
          { on: '277-484', wait: 300 },
          { tap: 'Add a pill', wait: 200 },
          { fx: 'pop', rects: [[21, 409, 389, 59], [21, 485, 389, 59]], by: 1.06, radius: 30, gap: 480, wait: 2000 }
        ] },
      personal: { text: ['', 'personalize the experience.'],
        demo: [
          { on: '398-6526', back: ['277-484', '285-5588', '312-3099'], wait: 200 },
          { at: [150, 300], press: true },
          { fx: 'type', box: [46, 287, 312, 30], text: 'Morning Pills!', cover: '#fff', size: 15, color: '#808080', weight: 500, font: 'system-ui', wait: 850 },
          { at: [154, 598], press: true },
          { fx: 'pop', of: '312-3241', rects: [[66, 572, 52, 52]], by: 1, add: true },
          { fx: 'pop', of: '312-3241', rects: [[129, 572, 52, 52]], by: 1.18, radius: 26, add: true, wait: 350 },
          { at: [273, 733], press: true },
          { on: '312-3241', back: ['277-484', '285-5588', '312-3099', '398-6526'] },
          { fx: 'pop', rects: [[152, 372, 130, 130]], by: 1.15, radius: 18, wait: 2000 }
        ] }
    }
  },
  {
    id: 'import', start: '277-484', // Automated Medication Schedule Import
    points: {
      qr: { text: ['QR Code Scanning:', 'Users can scan a pharmacy-provided QR code to automatically transfer medication details—such as name, form, reason, regularity, duration, and description—into the app.'],
        demo: [
          { on: '285-5588', wait: 400 },
          { tap: 'Scan the QR code' },
          { fx: 'scan', rect: [99, 368, 254, 256], color: '#ee6c4d', times: 1, wait: 1500 },
          { on: '312-3099-scan', move: 'slide-left', fx: 'rise', rects: [[14, 206, 401, 74], [14, 280, 401, 74], [14, 354, 401, 74], [14, 428, 401, 74], [14, 502, 401, 118], [14, 620, 401, 142]], cover: '#fff', gap: 260, wait: 3000 }
        ] },
      simple: { text: ['Simplified Management:', 'This feature avoids errors, eliminates manual entry, and ensures accurate, up-to-date medicine reminders with a quick scan.'],
        demo: [
          { on: '312-3099-scan' },
          { fx: 'tick', at: [[383, 242], [383, 316], [383, 390], [383, 466], [383, 535], [383, 654]], size: 22, color: '#8bd5a9', gap: 230, wait: 2300 },
          { on: '280-5290', back: ['266-4655'], fx: 'rise', rects: [[14, 180, 402, 92]], cover: '#fff', wait: 2000 }
        ] },
      manual: { text: ['Manual Import:', 'If the QR code is missing, users can manually import the medication details.'],
        demo: [
          { on: '285-5588', wait: 200 },
          { tap: 'Add info manually', fx: 'hide', rects: [[250, 228, 110, 28], [300, 302, 40, 27], [230, 376, 136, 28], [243, 451, 104, 28], [278, 524, 68, 28], [54, 569, 314, 28], [42, 684, 284, 48]], cover: '#fff', wait: 100 },
          { at: [379, 242], press: true },
          { fx: 'rise', rects: [[250, 228, 110, 28]], cover: '#fff', add: true },
          { at: [379, 316], press: true },
          { fx: 'rise', rects: [[300, 302, 40, 27]], cover: '#fff', add: true },
          { at: [379, 390], press: true },
          { fx: 'rise', rects: [[230, 376, 136, 28]], cover: '#fff', add: true },
          { at: [379, 466], press: true },
          { fx: 'rise', rects: [[243, 451, 104, 28]], cover: '#fff', add: true },
          { at: [379, 535], press: true },
          { fx: 'rise', rects: [[278, 524, 68, 28], [54, 569, 314, 28]], cover: '#fff', gap: 160, add: true },
          { at: [379, 654], press: true },
          { fx: 'rise', rects: [[42, 684, 284, 48]], cover: '#fff', add: true, wait: 1900 }
        ] }
    }
  },
  {
    id: 'identify', start: '312-3099-scan', // Personalized Pill Identification & Alerts
    points: {
      custom: { text: ['Customization:', 'Users can tailor their medication alerts by selecting icon shapes, colors, nicknames, and alert modes for taking pills and refilling the pillbox.'],
        demo: [
          { on: '398-6526', wait: 300 },
          { at: [150, 300], press: true },
          { fx: 'type', box: [46, 287, 312, 30], text: 'Morning Pills!', cover: '#fff', size: 15, color: '#808080', weight: 500, font: 'system-ui', wait: 900 },
          { at: [154, 598], press: true },
          { fx: 'pop', of: '312-3241', rects: [[66, 572, 52, 52]], by: 1, add: true },
          { fx: 'pop', of: '312-3241', rects: [[129, 572, 52, 52]], by: 1.18, radius: 26, add: true, wait: 500 },
          { at: [273, 733], press: true },
          { on: '312-3241', back: ['398-6526'] },
          { fx: 'pop', rects: [[152, 372, 130, 130]], by: 1.15, radius: 18, wait: 1500 },
          { on: '312-3377', move: 'slide-left', back: ['398-6526', '312-3241', '312-3457'], wait: 200 },
          { at: [367, 557], press: true },
          { fx: 'tick', at: [[367, 557]], size: 28, color: '#8bd5a9', wait: 300 },
          { at: [367, 701], press: true },
          { fx: 'tick', at: [[367, 701]], size: 28, color: '#8bd5a9', add: true, wait: 1500 }
        ] },
      filling: { text: ['Pillbox Filling:', 'A visual map of the pillbox compartments assists users in correctly filling the pillbox with new pills.'],
        demo: [
          { on: '312-3457', back: ['398-6526', '312-3241'], fx: 'dots', at: [[111, 259, '2'], [211, 259, '4'], [311, 259, '6'], [62, 298, '8'], [161, 298, '10'], [262, 298, '12'], [362, 298, '14'], [111, 335, '16'], [212, 335, '18'], [311, 335, '20'], [62, 374, '22'], [161, 374, '24'], [262, 374, '26'], [362, 374, '28'], [111, 411, '30']], size: 30, color: '#6285ff', cover: '#fff', was: '#555', text: 15, font: 'system-ui', gap: 170, wait: 4600 }
        ] }
    }
  },
  {
    id: 'care', start: '321-5264', // Integrated Care Support
    points: {
      remind: { text: ['Multi-layered Reminders:', 'The app leverages pillbox weight sensors to detect missed doses and immediately notifies both patients and their caregivers. Within the contact section, caregivers can send texts and messages to remind patients to take their medication.'],
        demo: [
          { on: '266-4655', wait: 300 },
          { tap: 'Notifications', fx: 'rise', rects: [[14, 180, 402, 92], [14, 503, 402, 106]], cover: '#fff', gap: 600, wait: 2400 },
          { tap: 'Contacts', wait: 150 },
          { tap: 'Chats', fx: 'rise', rects: [[8, 154, 412, 96], [8, 250, 412, 90]], cover: '#fff', gap: 500, wait: 2100 }
        ] },
      ai: { text: ['AI-Powered Assistance:', 'An AI assistant actively reaches out to users with personalized reminders and can answer medication-related questions.'],
        demo: [
          { on: '451-2660', wait: 200 },
          { tap: 'LANDER (AI Assistant)', fx: 'rise', rects: [[30, 208, 303, 269], [30, 500, 303, 111], [187, 634, 222, 67], [30, 724, 303, 63]], cover: '#fff', gap: 750, wait: 4100 }
        ] },
      contact: { text: ['Enhanced Communication:', 'Users can chat directly with their medical contacts, and the system provides easy access to doctors’ information for appointment scheduling and follow-ups.'],
        demo: [
          { on: '321-5264', wait: 200 },
          { fx: 'pop', rects: [[22, 214, 115, 138], [145, 214, 115, 138], [268, 214, 115, 138]], by: 1.055, radius: 20, gap: 500, wait: 2300 },
          { tap: 'Chats', wait: 100 },
          { fx: 'pop', rects: [[14, 252, 399, 79]], by: 1.06, radius: 20, wait: 1900 }
        ] }
    },
    more: {
      missed: [
        { on: '280-5290', back: ['266-4655'], light: 'remind', note: 1, fx: 'rise', rects: [[14, 328, 402, 100], [14, 503, 402, 106]], cover: '#fff', gap: 500, wait: 1700 },
        { on: '451-5300', move: 'slide-left', back: ['451-2660'], light: 'ai', fx: 'rise', rects: [[30, 500, 303, 111], [187, 634, 222, 67], [30, 724, 303, 63]], cover: '#fff', gap: 1200, wait: 150 },
        { note: 2, wait: 1200 },
        { note: 3, wait: 1200 },
        { note: 4, wait: 1000 },
        { note: 5, wait: 1500 }
      ]
    }
  },
  {
    id: 'dashboard', start: '266-4655', // Smart Pillbox Dashboard
    points: {
      tab: { text: ['Dedicated Pillbox Tab:', 'Connected to the app via Bluetooth.'],
        demo: [
          { on: '266-4655', wait: 300 },
          { tap: 'Pillbox' },
          { fx: 'ring', in: 'fixed', rect: [250, 834, 80, 76], color: '#6285ff', radius: 16, wait: 1400 }
        ] },
      calendar: { text: ['Calendar View:', 'Displays visual cues for missed, taken, and upcoming pills.'],
        demo: [
          { on: '333-936', wait: 200 },
          { fx: 'pop', rects: [[202, 332, 30, 30], [252, 370, 30, 30]], by: 1.45, radius: 15, gap: 60 },
          { fx: 'pop', rects: [[296, 562, 73, 24]], by: 1.24, radius: 12, add: true, wait: 1200 }, // Missed
          { fx: 'pop', rects: [[102, 332, 30, 30], [302, 332, 30, 30], [52, 370, 30, 30], [152, 370, 30, 30], [352, 370, 30, 30], [102, 408, 30, 30]], by: 1.35, radius: 15, gap: 40, add: true },
          { fx: 'pop', rects: [[142, 562, 68, 24]], by: 1.24, radius: 12, add: true, wait: 1250 }, // Empty: these pills are taken
          { fx: 'pop', rects: [[302, 408, 30, 30], [52, 446, 30, 30], [152, 446, 30, 30], [252, 446, 30, 30], [352, 446, 30, 30], [102, 484, 30, 30]], by: 1.35, radius: 15, gap: 40, add: true },
          { fx: 'pop', rects: [[222, 562, 63, 24]], by: 1.24, radius: 12, add: true, wait: 1400 } // Filled: these are still to come
        ] },
      refill: { text: ['Refilling Schedule:', 'Shows the refill timeline for each pill in your regimen.'],
        demo: [
          { on: '333-936' },
          { fx: 'pop', rects: [[277, 668, 121, 29], [277, 710, 121, 29], [277, 751, 121, 29]], by: 1.12, radius: 15, gap: 200, wait: 1200 },
          { tap: 'Refill in 14 days', wait: 1500 },
          { on: '371-4597', move: 'slide-left', back: ['371-4267', '371-4566'], wait: 150 },
          { fx: 'dots', at: [[117, 469, '2'], [217, 469, '4'], [317, 469, '6'], [67, 507, '8'], [167, 507, '10'], [267, 507, '12'], [367, 507, '14'], [117, 545, '16'], [217.5, 547, '18', 25], [317, 545, '20'], [67, 583, '22'], [167, 583, '24'], [267, 583, '26'], [367, 583, '28'], [117, 621, '30']], size: 32, color: '#8bd5a9', text: 15, font: 'system-ui', gap: 75, wait: 2000 }
        ] },
      portable: { text: ['', 'The application gives clear instructions on how to disassemble and assemble the portable mode to suit the users’ needs.'],
        demo: [
          { on: '333-936', move: 'slide-right' },
          { tap: 'Portable', spot: [266, 201], wait: 100 },
          { tap: 'Choose travel dates', spot: [216, 487], wait: 300 },
          { tap: 'Continue', fx: 'rise', rects: [[70, 261, 54, 54], [131, 261, 54, 54], [192, 261, 54, 54], [253, 261, 54, 54], [314, 261, 54, 54]], cover: '#fff', gap: 130, wait: 1200 },
          { fx: 'pop', rects: [[95, 427, 126, 92]], by: 1.25, wait: 1500 }
        ] }
    }
  }
];

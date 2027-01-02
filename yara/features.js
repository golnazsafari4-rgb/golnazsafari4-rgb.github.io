/* The six app features: what is written beside the phone, and what the phone shows. Edit, save, reload: no build needed.

   The phone runs the real app from Figma (./figma/prototype.json). Every point has its own small demo.
   The three demos of a feature play one after the other. A click on a point plays only that one.

   text   [bold start, rest]
   demo   steps, played from top to bottom. One step can hold several things; they run in the order of this list:
            on: '138-319'            go to a screen. The numbers are the Figma frame, written with "-" (list below).
                                     Add fresh: true to open it again from the top
            scroll: 240              scroll the app page to this place
            tap: 'Find my buddy'     the finger presses a button that is linked in Figma, and the app answers as in Figma.
                                     The name of every button is its "label" in prototype.json
            at: [312, 808]           the finger points at a place that has no link. Add press: true and it also presses
            fx: ...                  one small animation (examples below)
            wait: 1500               stay for 1.5 seconds (1000 = 1 second)
   fx     pop    parts grow for a moment          { fx: 'pop', rects: [[x, y, width, height], ...], by: 1.1, radius: 20 }
          rise   parts come up one by one         { fx: 'rise', rects: [...], cover: '#faf5e5' }     cover = the colour behind them
          slide  parts come in from the side      { fx: 'slide', rects: [...], cover: '#faf5e5' }
                 (the parts of rise and slide are already hidden when their screen arrives, so name every part that is in sight)
          tick   check marks                      { fx: 'tick', at: [[x, y], ...], color: '#170183' }
          type   text is typed                    { fx: 'type', box: [x, y, width, height], text: '...', cover: '#ede7d5' }
          bar    a bar fills up                   { fx: 'bar', rect: [...], cover: '#dbe7a3', color: '#bbce63', to: 57 }
          add: true keeps the animation before it on the screen. in: 'fixed' is for the bars that do not scroll.
   All places are Figma pixels, counted from the top left corner of the whole app page (at: from the corner of the screen).

   Screens   651-3634 Welcome, 138-319 Home, 253-1414 Find the right office, 241-1040 Find your buddy, 138-1179 Forums,
             543-2089 Before the thread, 364-824 Thread, 299-1629 Ask AI, 210-1889 Upcoming, 406-1119 Upcoming (Thursday),
             285-3881 Joined, 285-3485 Discover, 183-1772 Event, 268-1492 Club, 406-1382 Club channel, 138-674 Chats,
             138-751 Groups, 395-1012 Message requests, 138-441 Profile, 442-324 My progress                                      */

// The first meeting, beside the list of features: log in, then a look at the four parts of the app
window.YARA_START = [
  { on: '651-3634', wait: 1100 },
  { tap: 'Log in through Purdue Portal', wait: 1300 },
  { scroll: 520, wait: 900 },
  { tap: 'Community', wait: 1500 },
  { tap: 'Forums', wait: 1500 },
  { tap: 'Messages', wait: 900 }
];

window.YARA_FEATURES = [
  {
    id: 'f1', // Personalized Transition Guidance
    points: [
      { text: ['Student Status card:', 'shows name, program, degree level, and year at the top of the home screen.'],
        demo: [
          { on: '138-319', wait: 1000 },
          { fx: 'pop', rects: [[20, 182, 362, 82]], by: 1.06, radius: 40, wait: 2300 }
        ] },
      { text: ['Stage-based checklist:', 'links to the student’s university account and fills in the tasks and deadlines for their current stage.'],
        demo: [
          { on: '138-319', scroll: 230 },
          { fx: 'rise', rects: [[20, 416, 362, 72], [20, 499, 362, 72], [20, 582, 362, 63]], cover: '#ede7d5', gap: 420, wait: 3300 }
        ] },
      { text: ['Updates as you go:', 'the checklist adjusts automatically as tasks are completed.'],
        demo: [
          { on: '138-319', scroll: 230 },
          { at: [51, 222], press: true },
          { fx: 'tick', at: [[51.5, 452]], size: 33, color: '#170183', wait: 500 },
          { at: [51, 305], press: true },
          { fx: 'tick', at: [[51.5, 535]], size: 33, color: '#170183', add: true, wait: 500 },
          { at: [51, 383], press: true },
          { fx: 'tick', at: [[51.5, 613.5]], size: 33, color: '#170183', add: true, wait: 1500 }
        ] }
    ]
  },
  {
    id: 'f2', // Trusted Information Routing
    points: [
      { text: ['Ask in your own words:', 'under “Connect to the right office!”, students type their question.'],
        demo: [
          { on: '138-319', scroll: 930, wait: 300 },
          { fx: 'type', box: [34, 1312, 272, 44], text: 'I have a registration hold', cover: '#ede7d5', size: 13, color: '#170183', font: 'Poppins', wait: 1900 },
          { tap: 'Find the right office', wait: 1300 }
        ] },
      { text: ['Get the right contact:', 'the Right Office Finder suggests the offices responsible, each with a short description of what it handles.'],
        demo: [
          { on: '253-1414', scroll: 400 },
          { fx: 'rise', rects: [[20, 512, 362, 185], [20, 721, 362, 198], [20, 943, 362, 185], [20, 1152, 362, 207]], cover: '#faf5e5', gap: 440, wait: 3500 }
        ] },
      { text: ['Reach out in-app:', 'students can open the office website or message its registered contact directly, with email as a fallback.'],
        demo: [
          { on: '253-1414', scroll: 400 },
          { at: [95, 258], press: true },
          { fx: 'pop', rects: [[40, 638, 111, 40]], by: 1.16, radius: 20, wait: 900 },
          { at: [318, 258], press: true },
          { fx: 'pop', rects: [[274, 638, 88, 40]], by: 1.16, radius: 20, wait: 900 },
          { at: [306, 691], press: true },
          { fx: 'pop', rects: [[249, 1070, 113, 40]], by: 1.16, radius: 20, wait: 1500 }
        ] }
    ]
  },
  {
    id: 'f3', // Discussion Forums and Peer Q&A
    points: [
      { text: ['Searchable forum:', 'topic filters like Housing, Registration, Daily Life, and Course Help, with an AI summary on each post.'],
        demo: [
          { on: '138-1179', wait: 700 },
          { fx: 'pop', rects: [[82, 308, 58, 25], [166, 308, 58, 25], [250, 308, 82, 25], [28, 510, 346, 136]], by: 1.05, radius: 13, gap: 520, wait: 3300 }
        ] },
      { text: ['Layered reliability:', 'helpful ratings, likes, and clearly marked staff answers help students judge an answer before acting on it.'],
        demo: [
          { on: '138-1179' },
          { at: [201, 677], press: true }, // in Figma a short message comes between (543-2089); here straight on to the thread
          { on: '364-824', wait: 500 },
          { scroll: 640 },
          { fx: 'pop', rects: [[276, 697, 91, 26], [26, 836, 114, 36], [26, 1080, 84, 34], [128, 1080, 106, 34]], by: 1.16, radius: 13, gap: 520, wait: 3200 }
        ] },
      { text: ['Ask AI:', 'if no thread matches, the assistant routes the question to a peer who has discussed it or to the right office.'],
        demo: [
          { on: '138-1179', wait: 300 },
          { tap: 'Ask AI', wait: 400 },
          { fx: 'type', box: [34, 701, 250, 30], text: 'Who can help with my first lease?', cover: '#ede7d5', size: 13, color: '#170183', font: 'Poppins', wait: 2200 },
          { at: [348, 716], press: true }, // the arrow has no link in Figma yet; the buddy who "can help with housing" is the answer
          { on: '241-1040', scroll: 340, wait: 200 },
          { fx: 'pop', rects: [[20, 711, 362, 168]], by: 1.05, radius: 40, wait: 2300 }
        ] }
    ]
  },
  {
    id: 'f4', // Community Discovery, Events, and Peer Matching
    points: [
      { text: ['Upcoming:', 'a campus-wide event calendar that shows who’s going, with an RSVP.'],
        demo: [
          { on: '210-1889', wait: 200 },
          { fx: 'pop', rects: [[20, 333, 46, 69], [73, 333, 46, 69], [125, 333, 46, 69], [178, 333, 46, 69], [231, 333, 46, 69], [283, 333, 46, 69], [336, 333, 46, 69]], by: 1.16, radius: 23, gap: 90, wait: 1700 },
          { tap: 'See more: Cultural Night' },
          { scroll: 640 },
          { fx: 'pop', rects: [[35, 1009, 57, 57], [104, 1009, 57, 57], [173, 1009, 57, 57], [241, 1009, 57, 57], [310, 1009, 57, 57]], by: 1.22, radius: 29, gap: 170, wait: 1500 },
          { at: [312, 808], press: true },
          { fx: 'pop', rects: [[257, 789, 111, 38]], in: 'fixed', by: 1.14, radius: 19 },
          { fx: 'tick', in: 'fixed', at: [[277, 808]], size: 21, color: '#170183', add: true, wait: 1100 }
        ] },
      { text: ['Joined and Discover:', 'one channel per group for news and resources, plus suggested groups based on the student’s profile.'],
        demo: [
          { on: '210-1889' },
          { tap: 'Joined', wait: 400 },
          { tap: 'Check updates', wait: 1300 },
          { on: '285-3485', wait: 300 },
          { fx: 'slide', rects: [[20, 446, 318, 250], [347, 446, 55, 250]], cover: '#faf5e5', from: 80, wait: 1700 }
        ] },
      { text: ['Find My Buddy:', 'matches students by language, year, or field, and shows the topics each peer can help with.'],
        demo: [
          { on: '138-319', scroll: 520 },
          { tap: 'Find my buddy' },
          { scroll: 200 },
          { fx: 'rise', rects: [[20, 327, 362, 168], [20, 519, 362, 168], [20, 711, 362, 168], [20, 903, 362, 168]], cover: '#faf5e5', gap: 360, wait: 2400 }
        ] }
    ]
  },
  {
    id: 'f5', // Communication Bridge
    points: [
      { text: ['Chats and Groups:', 'direct and group conversations in one place, connected to familiar channels like WhatsApp.'],
        demo: [
          { on: '138-674', wait: 900 },
          { tap: 'Groups', wait: 400 },
          { fx: 'pop', rects: [[345, 109, 37, 37]], by: 1.4, radius: 19, wait: 1900 }
        ] },
      { text: ['No empty inbox:', 'new students are added to their cohort group automatically.'],
        demo: [
          { on: '138-674', wait: 200 },
          { tap: 'Groups', wait: 300 },
          { fx: 'slide', rects: [[20, 431, 362, 115]], cover: '#faf5e5', from: 90, wait: 2600 }
        ] },
      { text: ['Message requests:', 'students review new contacts from forums, buddy matches, or clubs before starting a conversation.'],
        demo: [
          { on: '138-674', wait: 200 },
          { tap: 'Open message requests', wait: 100 },
          { fx: 'rise', rects: [[16, 126, 370, 108], [16, 270, 370, 108], [16, 414, 370, 108], [16, 558, 370, 108]], cover: '#faf5e5', gap: 360, wait: 3300 }
        ] }
    ]
  },
  {
    id: 'f6', // Contribution, Trust, and Recognition
    points: [
      { text: ['Daily prompt:', 'three discussion posts matched to the student’s experience, ready to answer.'],
        demo: [
          { on: '138-319', scroll: 1228 },
          { fx: 'slide', rects: [[16, 1664, 276, 268], [296, 1664, 106, 268]], cover: '#faf5e5', from: 80, gap: 260, wait: 1500 },
          { at: [214, 651], press: true },
          { fx: 'pop', rects: [[156, 1860, 116, 38]], by: 1.16, radius: 19, wait: 1600 }
        ] },
      { text: ['Points and levels:', 'students move from New Bird to Belonging Builder through helpful answers, comments, and likes.'],
        demo: [
          { on: '138-319', fresh: true, wait: 200 },
          { tap: 'Profile', wait: 300 },
          { fx: 'pop', rects: [[21, 344, 172, 51], [211, 344, 172, 51], [211, 421, 172, 51]], by: 1.1, radius: 26, gap: 420, wait: 1900 },
          { fx: 'bar', rect: [26, 555, 352, 25], cover: '#dbe7a3', color: '#bbce63', to: 57.7, wait: 1200 },
          { fx: 'pop', rects: [[28, 650, 40, 44], [83, 648, 43, 46], [141, 633, 65, 75], [221, 649, 42, 44], [278, 644, 42, 52], [335, 646, 42, 48]], by: 1.25, gap: 130, add: true, wait: 2100 }
        ] },
      { text: ['Visible badge:', 'the level shows next to the student’s name in threads, buddy matches, and message requests.'],
        demo: [
          { on: '364-824', scroll: 860 },
          { fx: 'pop', rects: [[26, 921, 184, 54], [26, 1195, 184, 54], [26, 1447, 206, 54]], by: 1.12, radius: 16, gap: 560, wait: 3100 }
        ] }
    ]
  }
];

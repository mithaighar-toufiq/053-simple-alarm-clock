# #53 Simple Alarm Clock — Beginner

A live clock with multiple alarms, WebAudio beep, snooze and dismiss.

## Features
- Live clock and date, updating every second
- Add multiple labelled alarms, toggle on/off, delete; saved in localStorage
- WebAudio beep sound (no audio file needed), test-sound button
- Snooze 5 minutes or dismiss when ringing

## How to run
Open `index.html` in any browser (double-click works, `file://` is fine). No internet, build step or server needed.

## Tech
Single self-contained HTML file: inline CSS and vanilla JavaScript, localStorage for data. No CDN, fonts, images or APIs.

## Limitations
The tab must stay open for alarms to ring — a closed page cannot run. Sound also needs one click on the page first due to browser autoplay rules. Alarms fire within the matching minute.

Built by MITHAIGHAR TOUFIQ

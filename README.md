# Santuário São Francisco de Assis

Mass times, calendar and contact info for my parish in Xaxim, Curitiba (Brazil). The app itself is in Portuguese.

**Live: https://felipedlima.github.io/santuario-sao-francisco/**

![Home page](docs/desktop.png)

- Next Mass with a countdown, a Google Calendar reminder and a WhatsApp invite
- The following two weeks day by day, including monthly Masses and special dates
- Tabs for Mass times, calendar, building fund, livestream, prayers and parish office
- Mobile and desktop layouts, light and dark themes, adjustable text size
- One-tap WhatsApp messages for the parish office, and a warning when times have not been checked for two months
- Works offline after the first visit when served over HTTPS

Plain HTML, CSS and JavaScript. No framework, no build step. Open `index.html` in a browser to run it.

## Files

| File | What it does |
| --- | --- |
| `dados.js` | Schedule, contacts and special dates. The only file to edit for updates |
| `calendario.js` | Date and time logic, no DOM access |
| `app.js` | Rendering, tabs and text size |
| `sw.js` | Offline copy, network first so nobody sees old times while online |
| `testes.html` | Tests for `calendario.js`. Open it in a browser to run them |

## Updating the schedule

Edit `dados.js`. Days go from 0 (Sunday) to 6 (Saturday). An entry in `especiais` replaces that day's regular schedule and drops off once the date has passed. Update `conferido` with the date you checked the times.

## Credits

Some ideas came from other open source church projects: keeping parish data apart from the page ([1clickparish](https://github.com/ryanmlo/1clickparish)) and showing when times were last checked ([open-mass-times](https://github.com/coletebou/open-mass-times)). No code was copied.

## Disclaimer

Independent project, not an official channel of the parish. Times came from the parish's Instagram and YouTube and the Archdiocese of Curitiba website in December 2026. Check with the parish office before relying on them, especially on holidays.

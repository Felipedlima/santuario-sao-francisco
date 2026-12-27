# Santuário São Francisco de Assis

Mass times, calendar and contact info for my parish in Xaxim, Curitiba (Brazil). The app itself is in Portuguese.

![Home page](docs/desktop.png)

- Next Mass with a countdown, and the following two weeks day by day
- Monthly Masses and special dates that override the regular schedule
- Tabs for Mass times, calendar, building fund, livestream, prayers and parish office
- Mobile and desktop layouts, light and dark themes

It is a single HTML file with no dependencies or build step, apart from two web fonts. Open `index.html` in a browser to run it.

## Updating the schedule

Everything that changes is in the `PAROQUIA` object, in the block marked `EDITE AQUI` in `index.html`. Days go from 0 (Sunday) to 6 (Saturday). An entry in `especiais` replaces that day's regular schedule and disappears once the date has passed.

## Disclaimer

Independent project, not an official channel of the parish. Times came from the parish's Instagram and YouTube and the Archdiocese of Curitiba website on December 27, 2026. Check with the parish office before relying on them, especially on holidays.

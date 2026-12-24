# University Advising

Plan a semester with prerequisite, seat and clash checks.

![Preview](preview.webp)

## Features

- Course search, with a filter for courses you can take
- Checks for prerequisites, full sections, time clashes and the 12-credit limit
- A weekly timetable
- A degree map of what unlocks what

## Run it

You need [Node.js](https://nodejs.org) 22.13 or newer. There are no packages to install.

```
git clone https://github.com/atikurNSU/university-advising.git
cd university-advising
npm start
```

Then open http://localhost:3008. The app starts with sample data. **Reset demo** at the bottom of the page brings it back.

If you open `index.html` without the server, the app still works but saves in the browser instead of the database.

## Database

The data is saved in a SQLite file, `data/app.db`, which is made the first time you start the app. It is not part of this repository.

- `picks`: the chosen course sections
- `plan`: when the plan was sent to the advisor

The page sends its data to `/api/state` after each change, and the server saves it to these tables in one transaction. `meta` holds a version number, so an old tab cannot overwrite newer data. The app has one shared set of data and no user accounts, and the server only answers on your own computer.

## Files

- `index.html`, `advising.js`: the page, its screens and logic
- `kit.js`, `kit.css`: helpers and base styles
- `server.js`: the web server and API
- `schema.sql`, `db.js`: the tables, and the code that reads and writes them
- `test/`: tests, run with `npm test`

## About

Owner: [atikurNSU](https://github.com/atikurNSU)

Courses, seats and times are samples kept in `advising.js`. Sending to the advisor only marks the plan as sent.

## License

[MIT](LICENSE)

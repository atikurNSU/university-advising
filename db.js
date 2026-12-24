/* Moves the app's data between the page and the tables in schema.sql. */
module.exports = {
  port: 3008,
  page: 'advising.js',
  tables: ['picks', 'plan'],   // emptied in this order before each save
  load(all) {
    return { pick: all('SELECT * FROM picks ORDER BY rowid').map(p => ({ code: p.course, n: p.section })), sent: all('SELECT sent_on FROM plan')[0].sent_on };
  },
  store(add, s) {
    s.pick.forEach(p => add('picks', { course: p.code, section: p.n }));
    add('plan', { id: 1, sent_on: s.sent });
  }
};

/* Weekly cook-along
   One recipe a week that everyone cooks. Weeks run Monday to Sunday.

   To change what's coming up, edit ROTATION (it repeats from the top
   when it runs out). To force a recipe for a particular week, add the
   Monday's date to PINNED, e.g. "2026-12-21": "crackly-brownie-cookies". */
(function () {
  const START = "2026-11-23"; // the Monday ROTATION[0] runs

  const ROTATION = [
    "massaman-style-curry",
    "welsh-shepherds-pie",
    "laksa-soup",
    "mushroom-stroganoff",
    "crackly-brownie-cookies",
    "creamy-tomato-butter-beans",
    "smokin-hot-bean-stew",
    "cauli-pea-tikka-masala",
    "sundried-tomato-risotto",
    "korean-style-cabbage-pancakes",
    "berried-treasure-blueberry-muffins",
    "thai-satay-noodle-stir-fry",
  ];

  const PINNED = {
    // "2026-12-21": "crackly-brownie-cookies",
  };

  const DAY = 86400000;

  function mondayOf(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const back = (d.getDay() + 6) % 7; // Monday = 0
    d.setDate(d.getDate() - back);
    return d;
  }
  function isoDay(d) {
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function current(now = new Date()) {
    const monday = mondayOf(now);
    const sunday = new Date(monday.getTime() + 6 * DAY);
    const key = isoDay(monday);
    const [y, m, d] = START.split("-").map(Number);
    const start = new Date(y, m - 1, d);
    const weeks = Math.round((monday - start) / (7 * DAY));
    const idx = ((weeks % ROTATION.length) + ROTATION.length) % ROTATION.length;
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysLeft = Math.round((sunday - today) / DAY); // 0 on Sunday
    return {
      slug: PINNED[key] || ROTATION[idx],
      weekOf: monday,
      endsOn: sunday,
      daysLeft,
      sinceISO: monday.toISOString(),
      next: ROTATION[(idx + 1) % ROTATION.length],
    };
  }

  window.RecipyCookAlong = { current, ROTATION, PINNED };
})();

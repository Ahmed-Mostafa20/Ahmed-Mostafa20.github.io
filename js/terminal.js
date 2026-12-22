/* The hero terminal: a small command interpreter with real answers about
   Ahmed. Everything is plain text, nothing leaves the page. */
(function () {
  var body = document.getElementById('term');
  var out = document.getElementById('term-out');
  var form = document.getElementById('term-form');
  var input = document.getElementById('term-input');
  var hint = document.getElementById('term-hint');
  if (!body || !out || !form || !input) return;

  var SITE = 'https://ahmed-mostafa20.github.io';

  function line(kind, key, value) {
    var row = document.createElement('div');
    row.className = 'o-row ' + (kind || '');
    if (key !== null && key !== undefined) {
      var k = document.createElement('span');
      k.className = 'o-k';
      k.textContent = key;
      row.appendChild(k);
    }
    var v = document.createElement('span');
    v.className = 'o-v';
    v.textContent = value;
    row.appendChild(v);
    return row;
  }

  function raw(text, cls) {
    var d = document.createElement('div');
    if (cls) d.className = cls;
    d.textContent = text;
    return d;
  }

  function print(nodes) {
    (nodes || []).forEach(function (n) { out.appendChild(n); });
    out.scrollTop = out.scrollHeight;
  }

  var CMDS = {
    help: function () {
      return [
        raw('available commands', 'o-note'),
        line('', 'whoami', 'who I am'),
        line('', 'ls', 'what is on this machine'),
        line('', 'cat work', 'the two systems I have shipped'),
        line('', 'cat background', 'experience and education'),
        line('', 'cat stack', 'what I build with'),
        line('', 'contact', 'how to reach me'),
        line('', 'cv', 'open my CV'),
        line('', 'clear', 'clear this screen')
      ];
    },
    whoami: function () {
      return [
        line('', 'name', 'Ahmed Mostafa'),
        line('', 'role', 'Software Engineer, full-stack'),
        line('', 'builds', 'production web applications'),
        line('', 'status', 'open to full-time roles'),
        raw('type "cat work" to see what I have shipped', 'o-note')
      ];
    },
    ls: function () {
      return [
        raw('work/  background/  stack/  contact  cv.pdf', 'o-v'),
        raw('(cat work, cat background, cat stack)', 'o-note')
      ];
    },
    'cat work': function () {
      return [
        line('', '01 Lam Spark', 'bilingual storefront + admin, ASP.NET Core & Next.js'),
        line('', '', 'live at lamspark.sa'),
        line('', '02 Hotel app', 'bookings, rooms and staff, React & SignalR'),
        line('', '', 'client work, private repository'),
        raw('the rest is on the page below', 'o-note')
      ];
    },
    'cat background': function () {
      return [
        line('', '2026 - now', 'Freelance Software Engineer'),
        line('', '2026', 'Full-Stack Engineer Intern, Oskfel Software (remote)'),
        line('', '2021 - 2025', 'BSc Computer Science, Pharos University, GPA 3.5/4.0'),
        line('', '2024', 'Back-End Development, Route'),
        line('', '2023', 'Full-Stack Development, AMIT Learning')
      ];
    },
    'cat stack': function () {
      return [
        line('', 'languages', 'C#  TypeScript  JavaScript  SQL'),
        line('', 'backend', 'ASP.NET Core  EF Core  SignalR  Node/Express'),
        line('', 'frontend', 'React  Next.js  RTL & i18n'),
        line('', 'data', 'PostgreSQL  MongoDB  MySQL'),
        line('', 'ops', 'Docker  Nginx  Linux  Cloudflare  GitHub Actions')
      ];
    },
    contact: function () {
      return [
        line('', 'email', 'ahmedmoustafasayed7@gmail.com'),
        line('', 'phone', '+20 114 346 2206'),
        line('', 'github', 'github.com/Ahmed-Mostafa20'),
        line('', 'linkedin', 'linkedin.com/in/ahmed-mostafa20'),
        raw('open to full-time software engineering roles', 'o-ok')
      ];
    },
    cv: function () {
      window.open(SITE + '/Ahmed-Mostafa-CV.pdf', '_blank', 'noopener');
      return [raw('opening Ahmed-Mostafa-CV.pdf', 'o-note')];
    },
    github: function () {
      window.open('https://github.com/Ahmed-Mostafa20', '_blank', 'noopener');
      return [raw('opening github.com/Ahmed-Mostafa20', 'o-note')];
    },
    linkedin: function () {
      window.open('https://linkedin.com/in/ahmed-mostafa20', '_blank', 'noopener');
      return [raw('opening linkedin.com/in/ahmed-mostafa20', 'o-note')];
    },
    sudo: function () {
      return [
        raw('nice try. permission denied.', 'o-ok'),
        raw('you do not need root to hire me - try: contact', 'o-note')
      ];
    },
    exit: function () {
      return [raw('there is no exit from a good portfolio. try: contact', 'o-note')];
    },
    clear: function () {
      out.innerHTML = '';
      return [];
    }
  };

  var last = '';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var cmd = (input.value || '').trim().replace(/\s+/g, ' ').toLowerCase();
    input.value = '';
    if (!cmd) return;
    last = cmd;

    var echo = document.createElement('div');
    echo.className = 'o-cmd';
    var p = document.createElement('span');
    p.className = 'p';
    p.textContent = '$ ';
    echo.appendChild(p);
    echo.appendChild(document.createTextNode(cmd));

    if (cmd === 'clear') { out.innerHTML = ''; return; }

    print([echo]);
    var fn = CMDS[cmd];
    if (fn) {
      print(fn());
    } else {
      print([raw('command not found: ' + cmd + ' - type help', 'o-err')]);
    }
    if (hint) hint.style.display = 'none';
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp' && last) { input.value = last; e.preventDefault(); }
    if (e.key === 'Escape') input.blur();
  });

  body.addEventListener('click', function (e) {
    if (e.target.closest('a, button') || String(window.getSelection())) return;
    input.focus();
  });

  print([
    document.createDocumentFragment ? (function () {
      var frag = document.createDocumentFragment();
      var l1 = document.createElement('div');
      l1.className = 'o-cmd';
      var p = document.createElement('span');
      p.className = 'p';
      p.textContent = '$ ';
      l1.appendChild(p);
      l1.appendChild(document.createTextNode('whoami --verbose'));
      frag.appendChild(l1);
      [
        ['role', 'Software Engineer, full-stack'],
        ['builds', 'web applications & back-end systems'],
        ['focus', 'React · Next.js · ASP.NET Core · PostgreSQL'],
        ['shipped', 'two production systems, built and deployed'],
        ['status', 'open to full-time roles']
      ].forEach(function (pair) { frag.appendChild(line('', pair[0], pair[1])); });
      return frag;
    })() : null
  ].filter(Boolean));
})();

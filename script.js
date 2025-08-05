let draftBoard = [];
let results = {};
let leaderboard = {};

function addSwimmer() {
  const name = document.getElementById('swimmer-name').value;
  const school = document.getElementById('school').value;

  if (name && school) {
    draftBoard.push({ name, school });
    updateDraftList();
  }
}

function updateDraftList() {
  const list = document.getElementById('draft-list');
  list.innerHTML = '';
  draftBoard.forEach((swimmer, index) => {
    const li = document.createElement('li');
    li.textContent = `${index + 1}. ${swimmer.name} (${swimmer.school})`;
    list.appendChild(li);
  });
}

function addResult() {
  const name = document.getElementById('result-name').value;
  const points = parseInt(document.getElementById('result-points').value);

  if (!results[name]) results[name] = 0;
  results[name] += points;

  updateResultsList();
  updateLeaderboard();
}

function updateResultsList() {
  const list = document.getElementById('results-list');
  list.innerHTML = '';
  for (let swimmer in results) {
    const li = document.createElement('li');
    li.textContent = `${swimmer}: ${results[swimmer]} pts`;
    list.appendChild(li);
  }
}

function updateLeaderboard() {
  leaderboard = {}; // Reset leaderboard

  draftBoard.forEach(({ name }) => {
    if (results[name]) {
      leaderboard[name] = results[name];
    }
  });

  const list = document.getElementById('leaderboard-list');
  list.innerHTML = '';

  const sorted = Object.entries(leaderboard).sort((a, b) => b[1] - a[1]);
  sorted.forEach(([name, points]) => {
    const li = document.createElement('li');
    li.textContent = `${name}: ${points} pts`;
    list.appendChild(li);
  });
}

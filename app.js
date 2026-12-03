const votes = [
  {date:'May 17', bill:'H.R. 8038', title:'National Security Supplemental', detail:'Foreign aid and defense appropriations', result:'Passed'},
  {date:'May 16', bill:'S. 2277', title:'Housing Supply Act', detail:'Zoning and housing development', result:'Passed'},
  {date:'May 15', bill:'H.R. 5244', title:'Clean Water Standards', detail:'Environmental protection measure', result:'Failed'},
  {date:'May 14', bill:'H.J.Res. 44', title:'Regulatory Review Resolution', detail:'Congressional review action', result:'Passed'}
];

const members = [
  {initials:'AS', party:'D', name:'Alexandra Smith', state:'CA–12', chamber:'House', votes:'97%', funded:'$8.2M'},
  {initials:'JR', party:'R', name:'James Reynolds', state:'TX–24', chamber:'House', votes:'94%', funded:'$6.7M'},
  {initials:'MD', party:'D', name:'Maya Delgado', state:'NV', chamber:'Senate', votes:'91%', funded:'$11.4M'},
  {initials:'CW', party:'I', name:'Cole Warren', state:'ME', chamber:'Senate', votes:'88%', funded:'$4.1M'},
  {initials:'KB', party:'R', name:'Karen Brooks', state:'OH–8', chamber:'House', votes:'96%', funded:'$5.9M'},
  {initials:'LN', party:'D', name:'Leo Nguyen', state:'WA–7', chamber:'House', votes:'93%', funded:'$7.3M'}
];

const spenders = [
  {rank:'01', name:'American Future Fund', type:'Super PAC · Republican', amount:'$42.8M'},
  {rank:'02', name:'Forward Majority', type:'Super PAC · Democratic', amount:'$38.1M'},
  {rank:'03', name:'Citizens for Progress', type:'Independent expenditure', amount:'$31.6M'},
  {rank:'04', name:'Policy Leadership PAC', type:'Leadership PAC', amount:'$24.9M'}
];

const voteList = document.querySelector('#votes');
voteList.innerHTML = votes.map(v => `
  <article class="vote-row" tabindex="0">
    <div class="vote-meta">${v.date}<br><strong>${v.bill}</strong></div>
    <div class="vote-main"><strong>${v.title}</strong><span>${v.detail}</span></div>
    <div class="result ${v.result.toLower?.()}">${v.result}</div>
  </article>`).join('');

const memberGrid = document.querySelector('#member-grid');
function renderMembers(filter = 'All chambers') {
  const filtered = filter === 'All chambers' ? members : members.filter(m => m.chamber === filter);
  memberGrid.innerHTML = filtered.map(m => `
    <article class="member-card">
      <div class="member-top">
        <div class="avatar ${m.party.toLowerCase()}">${m.initials}</div>
        <div><h3>${m.name}</h3><span class="district">${m.party === 'D' ? 'Democrat' : m.party === 'R' ? 'Republican' : 'Independent'} · ${m.state}</span></div>
      </div>
      <div class="member-stats"><div><span>Session votes</span><strong>${m.votes}</strong></div><div><span>Total raised</span><strong>${m.funded}</strong></div></div>
    </article>`).join('');
}
renderMembers();

document.querySelector('#spender-list').innerHTML = spenders.map(s => `
  <article class="spender"><div class="spender-rank">${s.rank}</div><div><strong>${s.name}</strong><span>${s.type}</span></div><div class="spender-amount">${s.amount}</div></article>`).join('');

const toast = document.querySelector('#toast');
function showToast(message) { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }

document.querySelectorAll('.vote-row').forEach(row => row.addEventListener('click', () => showToast('Opening vote record')));
document.querySelectorAll('.member-card').forEach(card => card.addEventListener('click', () => showToast('Opening member profile')));
document.querySelectorAll('button, a').forEach(el => el.addEventListener('click', event => {
  if (!['filter-button','menu-button'].includes(el.id) && el.tagName === 'BUTTON') showToast('Feature ready for public records API');
}));

const filterButton = document.querySelector('#filter-button');
filterButton.addEventListener('click', () => {
  const next = filterButton.textContent === 'All chambers⌄' ? 'House⌄' : filterButton.textContent === 'House⌄' ? 'Senate⌄' : 'All chambers⌄';
  filterButton.textContent = next;
  renderMembers(next.replace('⌄',''));
});

document.querySelector('#search-form').addEventListener('submit', event => {
  event.preventDefault();
  const value = document.querySelector('#search-input').value.trim();
  showToast(value ? `Searching public records for “${value}”` : 'Enter a name or bill');
});

document.querySelector('.menu-button').addEventListener('click', event => {
  const nav = document.querySelector('nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  event.currentTarget.setAttribute('aria-expanded', nav.style.display === 'flex');
});

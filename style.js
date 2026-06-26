
function handleSearch() {
  const city = document.getElementById('citySelect').value;
  const query = document.getElementById('searchInput').value.trim();
  if (!query) {
    alert('Please enter a service to search!');
    return;
  }
  alert('"' + query + '" search in ' + city + ' — backend se data aayega yahan!');
}
 
function filterProviders(service) {
  document.getElementById('providers').scrollIntoView({ behavior: 'smooth' });
  const cards = document.querySelectorAll('.provider-card');
  cards.forEach(function(card) {
    if (card.dataset.service === service) {
      card.style.display = 'block';
      card.style.borderColor = '#1D9E75';
    } else {
      card.style.display = 'none';
    }
  });
  setTimeout(function() {
    cards.forEach(function(card) {
      card.style.display = 'block';
      card.style.borderColor = '';
    });
  }, 3000);
}
 
function bookNow(name) {
  alert('"' + name + '" ko book karne ke liye login karein!\n\nBooking page coming soon.');
}
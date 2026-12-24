document.getElementById('calc').addEventListener('submit', function (e) {
  e.preventDefault();
  const year = Number(document.getElementById('type').value);
  const months = Number(document.getElementById('months').value);
  const price = Math.round(year * months / 12);
  document.getElementById('result').textContent = 'Примерная стоимость: ' + price.toLocaleString('ru-RU') + ' ₸';
});

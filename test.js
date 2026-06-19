fetch('http://localhost:3000/api/admin/setup')
  .then(async res => {
    console.log('Status:', res.status);
    const text = await res.text();
    console.log('Body:', text.substring(0, 1000));
  })
  .catch(err => console.error('Fetch Error:', err));

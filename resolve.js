const dns = require('dns');

dns.resolveSrv('_mongodb._tcp.soundsafari.clgxskx.mongodb.net', (err, addresses) => {
  if (err) {
    console.error('SRV Error:', err);
  } else {
    console.log('SRV Records:', addresses);
    
    // Also try to resolve the TXT record for replicaSet and authSource
    dns.resolveTxt('soundsafari.clgxskx.mongodb.net', (err, txts) => {
        if (err) {
            console.error('TXT Error:', err);
        } else {
            console.log('TXT Records:', txts);
        }
    });
  }
});

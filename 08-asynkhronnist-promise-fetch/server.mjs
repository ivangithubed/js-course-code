// Навчальний сервер для уроку 8: node server.mjs  ->  http://localhost:3000
// Працює лише на вашому комп'ютері. Зупинити: Ctrl+C.
//   GET  /api/orders/1042 | 1043 | 1044  -> 200, JSON із замовленням
//   GET  /api/orders/9999                -> 404, JSON з повідомленням
//   GET  /api/orders/broken              -> 200, але тіло не JSON
//   POST /api/orders                     -> 201, JSON (потрібні Content-Type: application/json та поля customerName і total; інакше 400)
//   GET  /api/slow/<мс>                  -> 200 після затримки
//   GET  /api/text                       -> 200, простий текст
import http from 'node:http';

const ORDERS = {
  1042: { orderId: 1042, customerName: 'Ірина', total: 250, status: 'paid' },
  1043: { orderId: 1043, customerName: 'Олег', total: 40, status: 'shipped' },
  1044: { orderId: 1044, customerName: 'Марія', total: 110, status: 'paid' },
};
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };

http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x');
  const send = (code, type, body) => { r.writeHead(code, { 'content-type': type + '; charset=utf-8', ...CORS }); r.end(body); };
  console.log(q.method, u.pathname);
  if (q.method === 'OPTIONS') { r.writeHead(204, CORS); r.end(); return; }
  let m;
  if (q.method === 'GET' && (m = /^\/api\/orders\/(\d+)$/.exec(u.pathname))) return ORDERS[m[1]] ? send(200, 'application/json', JSON.stringify(ORDERS[m[1]])) : send(404, 'application/json', JSON.stringify({ message: 'Замовлення не знайдено' }));
  if (q.method === 'GET' && u.pathname === '/api/orders/broken') return send(200, 'text/html', '<html>помилка сервера</html>');
  if (q.method === 'GET' && u.pathname === '/api/text') return send(200, 'text/plain', 'просто текст');
  if (q.method === 'GET' && (m = /^\/api\/slow\/(\d+)$/.exec(u.pathname))) return void setTimeout(() => send(200, 'application/json', JSON.stringify({ waited: +m[1] })), +m[1]);
  if (q.method === 'POST' && u.pathname === '/api/orders') {
    let body = ''; q.on('data', (c) => { body += c; });
    q.on('end', () => {
      try {
        const o = JSON.parse(body);
        if (!/^application\/json/.test(q.headers['content-type'] || '') || typeof o.customerName !== 'string' || typeof o.total !== 'number') throw new Error('bad request');
        send(201, 'application/json', JSON.stringify({ orderId: 1045, customerName: o.customerName, total: o.total, status: 'new' }));
      } catch (e) { send(400, 'application/json', JSON.stringify({ message: 'Некоректний запит' })); }
    });
    return;
  }
  send(404, 'application/json', '{}');
}).listen(3000, () => console.log('Навчальний сервер: http://localhost:3000  (зупинити: Ctrl+C)'));

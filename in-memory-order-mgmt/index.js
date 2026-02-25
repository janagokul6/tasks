const { debounce, myPromiseAll } = require('./utils.js');

let orders = [];
var idCounter = 1;
const validStatuses = ['pending', 'shipped', 'delivered', 'cancelled'];

function addOrder(customerName, amount, status) {
  if (!customerName || amount == null || amount <= 0) return;
  if (!validStatuses.includes(status)) return;
  const createdDate = new Date().toISOString();
  const id = idCounter++;
  orders.push({ id, customerName, amount, status, createdDate });
  return id;
}

function updateOrder(id, updates) {
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) return;
  const o = orders[idx];
  if (updates.customerName !== undefined) o.customerName = updates.customerName;
  if (updates.amount !== undefined && updates.amount > 0) o.amount = updates.amount;
  if (updates.status !== undefined && validStatuses.includes(updates.status)) o.status = updates.status;
}

function deleteOrder(id) {
  const before = orders.length;
  orders = orders.filter((o) => o.id !== id);
  console.log(`Delete successfull for this Id ${id}, order updated`)
  return before !== orders.length;
}

function getOrders() {
  return orders;
}

function filter_by_status(status) {
  if (!status) return [];
  return orders.filter((o) => o.status === status);
}

function sortByDate(list, asc) {
  const arr = Array.isArray(list) ? [...list] : [...orders];
  return arr.sort((a, b) => {
    const d1 = a.createdDate ? new Date(a.createdDate).getTime() : 0;
    const d2 = b.createdDate ? new Date(b.createdDate).getTime() : 0;
    if (asc) return d1 - d2;
    return d2 - d1;
  });
}

const debouncedFilter = debounce(function (status) {
  const result = filter_by_status(status);
  console.log('debounced filter result', result.length);
  return result;
}, 300);

function fakeFetchOrders(source) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: source, customerName: 'fake', amount: 1, status: 'pending', createdDate: new Date().toISOString() }]), 10);
  });
}

async function loadOrdersFromMultipleSources() {
  const p1 = fakeFetchOrders(101);
  const p2 = fakeFetchOrders(102);
  const results = await myPromiseAll([p1, p2]);
  const flat = results.flat();
  flat.forEach((o) => orders.push(o));
  return flat;
}

addOrder('Alice', 50, 'pending');
addOrder('Bob', 120, 'shipped');
addOrder('Carol', 30, 'delivered');


const all = getOrders();
console.log(all);


updateOrder(all[0].id, { status: 'shipped' });

console.log(filter_by_status('shipped'));

const sorted = sortByDate(orders, true);
console.log(sorted);

debouncedFilter('pending');
debouncedFilter('pending');
setTimeout(() => {
  loadOrdersFromMultipleSources().then((loaded) => console.log('loaded', loaded.length));
}, 100);

const routes = {register:'register.html', mythology:'index.html#publications', evidence:'lando2.html#evidence', method:'register.html#method', lost:'xeon.html#lost', awards:'notices.html#awards'};
function followArchiveLink() {
  const id = location.hash.slice(1);
  if (Object.hasOwn(routes,id)) location.replace(routes[id]);
}
followArchiveLink();
window.addEventListener('hashchange', followArchiveLink);

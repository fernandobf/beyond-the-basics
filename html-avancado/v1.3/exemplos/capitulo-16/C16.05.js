for (const recurso of performance.getEntriesByType("resource")) {
  console.log(recurso.name, recurso.duration, recurso.transferSize);
}

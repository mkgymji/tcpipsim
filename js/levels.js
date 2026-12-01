// Profily úrovní: výchozí protokoly a co UI ukazuje (VYVOJ.md kap. 4.2).
// short = krátký popis scénáře do záhlaví, když se celý nevejde (rozh. 76).
// xray = panel vpravo je rentgen (jinak „Detail“ s popisem vrstvy), terminal = okno terminálu.
export const LEVELS = {
  1: { id: 1, title: 'Obálky', short: 'Alice → Bob', protocols: ['ethernet', 'ipv4', 'udp'], showAddresses: false, xray: false, terminal: false },
  2: { id: 2, title: 'Adresy', short: 'hub a switch', protocols: ['ethernet', 'ipv4', 'udp'], showAddresses: true, xray: true, terminal: true },
  3: { id: 3, title: 'Směrování', short: 'ping přes R1', protocols: ['ethernet', 'arp', 'ipv4', 'icmp', 'udp'], showAddresses: true, xray: true, terminal: true },
  4: { id: 4, title: 'Transport a aplikace', short: 'web přes TCP', protocols: ['ethernet', 'arp', 'ipv4', 'icmp', 'udp', 'tcp', 'dns', 'http'], showAddresses: true, xray: true, terminal: true },
};

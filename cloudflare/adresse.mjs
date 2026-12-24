/**
 * L'adresse du visiteur, telle que les limites par adresse doivent la voir.
 *
 * Vercel ne donnait que de l'IPv4. En IPv6 une seule box a des milliards
 * d'adresses : on garde son réseau (/64), sinon chaque limite se contourne.
 */
export function adresseStable(ip) {
  if (!ip || !ip.includes(":")) return ip ?? "";
  const [debut, fin] = ip.split("::");
  const groupes = debut.split(":").filter(Boolean);
  if (fin !== undefined) {
    const suite = fin.split(":").filter(Boolean);
    while (groupes.length + suite.length < 8) groupes.push("0");
    groupes.push(...suite);
  }
  return `${groupes.slice(0, 4).join(":")}::`;
}

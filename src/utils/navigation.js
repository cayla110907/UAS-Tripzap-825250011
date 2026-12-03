// Menentukan apakah sebuah link navigasi sedang aktif.
// link = { to, matchPrefixes? } ; aktif jika rute sama persis atau diawali salah satu prefix.
export const isLinkActive = (link, currentPathname) => {
  if (currentPathname === link.to) return true;
  return (link.matchPrefixes || []).some((prefix) => currentPathname.startsWith(prefix));
};

// Grup menu (punya sub) aktif jika salah satu sub-menunya aktif
export const isGroupActive = (group, currentPathname) =>
  (group.sub || []).some((subLink) => isLinkActive(subLink, currentPathname));

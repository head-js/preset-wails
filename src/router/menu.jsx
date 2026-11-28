export const menuGroups = [
  {
    label: "General",
    items: [
      { label: "Home", path: "/home" },
      { label: "Settings", path: "/settings" },
    ],
  },
];

export function findMenuItem(pathname) {
  return menuGroups.flatMap((group) => group.items).find((item) => item.path === pathname);
}

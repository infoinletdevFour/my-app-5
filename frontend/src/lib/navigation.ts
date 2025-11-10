// Platform-agnostic navigation utilities
export const navigateTo = (path: string) => {
  window.location.href = path;
};

export const goBack = () => {
  window.history.back();
};

export const reload = () => {
  window.location.reload();
};
// Auth token access. Kept in one place because both the route guard
// (Protected) and the landing page need to know whether you're signed in.
export const token = () => localStorage.getItem('eventrelay_token');

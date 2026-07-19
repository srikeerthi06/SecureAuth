import api from "./api";

export const getAdminDashboard = () => {
  return api.get("/admin/dashboard");
};

export const getAllUsers = () => {
  return api.get("/admin/users");
};

export const blockUser = (id) => {
  return api.put(`/admin/user/${id}/block`);
};

export const unblockUser = (id) => {
  return api.put(`/admin/user/${id}/unblock`);
};

export const changeUserRole = (id, role) => {
  return api.put(`/admin/user/${id}/role`, { role });
};

export const deleteUser = (id) => {
  return api.delete(`/admin/user/${id}`);
};
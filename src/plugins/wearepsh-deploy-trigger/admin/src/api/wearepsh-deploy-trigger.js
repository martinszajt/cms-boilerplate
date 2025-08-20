// ./admin/src/api/task.js
import axiosInstance from '../utils/axiosInstance';

const deployRequests = {
  deployGatsby: async () => {
    const data = await axiosInstance.get(`/mszajt-deploy-trigger`);
    return data;
  },
  fetchDeployList: async () => {
    const data = await axiosInstance.get(`/mszajt-deploy-trigger/deploys`);
    return data;
  },
};
export default deployRequests;
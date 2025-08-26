import axios from "axios";

export const postDatas = (data: any) => {
  return axios.post('https://webhookene.easyautomates.com/webhook/0df7cca8-b424-4a7c-8f05-dd6127ad9d65', { data });
};
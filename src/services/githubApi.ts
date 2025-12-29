import axios from 'axios';


const api = axios.create({
  baseURL: 'https://api.github.com',
});


export const getUser = async (username: string) => {
  try {
    const response = await api.get(`/users/${username}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Usuário não encontrado');
    }
    throw new Error('Erro ao buscar usuário');
  }
};


export const getUserRepos = async (username: string) => {
  const response = await api.get(`/users/${username}/repos`);
  return response.data;
};
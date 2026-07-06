const baseUrl = "https://raw.githubusercontent.com/hexschool/2021-ui-frontend-job/master/frontend_data.json";

async function getData() {
  try {
    const response = await axios.get(baseUrl);
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
}

getData();
// NODE_ENV=production expo start
const getUrl = () => {
  if (process.env.NODE_ENV == "development") return "https://192.168.10.1";
  else return "https://aboutreact.herokuapp.com";
};

export default getUrl;

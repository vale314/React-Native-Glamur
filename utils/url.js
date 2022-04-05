// NODE_ENV=production expo start
const getUrl = () => {
  if (process.env.NODE_ENV == "development") return "http://192.168.1.98:3000";
  else return "https://aboutreact.herokuapp.com";
};

export default getUrl;

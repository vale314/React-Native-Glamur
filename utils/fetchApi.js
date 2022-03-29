import getEnvVars from "../environment";

const { apiUrl } = getEnvVars();

export const fetchJson = (path, method) => {
  return new Promise(function (resolve, reject) {
    fetch(`${apiUrl}${path}`, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((resData) => {
        if (resData.error) return reject("A ocurrido un error");
        resolve(resData);
      })
      .catch((err) => console.error(err));
  });
};

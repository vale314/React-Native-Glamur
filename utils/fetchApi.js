import getEnvVars from "../environment";

const { apiUrl } = getEnvVars();

export const fetchJson = (path, method, body = undefined) => {
  return new Promise(function (resolve, reject) {
    fetch(`${apiUrl}${path}`, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        "Content-Type": "multipart/form-data",
      },
      body: body,
    })
      .then((response) => response.json())
      .then((resData) => {
        if (resData.error) return reject("A ocurrido un error");
        resolve(resData);
      })
      .catch((err) => console.error(err));
  });
};

export const fetchJsonImgur = (path, method, body = undefined) => {
  return new Promise(function (resolve, reject) {
    fetch(`${path}`, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        "Content-Type": "multipart/form-data",
        Authorization: "Client-ID 065fa09b1b78f59",
      },
      body: body,
    })
      .then((response) => response.json())
      .then((resData) => {
        resolve(resData);
      })
      .catch((err) => console.error(err));
  });
};

export const fetchJsonPy = (path, method) => {
  return new Promise(function (resolve, reject) {
    fetch(`${path}`, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        "Content-Type": "multipart/form-data",
      },
    })
      .then((response) => response.json())
      .then((resData) => {
        resolve(resData);
      })
      .catch((err) => console.error(err));
  });
};

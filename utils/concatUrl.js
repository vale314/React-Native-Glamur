import getEnvVars from "../environment";

const { apiUrl } = getEnvVars();

const concarUrl = (items) => {
  return items.map(({ nameFile, ...all }) => ({
    ...all,
    srcImage: apiUrl + nameFile,
  }));
};

export const concatItemUrl = (item) => {
  return { ...item, srcImage: apiUrl + item.nameFile };
};

export const concatUrlAtrr = (items, attr, dest) => {
  return items.map(({ ...all }) => ({
    ...all,
    [dest]: apiUrl + all[attr],
  }));
}

export default concarUrl;

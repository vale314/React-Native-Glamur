export const ADDCATEGORIE = "ADDCATEGORIE";
export const UNCATEGORIE = "UNCATEGORIE";

export const categorie_add = (categorie) => {
  return (dispatch) => {
    dispatch({ type: ADDCATEGORIE, categorie });
  };
};

export const categorie_remove = () => {
  return (dispatch) => {
    dispatch({ type: UNCATEGORIE, categorie: undefined });
  };
};

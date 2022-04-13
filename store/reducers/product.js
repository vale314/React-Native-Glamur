import { ADDCATEGORIE, UNCATEGORIE } from "../actions/product";

const initialState = {
  categorie: undefined,
};

export default (state = initialState, action) => {
  switch (action.type) {
    case ADDCATEGORIE:
      return {
        ...state,
        categorie: action.categorie,
      };
    case UNCATEGORIE:
      return {
        ...state,
        categorie: action.categorie,
      };

    default:
      return state;
  }
};

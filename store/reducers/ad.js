import { CHECK_ADD, UNCHECK_ADD, SETPARAMS, REMOVEPARAMS } from "../actions/ad";

const initialState = {
  ad_view: false,
  title: "",
  query: "",
  store: false,
};

export default (state = initialState, action) => {
  switch (action.type) {
    case CHECK_ADD:
      return {
        ...state,
        ad_view: action.check,
      };
    case UNCHECK_ADD:
      return {
        ...state,
        ad_view: action.check,
      };
    case SETPARAMS:
      return {
        ...state,
        title: action.title,
        query: action.query,
        store: action.store,
      };
    case REMOVEPARAMS:
      return {
        ...state,
        query: "",
        title: "",
        store: false,
      };
    default:
      return state;
  }
};

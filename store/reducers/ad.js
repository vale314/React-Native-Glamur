import { CHECK_ADD, UNCHECK_ADD } from "../actions/ad";

const initialState = {
  ad_view: false,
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

    default:
      return state;
  }
};

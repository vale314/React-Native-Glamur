import { SHOW_HEADER, UNSHOW_HEADER } from "../actions/navigation";

const initialState = {
  show_header_product: true,
};

export default (state = initialState, action) => {
  switch (action.type) {
    case SHOW_HEADER:
      return {
        show_header_product: action.check,
      };
    case UNSHOW_HEADER:
      return {
        show_header_product: action.check,
      };

    default:
      return state;
  }
};

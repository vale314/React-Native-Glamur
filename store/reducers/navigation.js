import {
  SHOW_HEADER,
  UNSHOW_HEADER,
  CHANGE_CURRENT_PAGE_HOME_CATEGORIES,
} from "../actions/navigation";

const initialState = {
  show_header_product: true,
  current_page_home_categories: 0,
};

export default (state = initialState, action) => {
  switch (action.type) {
    case SHOW_HEADER:
      return { ...state, show_header_product: action.check };
    case UNSHOW_HEADER:
      return {
        ...state,
        show_header_product: action.check,
      };

    case CHANGE_CURRENT_PAGE_HOME_CATEGORIES:
      return {
        ...state,
        current_page_home_categories: action.current,
      };

    default:
      return state;
  }
};

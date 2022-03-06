export const SHOW_HEADER = "SHOW_HEADER";
export const UNSHOW_HEADER = "UNSHOW_HEADER";
export const CHANGE_CURRENT_PAGE_HOME_CATEGORIES =
  "CHANGE_CURRENT_PAGE_HOME_CATEGORIES";

export const show_header = () => {
  return (dispatch) => {
    dispatch({ type: SHOW_HEADER, check: true });
  };
};

export const unshow_header = () => {
  return (dispatch) => {
    dispatch({ type: UNSHOW_HEADER, check: false });
  };
};

export const change_current_page_home_categories = (current) => {
  return (dispatch) => {
    dispatch({
      type: CHANGE_CURRENT_PAGE_HOME_CATEGORIES,
      current: current,
    });
  };
};

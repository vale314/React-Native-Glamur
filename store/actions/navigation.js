export const SHOW_HEADER = "SHOW_HEADER";
export const UNSHOW_HEADER = "UNSHOW_HEADER";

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

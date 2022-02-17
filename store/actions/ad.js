export const CHECK_ADD = "CHECK_ADD";
export const UNCHECK_ADD = "UNCHECK_ADD";

export const check_add = () => {
  return (dispatch) => {
    dispatch({ type: CHECK_ADD, check: true });
  };
};

export const uncheck_add = () => {
  return (dispatch) => {
    dispatch({ type: UNCHECK_ADD, check: false });
  };
};

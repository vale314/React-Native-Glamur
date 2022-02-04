export const CHECK_ADD = "CHECK_ADD";

export const check_add = () => {
  return (dispatch) => {
    dispatch({ type: CHECK_ADD, check: true });
  };
};

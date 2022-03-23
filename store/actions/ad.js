export const CHECK_ADD = "CHECK_ADD";
export const UNCHECK_ADD = "UNCHECK_ADD";
export const SETPARAMS = "SETPARAMS";
export const REMOVEPARAMS = "REMOVEPARAMS";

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

export const setParams = (title, query, store) => {
  return (dispatch) => {
    dispatch({ type: SETPARAMS, title, query, store });
  };
};

export const removeParams = () => {
  return (dispatch) => {
    dispatch({ type: REMOVEPARAMS });
  };
};

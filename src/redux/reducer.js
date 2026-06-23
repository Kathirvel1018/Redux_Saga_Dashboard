import {
  SET_PATIENTS, SET_PAGE, SET_LOADING, SET_ERROR,
  QUEUE_PATIENT_FORM, REMOVE_FROM_QUEUE, FLUSH_OFFLINE_QUEUE, FORM_SUBMIT_SUCCESS,
  SET_PATIENT_DETAILS, CLEAR_PATIENT_DETAILS,
} from "./actions";

const initialState = {
  patients:       [],
  currentPage:    1,
  loading:        false,
  error:          null,
  offlineQueue:   [],
  formStatus:     null,
  currentPatient: null,
};

function reducer(state = initialState, action) {
  switch (action.type) {

    case SET_PATIENTS:
      return { ...state, patients: action.payload, loading: false };
    case SET_PAGE:
      return { ...state, currentPage: action.payload };
    case SET_LOADING:
      return { ...state, loading: action.payload };
    case SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case QUEUE_PATIENT_FORM:
      return { ...state, offlineQueue: [...state.offlineQueue, action.payload] };
    case REMOVE_FROM_QUEUE:
      return { ...state, offlineQueue: state.offlineQueue.filter((_, i) => i !== action.payload) };
    case FLUSH_OFFLINE_QUEUE:
      return { ...state, offlineQueue: [] };
    case FORM_SUBMIT_SUCCESS:
      return { ...state, formStatus: "success" };

    case SET_PATIENT_DETAILS:
      return { ...state, currentPatient: action.payload, loading: false };
    case CLEAR_PATIENT_DETAILS:
      return { ...state, currentPatient: null };

    default:
      return state;
  }
}

export default reducer;

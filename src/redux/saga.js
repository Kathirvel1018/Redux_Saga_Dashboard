import { call, put, takeLatest, takeEvery, select, all, delay } from "redux-saga/effects";
import axios from "axios";
import {
  FETCH_PATIENTS, SUBMIT_PATIENT_FORM, FLUSH_OFFLINE_QUEUE, FETCH_PATIENT_DETAILS,
  SET_PATIENTS, SET_LOADING, SET_ERROR,
  QUEUE_PATIENT_FORM, REMOVE_FROM_QUEUE, FORM_SUBMIT_SUCCESS,
  SET_PATIENT_DETAILS,
} from "./actions";

const BASE_URL = "https://jsonplaceholder.typicode.com";

// Feature 1 — Fetch 10 patients, store all, UI shows 5
function* fetchPatientsSaga() {
  try {
    yield put({ type: SET_LOADING, payload: true });
    const response = yield call(axios.get, `${BASE_URL}/users?_limit=10`);
    yield put({ type: SET_PATIENTS, payload: response.data });
  } catch (err) {
    yield put({ type: SET_ERROR, payload: "Failed to fetch patients." });
  }
}

// Feature 2 — Online: submit to API | Offline: save to queue
function* submitPatientFormSaga(action) {
  if (!navigator.onLine) {
    yield put({ type: QUEUE_PATIENT_FORM, payload: action.payload });
    return;
  }
  try {
    yield call(axios.post, `${BASE_URL}/posts`, action.payload);
    yield put({ type: FORM_SUBMIT_SUCCESS });
  } catch (err) {
    yield put({ type: QUEUE_PATIENT_FORM, payload: action.payload });
  }
}

// Feature 2 — Flush queue when network returns
function* flushOfflineQueueSaga() {
  const queue = yield select((state) => state.offlineQueue);
  for (let i = 0; i < queue.length; i++) {
    try {
      yield call(axios.post, `${BASE_URL}/posts`, queue[i]);
      yield put({ type: REMOVE_FROM_QUEUE, payload: 0 });
    } catch (err) {
      break;
    }
  }
}

// Feature 3 — takeLatest cancels previous request when switching patients
function* fetchPatientDetailsSaga(action) {
  try {
    const response = yield call(axios.get, `${BASE_URL}/users/${action.payload}`);
    yield delay(2000);
    yield put({ type: SET_PATIENT_DETAILS, payload: response.data });
  } catch (err) {
    yield put({ type: SET_ERROR, payload: "Failed to load patient details." });
  }
}

export default function* rootSaga() {
  yield all([
    takeLatest(FETCH_PATIENTS,        fetchPatientsSaga),
    takeEvery(SUBMIT_PATIENT_FORM,    submitPatientFormSaga),
    takeEvery(FLUSH_OFFLINE_QUEUE,    flushOfflineQueueSaga),
    takeLatest(FETCH_PATIENT_DETAILS, fetchPatientDetailsSaga),
  ]);
}

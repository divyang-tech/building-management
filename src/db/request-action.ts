import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

import {
  type ActionCreatorWithPreparedPayload as ActionCreator,
  type AnyAction,
  createAction,
  type Dispatch,
  type Middleware,
} from '@reduxjs/toolkit';

import { randomStr } from '../utils/string';
import type { APIError } from './request';

interface RequestMeta {
  requestId: string;
}

type RequestActionCreator<Payload, Meta extends RequestMeta = RequestMeta> = ActionCreator<
  [Payload],
  Payload,
  string,
  never,
  Meta
>;

type ResultActionCreator<Payload, Meta extends RequestMeta = RequestMeta> = ActionCreator<
  [requestId: string, payload: Payload],
  Payload,
  string,
  never,
  Meta
>;

interface RequestActionCreators<Request = void, Success = void, Failure = unknown> {
  request: RequestActionCreator<Request>;
  success: ResultActionCreator<Success>;
  failure: ResultActionCreator<Failure>;
}

/**
 * Creates a set of redux actions for API request lifecycles
 * @param name action type namespace
 * @returns a map of three redux actions: `request`, `success` and `failure`
 */
export function createRequestAction<Request = void, Success = void, Failure = unknown>(
  name: string
): RequestActionCreators<Request, Success, Failure> {
  const prepareRequestAction = <Payload>(payload: Payload) => ({
    meta: { requestId: randomStr() },
    payload,
  });

  const prepareResultAction = <Payload>(requestId: string, payload: Payload) => ({
    meta: { requestId },
    payload,
  });

  return {
    /** Dispatched when API request is initiated */
    request: createAction(`${name}/request`, (payload: Request) => prepareRequestAction(payload)),
    /** Dispatched when API request is succeded */
    success: createAction(`${name}/success`, (requestId: string, payload: Success) =>
      prepareResultAction(requestId, payload)
    ),
    /** Dispatched when API request is failed */
    failure: createAction(`${name}/failure`, (requestId: string, payload: Failure) =>
      prepareResultAction(requestId, payload)
    ),
  };
}

interface RequestDispatch {
  <ActionCreators extends RequestActionCreators<any, any, any>>(
    actions: ActionCreators,
    payload: ReturnType<ActionCreators['request']>['payload']
  ): Promise<ReturnType<ActionCreators['success']>['payload']>;
  <ActionCreators extends RequestActionCreators<void, any, any>>(
    actions: ActionCreators
  ): Promise<ReturnType<ActionCreators['success']>['payload']>;
}

export function useRequestDispatch() {
  const _dispatch = useDispatch();

  const dispatch = useCallback<RequestDispatch>(
    (actions: RequestActionCreators<any, any, any>, ...args: any[]) =>
      Promise.resolve(_dispatch(actions.request(args[0]))),
    [_dispatch]
  );

  return dispatch;
}

export function requestDispatch(dispatch: Dispatch<AnyAction>) {
  const _dispatch: RequestDispatch = (actions: RequestActionCreators<any, any, any>, ...args: any[]) =>
    Promise.resolve(dispatch(actions.request(args[0])));
  return _dispatch;
}

type SuccessCallback = (payload?: any) => void;
type FailureCallback = (payload?: APIError) => void;

/**
 * Creates redux middleware which intercepts dispatched actions and
 * creates a promise if action type ends with `/request` and resolves
 * it later by the action type ending with `/success` or `/failure`
 * All three actions are mapped using `action.meta.requestId` key
 */
export function createRequestActionMiddleware<
  DispatchExt = {},
  S = any,
  D extends Dispatch = Dispatch,
>(): Middleware<DispatchExt, S, D> {
  const pendingActions = new Map<string, { success: SuccessCallback; failure: FailureCallback }>();
  return () => (next) => (action: AnyAction) => {
    const actionType = action.type;
    if (typeof actionType !== 'string' || !action.meta?.requestId) return next(action);

    const requestId = action.meta.requestId;

    if (actionType.endsWith('/request')) {
      return new Promise((success, failure) => {
        pendingActions.set(action.meta.requestId, { success, failure });
        next(action);
      });
    }

    if (!pendingActions.has(requestId)) {
      return next(action);
    }

    const { success, failure } = pendingActions.get(requestId)!;

    if (actionType.endsWith('/success')) {
      next(action);
      success(action.payload);
      pendingActions.delete(requestId);
      return;
    }

    if (actionType.endsWith('/failure')) {
      next(action);
      failure(action.payload as APIError);
      pendingActions.delete(requestId);
      return;
    }

    return next(action);
  };
}

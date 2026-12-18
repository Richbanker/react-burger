import { describe, expect, it } from 'vitest';

import { replacementBun, testBun, testMain, testSauce } from '../test-fixtures';
import {
  addConstructorIngredient,
  burgerConstructorSlice,
  clearConstructor,
  moveConstructorIngredient,
  removeConstructorIngredient,
  selectConstructorIngredientCounts,
  selectConstructorTotalPrice,
  type TConstructorIngredient,
} from './burger-constructor-slice';

type TBurgerConstructorState = ReturnType<typeof burgerConstructorSlice.reducer>;

const getInitialState = (): TBurgerConstructorState =>
  burgerConstructorSlice.reducer(undefined, { type: 'unknown' });

const withConstructorId = (
  ingredient: typeof testSauce,
  constructorId: string
): TConstructorIngredient => ({ ...ingredient, constructorId });

describe('burgerConstructorSlice', () => {
  it('returns the initial state', () => {
    expect(getInitialState()).toEqual({ bun: null, ingredients: [] });
  });

  it('adds a bun and creates a constructorId', () => {
    const action = addConstructorIngredient(testBun);
    const state = burgerConstructorSlice.reducer(getInitialState(), action);

    expect(action.payload.constructorId).toEqual(expect.any(String));
    expect(action.payload.constructorId).not.toHaveLength(0);
    expect(state.bun).toEqual(action.payload);
    expect(state.ingredients).toEqual([]);
  });

  it('replaces an existing bun', () => {
    const stateWithBun = burgerConstructorSlice.reducer(
      getInitialState(),
      addConstructorIngredient(testBun)
    );
    const action = addConstructorIngredient(replacementBun);
    const state = burgerConstructorSlice.reducer(stateWithBun, action);

    expect(action.payload.constructorId).toEqual(expect.any(String));
    expect(action.payload.constructorId).not.toHaveLength(0);
    expect(state.bun).toEqual(action.payload);
    expect(state.ingredients).toEqual([]);
  });

  it('adds a regular ingredient and creates a constructorId', () => {
    const action = addConstructorIngredient(testSauce);
    const state = burgerConstructorSlice.reducer(getInitialState(), action);

    expect(action.payload.constructorId).toEqual(expect.any(String));
    expect(action.payload.constructorId).not.toHaveLength(0);
    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]).toEqual(expect.objectContaining(testSauce));
    expect(state.ingredients[0]?.constructorId).toEqual(expect.any(String));
  });

  it('removes a constructor ingredient by constructorId', () => {
    const firstIngredient = withConstructorId(testSauce, 'first');
    const secondIngredient: TConstructorIngredient = {
      ...testMain,
      constructorId: 'second',
    };
    const state = burgerConstructorSlice.reducer(
      { bun: null, ingredients: [firstIngredient, secondIngredient] },
      removeConstructorIngredient(firstIngredient.constructorId)
    );

    expect(state.ingredients).toEqual([secondIngredient]);
  });

  it('moves a constructor ingredient', () => {
    const firstIngredient = withConstructorId(testSauce, 'first');
    const secondIngredient: TConstructorIngredient = {
      ...testMain,
      constructorId: 'second',
    };
    const state = burgerConstructorSlice.reducer(
      { bun: null, ingredients: [firstIngredient, secondIngredient] },
      moveConstructorIngredient({ fromIndex: 0, toIndex: 1 })
    );

    expect(state.ingredients).toEqual([secondIngredient, firstIngredient]);
  });

  it.each([
    { fromIndex: -1, toIndex: 0 },
    { fromIndex: 0, toIndex: -1 },
    { fromIndex: 2, toIndex: 0 },
    { fromIndex: 0, toIndex: 2 },
    { fromIndex: 0.5, toIndex: 1 },
    { fromIndex: 0, toIndex: 0.5 },
    { fromIndex: 0, toIndex: 0 },
  ])('ignores invalid or unchanged moves: %o', (indices) => {
    const initial = {
      bun: null,
      ingredients: [
        withConstructorId(testSauce, 'first'),
        { ...testMain, constructorId: 'second' },
      ],
    };

    expect(
      burgerConstructorSlice.reducer(initial, moveConstructorIngredient(indices))
    ).toBe(initial);
  });

  it('counts duplicate ingredients and both bun halves in selectors', () => {
    const state = [
      addConstructorIngredient(testBun),
      addConstructorIngredient(testSauce),
      addConstructorIngredient(testSauce),
      addConstructorIngredient(testMain),
    ].reduce(burgerConstructorSlice.reducer, getInitialState());

    const root = { burgerConstructor: state };
    expect(selectConstructorIngredientCounts(root)).toEqual({
      [testBun._id]: 2,
      [testSauce._id]: 2,
      [testMain._id]: 1,
    });
    expect(selectConstructorTotalPrice(root)).toBe(
      testBun.price * 2 + testSauce.price * 2 + testMain.price
    );

    const replaced = {
      burgerConstructor: burgerConstructorSlice.reducer(
        state,
        addConstructorIngredient(replacementBun)
      ),
    };
    expect(selectConstructorIngredientCounts(replaced)).not.toHaveProperty(testBun._id);
    expect(selectConstructorTotalPrice(replaced)).toBe(
      replacementBun.price * 2 + testSauce.price * 2 + testMain.price
    );

    const cleared = {
      burgerConstructor: burgerConstructorSlice.reducer(
        replaced.burgerConstructor,
        clearConstructor()
      ),
    };
    expect(selectConstructorIngredientCounts(cleared)).toEqual({});
    expect(selectConstructorTotalPrice(cleared)).toBe(0);
  });

  it('clears the constructor', () => {
    const state = burgerConstructorSlice.reducer(
      {
        bun: testBun,
        ingredients: [withConstructorId(testSauce, 'sauce')],
      },
      clearConstructor()
    );

    expect(state).toEqual(getInitialState());
  });
});

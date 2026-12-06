import { defineStore } from 'pinia';

interface State {
  name: string;
}

export const useSol04Store = defineStore('sol04', {
  state: (): State => ({
    name: '홍길동',
  }),
  getters: {
    userName: (state): string => `${state.name}님`,
  },
  actions: {
    updateName(name: string): void {
      this.name = name;
    },
  },
});
